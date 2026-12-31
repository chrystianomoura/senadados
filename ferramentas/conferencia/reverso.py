"""Conferência no sentido inverso (P04 de docs/prova.md): nada aparece na tela sem estar nos dados.

As outras conferências partem dos dados e procuram cada valor na página. Esta parte da página: separa do texto de
cada página do senador (e da tabela de "Verificações") todo valor em reais, percentual, data, e-mail, telefone,
ano e contagem ("19 pessoas", "18 empresas"...) e exige que cada um possa ser refeito a partir do arquivo de dados
daquela página, com as regras de exibição escritas de novo aqui (não importa nada de web/ nem de pipeline/).
Sobra de número que não se encaixa em nenhuma classe também é erro, salvo os poucos números fixos do texto do
site, listados em FIXOS com o motivo.

Limite: a regra é "existe no arquivo de dados daquele senador", e não "está no lugar certo"; o lugar certo é o que
tela.mjs confere. Nomes de empresas não são separados do texto: tela.mjs exige que a lista da página seja igual à
do arquivo, linha por linha, o que já impede uma empresa a mais.

Uso, depois de `npm run build` em web/:  python3 ferramentas/conferencia/reverso.py [--mutacoes]
--mutacoes estraga o texto das páginas de propósito, de vários jeitos, e exige que cada um seja acusado.
Termina com a contagem de ERROS; zero é o esperado.
"""

import html
import json
import math
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "web" / "out"
D = ROOT / "web" / "dados"

# Números que fazem parte do texto fixo do site, e não dos dados. Cada um com o motivo.
FIXOS = {
    "13º": "gratificação natalina (13º), no texto que explica o salário",
    "menos de 1%": "o texto de uma categoria pequena, que não vira '0%'",
    "(as 10 ": "o limite fixo de empresas listadas (as 10 com os maiores valores)",
    "“3303-6187 / 6188”": "o exemplo fixo de telefone abreviado, no texto que explica o contato",
}


def texto(arquivo: Path) -> str:
    s = arquivo.read_text()
    s = re.sub(r"<script.*?</script>", " ", s, flags=re.S)
    s = re.sub(r"<style.*?</style>", " ", s, flags=re.S)
    s = re.sub(r"<title>.*?</title>", " ", s, flags=re.S)
    s = re.sub(r"<wbr\s*/?>", "", s)  # o e-mail quebra a linha depois do @ sem espaço
    s = re.sub(
        r"<!--.*?-->", "", s, flags=re.S
    )  # marcas do React entre dois pedaços do mesmo texto
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", s)))


def arred(x: float) -> int:
    """Arredondamento de meio para cima (como o Math.round do navegador), e não o do Python.

    Vale também para negativos: Math.round(-1.5) é -1 (e não -2), e Math.round(-0.5) é -0, que o site escreve "0".
    """
    return math.floor(x + 0.5)


def reais(c: int) -> str:
    """O valor como o site o escreve depois do "R$": "1.600,15", e "-1.600,15" se for negativo (estorno)."""
    inteiro, cent = divmod(abs(c), 100)
    sinal = "-" if c < 0 else ""
    return sinal + f"{inteiro:,}".replace(",", ".") + f",{cent:02d}"


def mil(c: int) -> str:
    return f"{arred(c / 100 / 1000):,}".replace(",", ".")


def permitidos(p: dict, meta: dict) -> dict:
    """Tudo o que a página deste senador pode mostrar, refeito a partir do arquivo de dados."""
    centavos, totais, pct, anos = set(), set(), set(), set()
    # cada contagem só vale com a sua unidade: "19 pessoas" tem de ser a equipe, e não um número qualquer
    meses_, empresas_, pessoas_, pagamentos_ = set(), set(), set(), set()
    for a in (p.get("cota") or {"anos": []})["anos"]:
        anos.add(a["ano"])
        t = a["total_centavos"]
        totais.add(t)
        meses = [m["mes"] for m in a["meses"]]
        n = (max(meses) - min(meses) + 1) if meses else 1
        centavos |= {t, arred(t / n), a["maior_mes"]["total_centavos"]}
        centavos |= {m["total_centavos"] for m in a["meses"]}
        for c in a["categorias"]:
            centavos.add(c["total_centavos"])
            pct.add(arred(max(c["total_centavos"], 0) / t * 100) if t > 0 else 0)
        meses_ |= {len(meses), n}
    for f in (p.get("fornecedores") or {"anos": []})["anos"]:
        anos.add(f["ano"])
        t = next((a["total_centavos"] for a in p["cota"]["anos"] if a["ano"] == f["ano"]), 0)
        empresas_.add(f["total_empresas"])
        for e in f["empresas"]:
            centavos.add(e["total_centavos"])
            pct.add(arred(max(e["total_centavos"], 0) / t * 100) if t > 0 else 0)
        for g in f["agrupados"]:
            centavos |= {g["total_centavos"], g["maior_centavos"]}
            pagamentos_.add(g["qtd_despesas"])
    if s := p.get("salario"):
        centavos |= {s["basica_centavos"], s["liquida_centavos"]}
        anos.add(s["ano"])
    if e := p.get("equipe"):
        pessoas_.add(e["pessoas"])
        anos.add(e["ano"])
    for m in (p.get("moradia") or {"anos": []})["anos"]:
        anos.add(m["ano"])
        meses_.add(len(m["meses"]))
        meses_.add(sum(x["auxilio_moradia"] for x in m["meses"]))
        meses_.add(sum(x["imovel_funcional"] for x in m["meses"]))
        meses_.add(sum(x["auxilio_moradia"] or x["imovel_funcional"] for x in m["meses"]))
    if (q := p.get("quem_e")) and q.get("mandato"):
        anos |= {q["mandato"]["inicio"], q["mandato"]["fim"]}
    ano_dados = int(meta["data_referencia"][:4])
    anos |= {ano_dados, ano_dados - 1}
    d = meta["data_referencia"]
    contato = p.get("contato") or {}
    return {
        "exato": {reais(c) for c in centavos},
        # o gráfico mostra todo mês em milhares, mesmo abaixo de mil reais ("0 mil")
        "mil": {mil(c) for c in centavos},
        "cnpj": {
            e["cnpj"].split("/")[-1]
            for f in (p.get("fornecedores") or {"anos": []})["anos"]
            for e in f["empresas"]
        },
        "tipo": p.get("tipo"),
        "pct": pct,
        "meses": meses_,
        "empresas": empresas_,
        "pessoas": pessoas_,
        "pagamentos": pagamentos_,
        "ano": anos,
        "data": {f"{d[8:10]}/{d[5:7]}/{d[:4]}"},
        "email": {contato.get("email")} - {None},
        "telefone": set(contato.get("telefones") or []),
        "endereco": contato.get("endereco"),
        "nomes_empresas": {
            e["nome"]
            for f in (p.get("fornecedores") or {"anos": []})["anos"]
            for e in f["empresas"]
        },
    }


# Cada classe de valor, na ordem em que é separada do texto (a mais específica primeiro).
CLASSES = [
    ("email", re.compile(r"[\w.+-]+@[\w-]+(?:\.[\w-]+)+")),
    ("telefone", re.compile(r"\(\d{2}\)\s?\d{4,5}-\d{4}")),
    ("data", re.compile(r"\b\d{2}/\d{2}/\d{4}\b")),
    ("cnpj", re.compile(r"terminado em (\d{4}-\d{2})\b")),
    # O sinal faz parte do valor: o site escreve "-R$ 1.600,15" (reais) e "R$ -2 mil" ou "-2 mil" (milhares).
    ("exato", re.compile(r"(-?)R\$\s?(\d{1,3}(?:\.\d{3})*,\d{2})")),
    ("mil", re.compile(r"(?:R\$\s?)?(?<!\w)(-?)(\d{1,3}(?:\.\d{3})*)\s?mil\b")),
    ("pct", re.compile(r"\b(\d{1,3})\s?%")),
    ("meses", re.compile(r"\b(\d+)(?= de \d+ meses\b)")),
    ("meses", re.compile(r"\b(\d+)\s+(?=(?:meses|mês)\b)")),
    ("pessoas", re.compile(r"\b(\d+)\s+(?=pessoas?\b)")),
    ("empresas", re.compile(r"\b(\d+)\s+(?=empresas?\b)")),
    ("empresas", re.compile(r"\bde (\d+)\)")),
    ("pagamentos", re.compile(r"\b(\d+)\s+(?=pagamentos?\b)")),
    ("ano", re.compile(r"\b((?:19|20)\d{2})\b")),
]


# Classes comparadas como texto; as outras, como número inteiro.
TEXTO = {"email", "telefone", "data", "exato", "mil", "cnpj"}


def conferir_texto(t: str, ok: dict, onde: str) -> list[str]:
    erros = []
    for campo in ("endereco", "tipo"):  # "1º Suplente" e o número do gabinete vêm dos dados
        if ok.get(campo):
            t = t.replace(ok[campo], " ")
    # Nomes de empresas podem ter números ("AC 24 HORAS"); a lista de nomes é conferida por tela.mjs.
    for nome in sorted(ok.get("nomes_empresas", ()), key=len, reverse=True):
        t = t.replace(nome, " ")
    # o texto fixo sai depois dos dados: "13º" também aparece em endereço ("Anexo 1 13º Pavimento")
    for chave in FIXOS:
        t = t.replace(chave, " ")
    for classe, rx in CLASSES:
        for m in rx.finditer(t):
            bruto = "".join(g or "" for g in m.groups()) if m.groups() else m.group(0)
            valor = bruto if classe in TEXTO else int(bruto)
            if valor not in ok[classe]:
                erros.append(f"{onde}: {classe} '{m.group(0).strip()}' não vem dos dados")
        t = rx.sub(" ", t)
    for m in re.finditer(r"\d+", t):
        ini = max(m.start() - 30, 0)
        erros.append(f"{onde}: número sem classe '{m.group(0)}' em '…{t[ini : m.end() + 30]}…'")
    return erros


def paginas_do_senador(slug: str) -> list[Path]:
    pasta = OUT / "senador" / slug
    return [pasta / "index.html", *sorted(pasta.glob("[0-9][0-9][0-9][0-9]/index.html"))]


def conferir_verificacoes(t: str, v: dict, meta: dict) -> list[str]:
    """A tabela e os motivos de "Verificações" (até a seção dos casos, que é texto fixo do site)."""
    t = t.split("Onde os dados do Senado não batem")[0]
    ano = int(meta["data_referencia"][:4])
    contagens = {
        r[k] for r in v["resumo"] for k in ("identicos", "explicados", "pendentes", "ocultos")
    }
    contagens |= {m["qtd"] for m in v["motivos"]}
    d = meta["data_referencia"]
    ok = {
        "exato": set(),
        "mil": set(),
        "pct": set(),
        "meses": set(),
        "empresas": set(),
        "pessoas": set(),
        "pagamentos": set(),
        "ano": {r["ano"] for r in v["resumo"]} | {ano},
        "data": {f"{d[8:10]}/{d[5:7]}/{d[:4]}"},
        "email": set(),
        "telefone": set(),
        "cnpj": set(),
    }
    erros = []
    # Os números da tabela e dos motivos aparecem soltos ("73 7 0 0"; "4 senadores ocultos").
    t2 = re.sub(r"\b(\d+)\s+senador(?:es)?\b", lambda m: _marca(m, contagens, erros), t)
    for m in re.finditer(r"(?<![\d/])\b(\d{1,3})\b(?![\d/])", t2):
        if int(m.group(1)) not in contagens:
            erros.append(f"verificacoes: contagem '{m.group(1)}' não vem dos dados")
    t2 = re.sub(r"(?<![\d/])\b\d{1,3}\b(?![\d/])", " ", t2)
    return erros + conferir_texto(t2, ok, "verificacoes")


def _marca(m, contagens, erros):
    if int(m.group(1)) not in contagens:
        erros.append(f"verificacoes: '{m.group(0)}' não vem dos dados")
    return " "


def conferir_inicio(t: str, lista: list[dict]) -> list[str]:
    """A página inicial: cada nome de senador mostrado está na lista de dados, e todos estão lá."""
    erros = []
    nomes = {i["nome"] for i in lista}
    # A lista mostra o nome com as iniciais maiúsculas; compara sem caixa nem espaços extras.
    norm = re.sub(r"\s+", " ", t).lower()
    for n in nomes:
        if " ".join(n.lower().split()) not in norm:
            erros.append(f"inicio: senador da lista de dados não aparece: {n}")
    return erros


def rodar(textos: dict[str, str], dados: dict) -> list[str]:
    erros, meta, lista = [], dados["meta"], dados["lista"]
    for item in lista:
        ok = permitidos(dados["perfis"][item["slug"]], meta)
        for chave, t in textos.items():
            if chave.startswith(f"senador/{item['slug']}/"):
                erros += conferir_texto(t, ok, chave)
    erros += conferir_verificacoes(textos["verificacoes"], dados["verificacoes"], meta)
    erros += conferir_inicio(textos["inicio"], lista)
    return erros


def carregar() -> tuple[dict[str, str], dict]:
    meta = json.load(open(D / "metadados.json"))
    lista = json.load(open(D / "senadores.json"))
    perfis = {i["slug"]: json.load(open(D / "senadores" / f"{i['slug']}.json")) for i in lista}
    textos = {"verificacoes": texto(OUT / "verificacoes" / "index.html")}
    textos["inicio"] = texto(OUT / "index.html")
    for i in lista:
        for arq in paginas_do_senador(i["slug"]):
            if not arq.exists():
                continue
            rel = arq.relative_to(OUT).parent.as_posix() + "/"
            textos[rel] = texto(arq)
    v = json.load(open(D / "verificacoes.json"))
    return textos, {"meta": meta, "lista": lista, "perfis": perfis, "verificacoes": v}


def mutacoes(textos: dict[str, str], lista: list[dict]) -> list[tuple[str, dict[str, str]]]:
    """Cada uma estraga uma página de um jeito; o teste tem de acusar todas.

    Nenhuma página é fixa: cada estrago vai na primeira página de senador que tem o alvo. Na virada do ano
    a página padrão ainda mostra o ano anterior, sem contato nem equipe, e um senador pode sair do mandato.
    Estrago sem nenhum alvo no site (um dado que o freio escondeu de todos) é avisado e não conta.
    """
    perfis = sorted(k for k in textos if k.startswith("senador/"))
    casos: list[tuple[str, dict[str, str]]] = []

    def troca(nome, chaves, de, para, vezes=1):
        chave = next((k for k in chaves if re.search(de, textos[k])), None)
        if chave is None:
            print(f"aviso: nenhuma página tem o alvo de: {nome}")
            return
        novo = dict(textos)
        novo[chave] = re.sub(de, para, novo[chave], count=vezes)
        casos.append((nome, novo))

    troca(
        "um centavo a mais no salário",
        perfis,
        r"(R\$\s?\d{2}\.\d{3},\d)(\d)",
        lambda m: m.group(1) + str((int(m.group(2)) + 1) % 10),
    )
    troca(
        "um valor em milhares trocado",
        perfis,
        r"\b(\d{1,3}) mil\b",
        lambda m: f"{int(m.group(1)) + 1} mil",
    )
    troca(
        "sinal de menos inventado num valor em milhares",
        perfis,
        r"R\$\s?(\d{1,3}) mil",
        lambda m: f"R$ -{m.group(1)} mil",
    )
    troca("percentual trocado", perfis, r"\b(\d{1,2}) ?%", lambda m: f"{int(m.group(1)) + 50} %")
    troca(
        "e-mail que não é do senador",
        perfis,
        r"[\w.+-]+@senado\.leg\.br",
        "outra.pessoa@senado.leg.br",
    )
    troca("telefone a mais", perfis, r"Contato", "Contato (61) 9999-0000")
    troca("data de atualização trocada", perfis, r"\d{2}/\d{2}/\d{4}", "01/01/2020")
    troca(
        "contagem de pessoas trocada",
        perfis,
        r"\b(\d+) pessoas",
        lambda m: f"{int(m.group(1)) + 7} pessoas",
    )
    troca("número solto sem origem", perfis, r"Resumo de", "Resumo 777 de")
    troca("ano que não está nos dados", perfis, r"Resumo de (\d{4})", "Resumo de 2019")
    troca(
        "contagem trocada em Verificações",
        ["verificacoes"],
        r"\(\s?(\d{4})\s?\)\s?(\d+)",
        lambda m: f"({m.group(1)}) {int(m.group(2)) + 500}",
    )
    troca(
        "senador sumido da página inicial",
        ["inicio"],
        "(?i)" + r"\s+".join(map(re.escape, lista[0]["nome"].split())),
        "Fulano",
        vezes=0,
    )
    return casos


def main() -> int:
    textos, dados = carregar()
    perfis = sum(k.startswith("senador/") for k in textos)
    erros = rodar(textos, dados)
    print(f"páginas de senador lidas: {perfis} | mais 'Verificações' e a página inicial")
    falhas_mut = []
    if "--mutacoes" in sys.argv:
        casos = mutacoes(textos, dados["lista"])
        for nome, estragado in casos:
            if not rodar(estragado, dados):
                falhas_mut.append(nome)
        print(f"mutações acusadas: {len(casos) - len(falhas_mut)} de {len(casos)}")
        for n in falhas_mut:
            print("  MUTAÇÃO NÃO ACUSADA:", n)
    print("ERROS:", len(erros))
    for e in erros[:30]:
        print(" ", e)
    return 1 if erros or falhas_mut else 0


if __name__ == "__main__":
    sys.exit(main())

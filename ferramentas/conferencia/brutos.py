"""Recalcula a verba e os fornecedores de cada senador a partir das despesas brutas do Senado e compara com o site.

É independente do pipeline: não importa nada de `pipeline/`, só lê `data/raw/api/ceaps_{ano}.json` (o que o Senado
publicou) e `web/dados/senadores/*.json` (o que o site mostra). As regras de classificação do fornecedor foram
escritas de novo, a partir da D034 (CNPJ com dígitos verificadores = empresa; CPF = pessoa física; o resto = outro).

Para cada senador e ano em que o site mostra a verba, confere:
  - o total do ano, o valor de cada mês e o valor de cada categoria;
  - o mês de maior uso (o valor tem de ser o maior da série);
  - as 10 maiores empresas, na ordem: CNPJ, nome (a grafia mais frequente), quantidade e total;
  - quantas empresas há no ano e os grupos sem nome (pessoa física, outro, sem documento): quantidade, total e maior.
Confere também que o site não mostra fornecedor de um ano em que não mostra a verba.

Uso, a partir da raiz (não precisa de .env nem de rede):
  python3 ferramentas/conferencia/brutos.py              confere os dados
  python3 ferramentas/conferencia/brutos.py --mutacoes   e prova que o teste sabe falhar: estraga os dados de
                                                         propósito, de várias formas, e exige que cada uma seja acusada
Termina com a contagem de ERROS; zero é o esperado. Sai com falha se houver erro ou uma mutação passar sem ser acusada.
"""

import collections
import copy
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
DADOS = ROOT / "web/dados"
MAX_EMPRESAS = 10  # contrato dos dados: o perfil leva as 10 maiores empresas por ano
SEM_CATEGORIA = "Sem categoria"
FORMATO_CNPJ = re.compile(r"^\d{2}\.\d{3}\.\d{3}/\d{4}-\d{2}$")
CPF_NO_NOME = re.compile(r"(?<!\d)\d{3}\.?\d{3}\.?\d{3}-?\d{2}(?!\d)")


# --- regras escritas de novo, a partir da D034 -----------------------------------------------------------------
def cnpj_valido(digitos):
    if len(digitos) != 14 or not digitos.isdigit() or len(set(digitos)) == 1:
        return False

    def digito(base, pesos):
        resto = sum(int(base[i]) * pesos[i] for i in range(len(base))) % 11
        return "0" if resto < 2 else str(11 - resto)

    pesos = [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]
    primeiro = digito(digitos[:12], pesos)
    segundo = digito(digitos[:12] + primeiro, [6, *pesos])
    return digitos[12:] == primeiro + segundo


def tipo_do_fornecedor(documento):
    if documento is None:
        return "sem_documento"
    if "*" in documento:
        return "pessoa_fisica"
    digitos = re.sub(r"\D", "", documento)
    if len(digitos) == 11:
        return "pessoa_fisica"
    if FORMATO_CNPJ.match(documento) and cnpj_valido(digitos):
        return "empresa"
    return "outro"


def sem_cpf(nome):
    """O nome da empresa sem um CPF que o Senado às vezes publica junto (D008)."""
    if not CPF_NO_NOME.search(nome):
        return nome  # o nome vai como o Senado publica, inclusive com espaços repetidos
    return re.sub(r"\s+", " ", CPF_NO_NOME.sub("", nome)).strip(" -,;/")


def centavos(valor):
    return round(float(valor) * 100)


# --- o que o Senado publicou ------------------------------------------------------------------------------------
def ler_brutos(anos):
    """Soma, a partir das linhas brutas, tudo o que o site mostra, por (senador, ano)."""
    linhas = []
    for ano in anos:
        linhas += json.load(open(ROOT / f"data/raw/api/ceaps_{ano}.json"))
    nomes = collections.defaultdict(collections.Counter)
    por = collections.defaultdict(
        lambda: {
            "total": 0,
            "meses": collections.defaultdict(int),
            "categorias": collections.defaultdict(int),
            "empresas": collections.defaultdict(lambda: [0, 0]),
            "grupos": collections.defaultdict(lambda: [0, 0, None]),
        }
    )
    for r in linhas:
        valor = centavos(r["valorReembolsado"])
        d = por[(int(r["codSenador"]), int(r["ano"]))]
        d["total"] += valor
        d["meses"][int(r["mes"])] += valor
        categoria = (r["tipoDespesa"] or "").strip() or SEM_CATEGORIA
        d["categorias"][categoria] += valor
        tipo = tipo_do_fornecedor(r["cpfCnpj"])
        if tipo == "empresa":
            nomes[r["cpfCnpj"]][sem_cpf(r["fornecedor"] or "")] += 1
            e = d["empresas"][r["cpfCnpj"]]
            e[0] += valor
            e[1] += 1
        else:
            g = d["grupos"][tipo]
            g[0] += valor
            g[1] += 1
            g[2] = valor if g[2] is None else max(g[2], valor)
    # o mesmo CNPJ aparece com grafias diferentes: vale a mais frequente e, no empate, a primeira em ordem alfabética
    melhor = {
        cnpj: sorted(c.items(), key=lambda par: (-par[1], par[0]))[0][0]
        for cnpj, c in nomes.items()
    }
    return por, melhor


def ler_site():
    lista = json.load(open(DADOS / "senadores.json"))
    return {it["slug"]: json.load(open(DADOS / "senadores" / f"{it['slug']}.json")) for it in lista}


# --- a conferência --------------------------------------------------------------------------------------------
def conferir(perfis, brutos, melhor_nome):
    """Devolve (erros, contagem por tipo de campo). Não lê nem grava nada: serve também às mutações."""
    erros = []
    n = collections.Counter()

    def igual(tipo, onde, mostrado, esperado):
        n[tipo] += 1
        if mostrado != esperado:
            erros.append(
                f"{onde}: o site mostra {mostrado!r} e as despesas brutas dão {esperado!r}"
            )

    for slug, p in sorted(perfis.items()):
        cota = {a["ano"]: a for a in (p["cota"] or {"anos": []})["anos"]}
        forn = {a["ano"]: a for a in (p["fornecedores"] or {"anos": []})["anos"]}
        if set(forn) != set(cota):
            erros.append(
                f"{slug}: anos dos fornecedores {sorted(forn)} diferem dos da verba {sorted(cota)}"
            )
        for ano, a in cota.items():
            b = brutos.get((p["codigo"], ano))
            onde = f"{slug} {ano}"
            if b is None:
                erros.append(f"{onde}: o site mostra a verba e não há despesa bruta")
                continue
            igual("total do ano", onde, a["total_centavos"], b["total"])
            igual(
                "meses do ano",
                f"{onde} (lista de meses)",
                [m["mes"] for m in a["meses"]],
                sorted(b["meses"]),
            )
            for m in a["meses"]:
                igual(
                    "valor de cada mês",
                    f"{onde} mês {m['mes']}",
                    m["total_centavos"],
                    b["meses"].get(m["mes"]),
                )
            esperadas = {c: v for c, v in b["categorias"].items() if v != 0}
            mostradas = {
                c["nome_oficial"]: c["total_centavos"]
                for c in a["categorias"]
                if c["total_centavos"] != 0
            }
            igual(
                "categorias do ano",
                f"{onde} (categorias com valor)",
                sorted(mostradas),
                sorted(esperadas),
            )
            for c, v in mostradas.items():
                igual("valor de cada categoria", f"{onde} {c[:40]}", v, esperadas.get(c))
            maior = a["maior_mes"]
            igual(
                "mês de maior uso",
                f"{onde} (valor do maior mês)",
                maior["total_centavos"],
                max(b["meses"].values()),
            )
            igual(
                "mês de maior uso",
                f"{onde} (o mês indicado)",
                b["meses"].get(maior["mes"]),
                maior["total_centavos"],
            )

            f = forn.get(ano)
            if f is None:
                erros.append(f"{onde}: há verba e o site não traz o bloco de fornecedores")
                continue
            ordem = sorted(b["empresas"].items(), key=lambda par: (-par[1][0], par[0]))[
                :MAX_EMPRESAS
            ]
            igual(
                "empresas do ano",
                f"{onde} (quantas empresas)",
                f["total_empresas"],
                len(b["empresas"]),
            )
            igual(
                "empresas do ano",
                f"{onde} (empresas listadas)",
                [e["cnpj"] for e in f["empresas"]],
                [c for c, _ in ordem],
            )
            esperado = dict(ordem)
            for e in f["empresas"]:
                total, qtd = esperado.get(e["cnpj"], (None, None))
                igual("total de cada empresa", f"{onde} {e['cnpj']}", e["total_centavos"], total)
                igual("quantidade de cada empresa", f"{onde} {e['cnpj']}", e["qtd_despesas"], qtd)
                bruto = melhor_nome.get(e["cnpj"])
                # o nome tem de ser a grafia mais frequente; se tinha CPF junto, só o resto do nome conta
                igual("nome de cada empresa", f"{onde} {e['cnpj']}", e["nome"], bruto)
            grupos = sorted(b["grupos"].items())
            mostrados = [
                (g["tipo"], g["qtd_despesas"], g["total_centavos"], g["maior_centavos"])
                for g in f["agrupados"]
            ]
            igual(
                "grupos sem nome",
                f"{onde} (pessoa física, outro, sem documento)",
                mostrados,
                [(t, v[1], v[0], v[2]) for t, v in grupos],
            )
        n["verba oculta (não é erro)"] += len(
            {a for (c, a) in brutos if c == p["codigo"]} - set(cota)
        )
    return erros, n


# --- o teste sabe falhar ---------------------------------------------------------------------------------------
def primeiro(perfis, achar):
    """O primeiro (slug, bloco do ano) que satisfaz `achar`."""
    for slug, p in sorted(perfis.items()):
        for a in (p["fornecedores"] or {"anos": []})["anos"]:
            if achar(p, a):
                return slug, p, a
    raise SystemExit("não achei dados para montar uma das mutações")


def mutacoes(perfis):
    """(nome, função que estraga uma cópia dos perfis). Cada uma precisa ser acusada por `conferir`."""

    def cota_do(p, a):
        return next(c for c in p["cota"]["anos"] if c["ano"] == a["ano"])

    def com_duas_empresas(p, a):
        return len(a["empresas"]) >= 2

    def com_grupo(p, a):
        return bool(a["agrupados"])

    def com_dois_meses(p, a):
        return len(cota_do(p, a)["meses"]) >= 2

    def com_duas_categorias(p, a):
        return len([c for c in cota_do(p, a)["categorias"] if c["total_centavos"]]) >= 2

    def estraga(achar, mudar):
        def aplicar(copia):
            slug, p, a = primeiro(copia, achar)
            mudar(p, a, cota_do(p, a))

        return aplicar

    def troca_nomes(copia):
        a, b = sorted(copia)[:2]
        copia[a]["fornecedores"], copia[b]["fornecedores"] = (
            copia[b]["fornecedores"],
            copia[a]["fornecedores"],
        )

    def troca_ordem(p, a, c):
        a["empresas"][0], a["empresas"][1] = a["empresas"][1], a["empresas"][0]

    def move_um_centavo(p, a, c):
        c["meses"][0]["total_centavos"] += 1
        c["meses"][1]["total_centavos"] -= 1

    return [
        (
            "um centavo a mais no total do ano",
            estraga(
                com_duas_empresas, lambda p, a, c: c.update(total_centavos=c["total_centavos"] + 1)
            ),
        ),
        (
            "um centavo a mais em um mês",
            estraga(
                com_dois_meses,
                lambda p, a, c: c["meses"][0].update(
                    total_centavos=c["meses"][0]["total_centavos"] + 1
                ),
            ),
        ),
        (
            "um centavo movido de um mês para outro (o total não muda)",
            estraga(com_dois_meses, move_um_centavo),
        ),
        (
            "um centavo a mais em uma categoria",
            estraga(
                com_duas_categorias,
                lambda p, a, c: next(x for x in c["categorias"] if x["total_centavos"]).update(
                    total_centavos=next(x for x in c["categorias"] if x["total_centavos"])[
                        "total_centavos"
                    ]
                    + 1
                ),
            ),
        ),
        (
            "o mês de maior uso aponta outro valor",
            estraga(
                com_dois_meses,
                lambda p, a, c: c["maior_mes"].update(
                    total_centavos=c["maior_mes"]["total_centavos"] - 1
                ),
            ),
        ),
        (
            "o nome de uma empresa trocado",
            estraga(
                com_duas_empresas,
                lambda p, a, c: a["empresas"][0].update(nome=a["empresas"][1]["nome"]),
            ),
        ),
        (
            "um acento perdido no nome de uma empresa",
            estraga(
                com_duas_empresas,
                lambda p, a, c: a["empresas"][0].update(
                    nome=a["empresas"][0]["nome"].replace("a", "á", 1).replace("e", "é", 1)
                    if re.search("[ae]", a["empresas"][0]["nome"])
                    else a["empresas"][0]["nome"] + "á"
                ),
            ),
        ),
        ("duas empresas fora de ordem", estraga(com_duas_empresas, troca_ordem)),
        (
            "um centavo a menos no total de uma empresa",
            estraga(
                com_duas_empresas,
                lambda p, a, c: a["empresas"][0].update(
                    total_centavos=a["empresas"][0]["total_centavos"] - 1
                ),
            ),
        ),
        (
            "uma despesa a mais na quantidade de uma empresa",
            estraga(
                com_duas_empresas,
                lambda p, a, c: a["empresas"][0].update(
                    qtd_despesas=a["empresas"][0]["qtd_despesas"] + 1
                ),
            ),
        ),
        (
            "um CNPJ trocado por outro",
            estraga(
                com_duas_empresas,
                lambda p, a, c: a["empresas"][0].update(cnpj=a["empresas"][1]["cnpj"]),
            ),
        ),
        (
            "uma empresa retirada da lista",
            estraga(com_duas_empresas, lambda p, a, c: a["empresas"].pop(0)),
        ),
        (
            "o número de empresas do ano errado",
            estraga(
                com_duas_empresas, lambda p, a, c: a.update(total_empresas=a["total_empresas"] + 1)
            ),
        ),
        (
            "o maior pagamento de um grupo errado",
            estraga(
                com_grupo,
                lambda p, a, c: a["agrupados"][0].update(
                    maior_centavos=a["agrupados"][0]["maior_centavos"] + 1
                ),
            ),
        ),
        (
            "a quantidade de um grupo errada",
            estraga(
                com_grupo,
                lambda p, a, c: a["agrupados"][0].update(
                    qtd_despesas=a["agrupados"][0]["qtd_despesas"] + 1
                ),
            ),
        ),
        ("um grupo retirado", estraga(com_grupo, lambda p, a, c: a["agrupados"].pop(0))),
        ("os fornecedores de dois senadores trocados", troca_nomes),
    ]


def provar_que_sabe_falhar(perfis, brutos, melhor):
    erros_base, _ = conferir(perfis, brutos, melhor)
    if erros_base:
        raise SystemExit("as mutações só fazem sentido com zero erros nos dados de verdade")
    nao_acusadas = []
    for nome, estraga in mutacoes(perfis):
        copia = copy.deepcopy(perfis)
        estraga(copia)
        achados, _ = conferir(copia, brutos, melhor)
        print(
            f"  {'acusada ' if achados else 'PASSOU  '} {nome}"
            + (f"  ({len(achados)} erro(s))" if achados else "")
        )
        if not achados:
            nao_acusadas.append(nome)
    return nao_acusadas


def main():
    meta = json.load(open(DADOS / "metadados.json"))
    ini, fim = (int(x) for x in meta["anos"].split("-"))
    brutos, melhor = ler_brutos(range(ini, fim + 1))
    perfis = ler_site()
    erros, n = conferir(perfis, brutos, melhor)
    print(
        f"dados de {meta['data_referencia']} | anos {ini}-{fim} | senadores no site: {len(perfis)}"
    )
    for tipo, qtd in sorted(n.items()):
        print(f"  {qtd:6d} {tipo}")
    print(f"campos conferidos: {sum(v for k, v in n.items() if 'não é erro' not in k)}")
    falhas = []
    if "--mutacoes" in sys.argv:
        print("o teste sabe falhar? (cada mutação precisa ser acusada)")
        falhas = provar_que_sabe_falhar(perfis, brutos, melhor)
        print(
            f"mutações acusadas: {len(mutacoes(perfis)) - len(falhas)} de {len(mutacoes(perfis))}"
        )
    print("ERROS:", len(erros) + len(falhas))
    for e in erros[:20]:
        print(" ", e)
    for f in falhas:
        print("  mutação não acusada:", f)
    return 1 if erros or falhas else 0


if __name__ == "__main__":
    sys.exit(main())

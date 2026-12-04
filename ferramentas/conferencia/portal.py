"""Leitura do portal do Senado (P05 de docs/prova.md): o site mostra o que o portal mostra ao cidadão?

Abre a página "Recursos Utilizados" de cada senador no portal de transparência do Senado
(www6g.senado.leg.br/transparencia/sen/{código}/?ano={ano dos dados}), lê o TEXTO que ela exibe e compara com o
que o site mostra (os arquivos de web/dados/). É independente de propósito: não importa nada de pipeline/ nem de
web/, e não recalcula regra nenhuma do pipeline. A única interpretação é a do próprio texto: o telefone abreviado
("3303-6187 / 6188") vira dois números.

O que compara, para cada senador, quando o site mostra o dado:
  - estado (UF) e partido, no cabeçalho do portal;
  - anos do mandato ("Período 2023-2031");
  - endereço do gabinete, cada telefone e o e-mail;
  - verba do mandato do ano: o valor de cada categoria que o portal lista com valor acima de zero, comparado com
    as categorias do site, sem a "Sem categoria" (o portal não a mostra; caso 3 de "Verificações");
  - moradia do ano: "Não utilizou" ou "Utilizou (em N meses)", para o auxílio e para o imóvel funcional;
  - equipe: comissionados, efetivos e requisitados do bloco "Gabinete" (o total da tela inclui estagiários e
    terceirizados, e o do site não; caso 2 de "Verificações").
O salário não entra: a consulta de remuneração do portal exige reCAPTCHA, e o projeto não o contorna.

Duas falhas diferentes, dois avisos diferentes: "o portal mudou de formato" (o campo não foi achado) e "o dado
diverge". Se a verba do portal for de outro dia que não o dos dados do site, a verba não é comparada (foto
diferente dos dados) e isso é dito. Se o portal responder com a página "Verificando sua conexão", com outro
código que não 200, ou com erro de rede, a leitura PARA e avisa: não há tentativa de contornar.

Carga pequena: 1 página por senador, 1 pedido por vez, 10 segundos entre eles (o Crawl-delay de www25), com o
User-Agent do projeto. Cerca de 14 minutos para 81 senadores. O HTML de cada página fica em
ferramentas/saida/portal/{data}/ (fora do git), com o hash SHA-256 em hashes.json.

Uso, a partir da raiz:
  python3 ferramentas/conferencia/portal.py                 todos os senadores
  AMOSTRA=5 python3 ferramentas/conferencia/portal.py       só os 5 primeiros
  DADOS=/outra/pasta python3 ferramentas/conferencia/portal.py   compara com outra pasta de dados
  python3 ferramentas/conferencia/portal.py --mutacoes      também estraga os dados lidos e exige que se acuse
  python3 ferramentas/conferencia/portal.py --guardadas     relê as páginas já guardadas do dia, sem pedir nada ao Senado
Termina com a contagem de ERROS (divergências e mudanças de formato); zero é o esperado.
"""

from __future__ import annotations

import hashlib
import html
import json
import os
import re
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
D = Path(os.environ.get("DADOS", ROOT / "web" / "dados"))
SAIDA = ROOT / "ferramentas" / "saida" / "portal"
URL = "https://www6g.senado.leg.br/transparencia/sen/{codigo}/?ano={ano}"
USER_AGENT = "senadados-pipeline/0.1"
PAUSA = 10.0


class Parada(Exception):
    """O portal pediu verificação de navegador ou não respondeu como esperado: parar, não contornar."""


def baixar(codigo: int, ano: int) -> str:
    req = urllib.request.Request(
        URL.format(codigo=codigo, ano=ano), headers={"User-Agent": USER_AGENT}
    )
    try:
        with urllib.request.urlopen(req, timeout=60) as r:
            if r.status != 200:
                raise Parada(f"o portal respondeu {r.status} para o senador {codigo}")
            corpo = r.read().decode("utf-8", errors="replace")
    except urllib.error.HTTPError as e:
        raise Parada(f"o portal respondeu {e.code} para o senador {codigo}") from e
    except (urllib.error.URLError, TimeoutError) as e:
        raise Parada(f"erro de rede no senador {codigo}: {e}") from e
    if re.search(r"Verificando sua conex", corpo, re.I) or "Recursos Utilizados" not in corpo:
        raise Parada(
            f"o portal pediu verificação de navegador (ou mudou) no senador {codigo}; parei sem contornar"
        )
    return corpo


def texto(pagina: str) -> str:
    s = re.sub(r"<script.*?</script>|<style.*?</style>", " ", pagina, flags=re.S)
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", s))).strip()


def centavos(valor: str) -> int:
    inteiro, cent = valor.replace(".", "").split(",")
    return int(inteiro) * 100 + int(cent)


def entre(t: str, de: str, ate: str) -> str | None:
    m = re.search(re.escape(de) + r"\s*(.*?)\s*(?:" + ate + ")", t)
    return m.group(1) if m else None


def telefones(campo: str) -> list[str]:
    """ "(61) 3303-6187 / 6188" -> ["(61) 3303-6187", "(61) 3303-6188"]: o final abreviado usa o começo anterior."""
    numeros, anterior = [], None
    for parte in re.split(r"\s*/\s*|\s*;\s*|\s*,\s*", campo.strip()):
        cheio = re.fullmatch(r"\((\d{2})\)\s*(\d{4,5})-(\d{4})", parte)
        if cheio:
            anterior = cheio.groups()
            numeros.append(f"({anterior[0]}) {anterior[1]}-{anterior[2]}")
        elif anterior and re.fullmatch(r"\d{4}", parte):
            numeros.append(f"({anterior[0]}) {anterior[1]}-{parte}")
        elif parte:
            numeros.append(f"? {parte}")
    return numeros


def ler(t: str) -> dict:
    """O que a página do portal mostra, em texto. Campo não achado fica None (mudança de formato)."""
    lido: dict = {}
    cab = re.search(r"Senadores [^-]+? - ([A-Z]{2}) (.*?) Período (\d{4})-(\d{4})", t)
    lido["uf"], lido["cabecalho"], lido["mandato"] = (
        (cab.group(1), cab.group(2), [int(cab.group(3)), int(cab.group(4))])
        if cab
        else (None, None, None)
    )
    lido["endereco"] = entre(t, "Gabinete:", r"Telefones:|E-mail:|Escritório de apoio:|Proposições")
    tel = entre(t, "Telefones:", r"FAX:|E-mail:|Site pessoal:|Escritório de apoio:|Proposições")
    lido["telefones"] = telefones(tel) if tel is not None else None
    lido["email"] = entre(t, "E-mail:", r"Site pessoal:|Escritório de apoio:|Proposições")
    data = re.search(r"Sistema Cotas - Dados de (\d{2})/(\d{2})/(\d{4})", t)
    lido["data_cota"] = f"{data.group(3)}-{data.group(2)}-{data.group(1)}" if data else None
    bloco = entre(t, "Recurso Valor", r"Total")
    lido["categorias"] = (
        sorted(
            centavos(v)
            for v in re.findall(r"(\d{1,3}(?:\.\d{3})*,\d{2})", bloco)
            if centavos(v) > 0
        )
        if bloco is not None
        else None
    )
    beneficios = {}
    for nome, chave in (("Auxílio-Moradia", "auxilio"), ("Imóvel Funcional", "imovel")):
        m = re.search(
            re.escape(nome)
            + r" (Não utilizou|Renúncia ao benefício|Utilizou \(em (\d+) m[eê]s(?:es)?\)|Utilizou)",
            t,
        )
        # "Renúncia ao benefício" e "Não utilizou": nenhum mês de uso
        usou = bool(m) and m.group(1).startswith("Utilizou")
        beneficios[chave] = None if not m else (int(m.group(2) or -1) if usou else 0)
    lido["moradia"] = beneficios
    gab = entre(t, "Local / Vínculo Quantidade Gabinete", r"Escritório\(s\) de Apoio|Subsídios")
    if gab is None:
        lido["equipe"] = None
    else:
        vinculos = dict(re.findall(r"([A-Za-zÀ-ú]+) (\d+) pessoa\(s\)", gab))
        lido["equipe"] = sum(
            int(vinculos.get(v, 0)) for v in ("Comissionados", "Efetivos", "Requisitados")
        )
    return lido


def comparar(
    p: dict, lido: dict, ano: int, data_ref: str
) -> tuple[list[str], list[str], list[str]]:
    """(divergências, mudanças de formato, observações) de um senador."""
    div, fmt, obs = [], [], []
    nome = p["nome"]

    def achou(campo):
        if lido.get(campo) is None:
            fmt.append(f"{nome}: não achei '{campo}' na página do portal")
            return False
        return True

    if achou("uf") and lido["uf"] != p["uf"]:
        div.append(f"{nome}: estado {lido['uf']} no portal, {p['uf']} no site")
    if achou("cabecalho") and p["partido"] != "S/Partido" and p["partido"] not in lido["cabecalho"]:
        div.append(
            f"{nome}: partido {p['partido']} não aparece no cabeçalho do portal ({lido['cabecalho']})"
        )
    mandato = (p.get("quem_e") or {}).get("mandato")
    if mandato and achou("mandato") and lido["mandato"] != [mandato["inicio"], mandato["fim"]]:
        div.append(
            f"{nome}: mandato {lido['mandato']} no portal, {mandato['inicio']}-{mandato['fim']} no site"
        )
    contato = p.get("contato") or {}
    norm = lambda s: re.sub(r"\s+", " ", s or "").strip().lower()  # noqa: E731
    if (
        contato.get("endereco")
        and achou("endereco")
        and norm(lido["endereco"]) != norm(contato["endereco"])
    ):
        div.append(
            f"{nome}: endereço '{lido['endereco']}' no portal, '{contato['endereco']}' no site"
        )
    if contato.get("telefones") and achou("telefones"):
        for tel in contato["telefones"]:
            if tel not in lido["telefones"]:
                div.append(
                    f"{nome}: telefone {tel} do site não está no portal ({lido['telefones']})"
                )
    if contato.get("email") and achou("email") and norm(lido["email"]) != norm(contato["email"]):
        div.append(f"{nome}: e-mail '{lido['email']}' no portal, '{contato['email']}' no site")
    cota = next((a for a in (p.get("cota") or {"anos": []})["anos"] if a["ano"] == ano), None)
    if cota and achou("categorias") and achou("data_cota"):
        if lido["data_cota"] != data_ref:
            obs.append(
                f"{nome}: verba do portal de {lido['data_cota']}, dados do site de {data_ref}; não comparada"
            )
        else:
            site = sorted(
                c["total_centavos"] for c in cota["categorias"] if c["nome"] != "Sem categoria"
            )
            if site != lido["categorias"]:
                div.append(
                    f"{nome}: verba por categoria difere (portal {lido['categorias']}, site {site})"
                )
    moradia = next((a for a in (p.get("moradia") or {"anos": []})["anos"] if a["ano"] == ano), None)
    if moradia:
        for chave, campo in (("auxilio", "auxilio_moradia"), ("imovel", "imovel_funcional")):
            no_site = sum(m[campo] for m in moradia["meses"])
            no_portal = lido["moradia"].get(chave)
            if no_portal is None:
                fmt.append(f"{nome}: não achei '{chave}' na página do portal")
            elif no_portal != no_site:
                div.append(f"{nome}: {campo} em {no_portal} meses no portal, {no_site} no site")
    equipe = p.get("equipe")
    if equipe and equipe["ano"] == ano and achou("equipe") and lido["equipe"] != equipe["pessoas"]:
        div.append(
            f"{nome}: equipe {lido['equipe']} no portal (comissionados, efetivos e requisitados), {equipe['pessoas']} no site"
        )
    return div, fmt, obs


def mutacoes(p: dict, lido: dict, ano: int, data_ref: str) -> list[tuple[str, bool]]:
    """Estraga o que foi lido do portal, de vários jeitos; cada estrago tem de virar divergência."""
    casos = []

    def caso(nome, estraga):
        copia = json.loads(json.dumps(lido))
        if comparar(p, copia, ano, data_ref)[0]:
            raise AssertionError("a cópia do que foi lido já diverge antes do estrago")
        if estraga(copia) is False:
            return
        casos.append((nome, bool(comparar(p, copia, ano, data_ref)[0])))

    caso("estado trocado", lambda x: x.update(uf="ZZ"))
    caso("mandato trocado", lambda x: x.update(mandato=[1999, 2007]) if x["mandato"] else False)
    caso(
        "endereço trocado",
        lambda x: (
            x.update(endereco=(x["endereco"] or "") + " x")
            if (p.get("contato") or {}).get("endereco")
            else False
        ),
    )
    caso(
        "telefone a menos",
        lambda x: (
            x.update(telefones=x["telefones"][1:])
            if (p.get("contato") or {}).get("telefones")
            else False
        ),
    )
    caso(
        "e-mail trocado",
        lambda x: (
            x.update(email="outro@senado.leg.br")
            if (p.get("contato") or {}).get("email")
            else False
        ),
    )
    caso(
        "um centavo numa categoria",
        lambda x: (
            x.update(categorias=[x["categorias"][0] + 1, *x["categorias"][1:]])
            if x["categorias"] and x["data_cota"] == data_ref
            else False
        ),
    )
    caso(
        "um mês a mais de imóvel",
        lambda x: (
            x["moradia"].update(imovel=(x["moradia"]["imovel"] or 0) + 1)
            if any(a["ano"] == ano for a in (p.get("moradia") or {"anos": []})["anos"])
            else False
        ),
    )
    caso(
        "uma pessoa a mais na equipe",
        lambda x: x.update(equipe=(x["equipe"] or 0) + 1) if p.get("equipe") else False,
    )
    return casos


def main() -> int:
    meta = json.load(open(D / "metadados.json"))
    lista = json.load(open(D / "senadores.json"))
    amostra = int(os.environ.get("AMOSTRA", "0"))
    if amostra:
        lista = lista[:amostra]
    data_ref = meta["data_referencia"]
    ano = int(data_ref[:4])
    pasta = SAIDA / data_ref
    pasta.mkdir(parents=True, exist_ok=True)
    hashes, divergencias, formato, observacoes = {}, [], [], []
    mut_total = mut_acusadas = 0
    mut_falhas = []
    lidos = 0
    parada = None
    print(
        f"dados do site de {data_ref}; lendo {len(lista)} páginas do portal, 1 a cada {PAUSA:.0f} s"
    )
    for i, item in enumerate(lista):
        if i and "--guardadas" not in sys.argv:
            time.sleep(PAUSA)
        guardada = pasta / f"{item['codigo']}.html"
        if "--guardadas" in sys.argv:
            if not guardada.exists():
                parada = f"não há página guardada do senador {item['codigo']} em {pasta}"
                break
            pagina = guardada.read_text()
        else:
            try:
                pagina = baixar(item["codigo"], ano)
            except Parada as e:
                parada = str(e)
                break
            guardada.write_text(pagina)
        hashes[item["codigo"]] = hashlib.sha256(pagina.encode()).hexdigest()
        p = json.load(open(D / "senadores" / f"{item['slug']}.json"))
        lido = ler(texto(pagina))
        lidos += 1
        d, f, o = comparar(p, lido, ano, data_ref)
        divergencias += d
        formato += f
        observacoes += o
        # só estraga a leitura de quem passou: num senador que já diverge, o estrago não prova nada
        if "--mutacoes" in sys.argv and not d:
            for nome, acusada in mutacoes(p, lido, ano, data_ref):
                mut_total += 1
                mut_acusadas += acusada
                if not acusada:
                    mut_falhas.append(f"{item['nome']}: {nome}")
    (pasta / "hashes.json").write_text(json.dumps(hashes, indent=1))
    print(f"páginas lidas: {lidos} de {len(lista)} | HTML e hashes em {pasta.relative_to(ROOT)}")
    if parada:
        print("PAROU:", parada)
    if "--mutacoes" in sys.argv:
        print(f"mutações acusadas: {mut_acusadas} de {mut_total}")
        for m in mut_falhas[:10]:
            print("  MUTAÇÃO NÃO ACUSADA:", m)
    print(f"observações (não são erro): {len(observacoes)}")
    for o in observacoes[:10]:
        print(" ", o)
    print(f"o portal mudou de formato: {len(formato)}")
    for e in formato[:20]:
        print(" ", e)
    print(f"divergências: {len(divergencias)}")
    for e in divergencias[:40]:
        print(" ", e)
    erros = len(divergencias) + len(formato) + (1 if parada else 0)
    print("ERROS:", erros)
    return 1 if erros or mut_falhas else 0


if __name__ == "__main__":
    sys.exit(main())

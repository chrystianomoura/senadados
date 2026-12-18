"""Relatório da prova (docs/prova.md, passo 7): junta o resultado de cada conferência num documento só, com a data.

Lê as saídas que o testar.sh deixa em ferramentas/saida/teste/ (e a do portal, se houver) e escreve
ferramentas/saida/relatorio-da-prova.md: para cada promessa de P01 a P10, a conferência que a sustenta, a linha
de resumo que ela imprimiu, o número de erros e as mutações acusadas. Não roda nenhuma conferência: só lê o que
já rodou. Uma conferência sem saída aparece como "não rodou", e a promessa não conta como provada. A exceção
é a leitura do portal (P05), que não bloqueia a publicação (D057) e aparece como "não rodou nesta vez".

Publicação (D061): a rotina diária roda este script com --rotina e grava o resultado em data/relatorio-da-prova.md,
no mesmo commit que registra a atualização do dia; o README cita esse arquivo. Com --rotina, uma conferência que
a rotina não roda (os testes do código e os fluxos de clique, por tempo: D056) aparece como "não roda na rotina",
com a data da última rodada completa registrada em docs/andamento.md, e não conta como falha.

Uso, a partir da raiz:
  python3 ferramentas/conferencia/relatorio.py                      depois do testar.sh
  python3 ferramentas/conferencia/relatorio.py --rotina --saida data/relatorio-da-prova.md
Termina com falha se alguma conferência teve erro, mutação não acusada ou não rodou (com --rotina, sempre 0:
o relatório descreve o dia, e quem para a rotina são as próprias conferências).
"""

from __future__ import annotations

import json
import re
import sys
from datetime import datetime
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LOGS = ROOT / "ferramentas" / "saida" / "teste"
SAIDA = ROOT / "ferramentas" / "saida" / "relatorio-da-prova.md"
ROTINA = "--rotina" in sys.argv
# O que a rotina diária não roda, por tempo (D056); o testar.sh roda tudo.
NAO_RODAM_NA_ROTINA = {"testes-pipeline", "fluxos"}
# A leitura do portal não bloqueia a publicação (D057, decisão 4), e o testar.sh só a roda com PORTAL=1.
OPCIONAIS = {"portal"}

# Promessa -> (frase curta, [(conferência, arquivo de saída)]). As frases resumem a tabela de docs/prova.md.
PROMESSAS = {
    "P01": (
        "Todo campo exibido tem origem registrada no manifesto",
        [("manifesto.py", "manifesto")],
    ),
    "P02": (
        "O Senado concorda com ele mesmo, ou o número não aparece",
        [("testes do pipeline", "testes-pipeline")],
    ),
    "P03": (
        "Do dado bruto à tela, nada se perde nem muda",
        [
            ("dados.py", "dados"),
            ("brutos.py", "brutos"),
            ("paginas.mjs", "paginas"),
            ("fluxos.mjs", "fluxos"),
        ],
    ),
    "P04": (
        "Nada aparece na tela sem estar nos dados",
        [("reverso.py", "reverso"), ("formatacao.py", "formatacao")],
    ),
    "P05": ("O site mostra o que o portal do Senado mostra", [("portal.py", "portal")]),
    "P06": ("O teste sabe falhar", []),  # as mutações de cada conferência, somadas no fim
    "P07": ("Com os mesmos dados, a mesma saída", [("repetir.py", "repetibilidade")]),
    "P08": (
        "Nenhum CPF nem nome de assessor chega ao site",
        [("privacidade.py", "privacidade"), ("site.py", "html")],
    ),
    "P09": (
        "O que ficou de fora é contado em Verificações",
        [("fora.py", "fora"), ("paginas.mjs (outras.mjs)", "paginas")],
    ),
    "P10": ("O limite é dito: não é auditoria", []),
}


def ler(nome: str) -> str | None:
    arq = LOGS / f"{nome}.log"
    return arq.read_text(errors="replace") if arq.exists() else None


def erros(texto: str) -> int | None:
    m = re.findall(r"ERROS:\s*(\d+)", texto)
    if m:
        return int(m[-1])
    if re.search(r"\b(\d+) passed\b", texto) and not re.search(r"\bfailed\b", texto):
        return 0
    return None


def mutacoes(texto: str) -> list[tuple[int, int]]:
    return [
        (int(a), int(b)) for a, b in re.findall(r"acusad[oa]s?[^\n]*?:\s*(\d+) de (\d+)", texto)
    ]


def resumo(texto: str) -> str:
    linhas = [
        linha.strip()
        for linha in texto.splitlines()
        if linha.strip()
        and not linha.startswith(" ")
        and not re.match(r"(ERROS|largura \d+|endereço testado|-|\.{5,})", linha.strip())
    ]
    return " · ".join(linhas[-4:])[:400]


def main() -> int:
    saida = SAIDA
    if "--saida" in sys.argv:
        saida = Path(sys.argv[sys.argv.index("--saida") + 1]).resolve()
    agora = datetime.now().astimezone().strftime("%d/%m/%Y %H:%M")
    try:
        meta = json.loads((ROOT / "web" / "dados" / "metadados.json").read_text())
        d = meta["data_referencia"]
        dados = f"Dados do Senado de {d[8:10]}/{d[5:7]}/{d[:4]}, anos {meta['anos']}, {meta['senadores']} senadores."
    except (OSError, KeyError, ValueError):
        dados = "Data dos dados: não encontrada (web/dados/metadados.json)."
    falhas, total_mut, total_acusadas = [], 0, 0
    somados = (
        set()
    )  # a mesma saída pode sustentar duas promessas (paginas: P03 e P09); soma uma vez
    partes = [
        "# Relatório da prova dos dados",
        "",
        f"Gerado em {agora}{' pela rotina diária' if ROTINA else ''}. {dados} As promessas estão em "
        "`docs/prova.md`. Prova que o site mostra o que o Senado publica, e não que o Senado esteja certo: "
        "não é uma auditoria (P10).",
        "",
        "| Promessa | Conferência | Erros | Mutações acusadas | O que ela disse |",
        "|---|---|---|---|---|",
    ]
    for p, (frase, conferencias) in PROMESSAS.items():
        if not conferencias:
            continue
        for nome, log in conferencias:
            texto = ler(log)
            if texto is None and ROTINA and log in NAO_RODAM_NA_ROTINA:
                partes.append(
                    f"| {p} {frase} | {nome} | não roda na rotina | | veja a última rodada completa em docs/andamento.md |"
                )
                continue
            if texto is None and log in OPCIONAIS:
                partes.append(
                    f"| {p} {frase} | {nome} | não rodou nesta vez | | opcional: não bloqueia a publicação (D057) |"
                )
                continue
            if texto is None:
                falhas.append(f"{p}: {nome} não rodou")
                partes.append(f"| {p} {frase} | {nome} | não rodou | | |")
                continue
            e = erros(texto)
            mut = mutacoes(texto)
            acusadas = sum(a for a, _ in mut)
            feitas = sum(b for _, b in mut)
            if log not in somados:
                somados.add(log)
                total_mut += feitas
                total_acusadas += acusadas
            if e is None:
                falhas.append(f"{p}: {nome} sem linha de resultado")
            elif e:
                falhas.append(f"{p}: {nome} com {e} erro(s)")
            if acusadas != feitas:
                falhas.append(f"{p}: {nome} com mutação não acusada")
            mut_txt = f"{acusadas} de {feitas}" if feitas else ""
            texto_resumo = resumo(texto).replace("|", "/")
            partes.append(
                f"| {p} {frase} | {nome} | {'?' if e is None else e} | {mut_txt} | {texto_resumo} |"
            )
    partes += [
        "",
        f"**P06, o teste sabe falhar:** {total_acusadas} de {total_mut} mutações acusadas, somando as conferências acima.",
        "",
        "**Resultado:** " + ("todas as conferências passaram." if not falhas else "há pendências:"),
    ]
    partes += [f"- {f}" for f in falhas]
    saida.parent.mkdir(parents=True, exist_ok=True)
    saida.write_text("\n".join(partes) + "\n")
    print(f"relatório em {saida} | mutações: {total_acusadas} de {total_mut}")
    print("ERROS:", len(falhas))
    for f in falhas:
        print(" ", f)
    return 0 if ROTINA else (1 if falhas else 0)


if __name__ == "__main__":
    sys.exit(main())

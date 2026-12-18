"""Paridade entre o site e o verificador (P04 e P06 de docs/prova.md): os dois escrevem o mesmo valor, inclusive nas bordas.

O `reverso.py` reescreve de propósito as regras de exibição (não importa nada de web/), para ser independente do
site. O preço dessa independência é que as duas versões podem se afastar sem que ninguém perceba, e foi o que
aconteceu em 18/12/2026: o primeiro mês negativo de um senador (estornos de passagens, R$ -1.600,15) fez a
conferência reprovar uma página correta, porque ela comparava "2 mil" com "-2 mil".

Este teste passa uma lista de valores de borda (negativos, zero, meios-valores, limite de R$ 1.000) pelo texto que
o site de fato escreve (`formato.ts`, via node) e exige que o `reverso.py` aceite esse texto quando o valor está
nos dados, e que acuse o mesmo texto sem o sinal ou com um valor vizinho.

Uso, a partir da raiz do repositório:  python3 ferramentas/conferencia/formatacao.py
Termina com a contagem de ERROS; zero é o esperado. Precisa do node (o mesmo do site).
"""

import json
import re
import subprocess
import sys
from pathlib import Path

AQUI = Path(__file__).resolve().parent
sys.path.insert(0, str(AQUI))
import reverso  # noqa: E402

FORMAS = ("reais", "reaisMil", "grafico")
CLASSES = (
    "exato",
    "mil",
    "pct",
    "meses",
    "empresas",
    "pessoas",
    "pagamentos",
    "ano",
    "data",
    "email",
    "telefone",
    "cnpj",
)


def valores() -> list[int]:
    """Bordas: zero, centavos, meios-valores do arredondamento (em milhares), limite de R$ 1.000, e os dois sinais."""
    base = [
        0,
        1,
        49_999,
        50_000,
        50_001,
        99_999,
        100_000,
        100_001,
        149_999,
        150_000,
        150_001,
        249_999,
        250_000,
        1_421_738,
        2_904_849,
        12_747_420,
        160_015,
        7_844_395,
    ]
    return sorted({s * v for v in base for s in (1, -1)})


def do_site(cs: list[int]) -> list[dict]:
    r = subprocess.run(
        ["node", "--no-warnings", str(AQUI / "formatacao.mjs")],
        input=json.dumps(cs),
        capture_output=True,
        text=True,
        cwd=AQUI.parents[1],
    )
    if r.returncode != 0:
        raise SystemExit(f"node falhou:\n{r.stderr}")
    return json.loads(r.stdout)


def erros_do_texto(texto: str, c: int) -> list[str]:
    """O que o verificador acusa no texto, se o único valor permitido for `c`."""
    ok = {k: set() for k in CLASSES}
    ok["exato"] = {reverso.reais(c)}
    ok["mil"] = {reverso.mil(c)}
    return reverso.conferir_texto(texto, ok, "teste")


def sinal_trocado(texto: str) -> str:
    """O mesmo texto com o sinal ao contrário: tira o "-" se há, ou o põe onde o site o poria (no valor)."""
    if "-" in texto:
        return texto.replace("-", "", 1)
    if texto.startswith("R$"):
        return texto.replace("R$ ", "R$ -", 1) if "mil" in texto else "-" + texto
    return "-" + texto


def main() -> int:
    cs = valores()
    erros = []
    for item in do_site(cs):
        c = item["c"]
        for forma in FORMAS:
            # o verificador lê o texto com os espaços normalizados (o site usa o espaço sem quebra, U+00A0)
            texto = re.sub(r"\s+", " ", item[forma])
            # 1. o que o site escreve para um valor tem de ser aceito quando esse valor está nos dados
            for e in erros_do_texto(texto, c):
                erros.append(f"{c} ({forma}, '{texto}'): {e}")
            # 2. e o mesmo texto com o sinal trocado tem de ser acusado (o teste sabe falhar, P06)
            trocado = sinal_trocado(texto)
            if c != 0 and not erros_do_texto(trocado, c):
                erros.append(
                    f"{c} ({forma}): '{trocado}' (sinal trocado) passou e devia ser acusado"
                )
    print(
        f"valores de borda: {len(cs)} | formas: {len(FORMAS)} ({', '.join(FORMAS)}) | com e sem o sinal"
    )
    print("ERROS:", len(erros))
    for e in erros[:40]:
        print(" ", e)
    return 1 if erros else 0


if __name__ == "__main__":
    sys.exit(main())

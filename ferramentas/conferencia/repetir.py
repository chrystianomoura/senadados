"""Repetibilidade (P07 de docs/prova.md): com os mesmos dados de entrada, o pipeline gera a mesma saída.

Três partes:
  1. Registra o hash SHA-256 e o tamanho de cada arquivo baixado do Senado (data/raw/), com a data dos dados, em
     ferramentas/saida/repetibilidade.json (fora do git). É o que permite dizer, depois, de que bytes a carga saiu.
  2. Roda a limpeza duas vezes, com os mesmos arquivos e a mesma data de referência, em pastas temporárias, e
     exige o mesmo conteúdo, tabela por tabela; e o mesmo conteúdo do banco local em uso (data/limpo/).
  3. Roda a exportação duas vezes contra o banco na nuvem (só leitura) e exige os mesmos arquivos, byte a byte.

Não grava nada em data/ nem em web/: as duas rodadas vão para pastas temporárias, apagadas no fim.
O que não entra: as verificações baixam páginas do Senado no momento em que rodam, e o Senado muda todo dia; a
repetição delas depende de guardar as páginas, e isso não é feito (registrado em docs/prova.md).

Uso, a partir da raiz (precisa do .env, com DATABASE_URL_LEITURA, de data/raw/ e de data/limpo/):
  uv run --project pipeline --env-file .env python ferramentas/conferencia/repetir.py
Termina com a contagem de ERROS; zero é o esperado.
"""

import hashlib
import json
import os
import sqlite3
import sys
import tempfile
from contextlib import closing
from datetime import date, datetime
from pathlib import Path

from senadados_pipeline import exportar, limpeza
from senadados_pipeline.config import anos_do_projeto

ROOT = Path(__file__).resolve().parents[2]
RAW = ROOT / "data" / "raw"
LOCAL = ROOT / "data" / "limpo" / "senadados.sqlite"
SAIDA = ROOT / "ferramentas" / "saida" / "repetibilidade.json"
# Só as tabelas que a limpeza cria; as verificações acrescentam outras ao banco local depois.
TABELAS = ("senadores", "despesas", "metadados")


def sha256(caminho: Path) -> str:
    h = hashlib.sha256()
    with open(caminho, "rb") as f:
        for bloco in iter(lambda: f.read(1 << 20), b""):
            h.update(bloco)
    return h.hexdigest()


def conteudo(banco: Path) -> dict[str, list[tuple]]:
    """Cada tabela da limpeza, com as linhas em ordem (a ordem física do arquivo não conta)."""
    with closing(sqlite3.connect(banco)) as c:
        return {t: sorted(c.execute(f"SELECT * FROM {t}").fetchall(), key=repr) for t in TABELAS}


def arquivos(pasta: Path) -> dict[str, str]:
    return {
        p.relative_to(pasta).as_posix(): sha256(p) for p in sorted(pasta.rglob("*")) if p.is_file()
    }


def main() -> int:
    erros: list[str] = []
    referencia = date.fromisoformat(
        dict(sqlite3.connect(LOCAL).execute("SELECT chave, valor FROM metadados"))[
            "data_referencia"
        ]
    )
    anos = anos_do_projeto(referencia)

    # 1) hash dos dados brutos
    brutos = arquivos(RAW)
    SAIDA.parent.mkdir(parents=True, exist_ok=True)
    SAIDA.write_text(
        json.dumps(
            {
                "data_referencia": referencia.isoformat(),
                "registrado_em": datetime.now().astimezone().isoformat(timespec="seconds"),
                "arquivos": {
                    k: {"sha256": v, "bytes": (RAW / k).stat().st_size} for k, v in brutos.items()
                },
            },
            ensure_ascii=False,
            indent=1,
        )
    )
    print(f"dados brutos: {len(brutos)} arquivos com hash em {SAIDA.relative_to(ROOT)}")

    with tempfile.TemporaryDirectory() as tmp:
        tmp = Path(tmp)
        # 2) limpeza, duas vezes
        for n in (1, 2):
            limpeza.build(RAW, tmp / f"limpeza{n}.sqlite", referencia, anos)
        a, b = conteudo(tmp / "limpeza1.sqlite"), conteudo(tmp / "limpeza2.sqlite")
        local = conteudo(LOCAL)
        for t in TABELAS:
            if a[t] != b[t]:
                erros.append(f"limpeza: a tabela {t} mudou de uma rodada para a outra")
            if a[t] != local[t]:
                erros.append(f"limpeza: a tabela {t} difere do banco local em uso ({LOCAL.name})")
        print(
            f"limpeza: 2 rodadas com os dados de {referencia} | despesas: {len(a['despesas'])} | "
            f"iguais entre si: {a == b} | iguais ao banco local: {a == local}"
        )

        # 3) exportação, duas vezes
        url = os.environ["DATABASE_URL_LEITURA"]
        for n in (1, 2):
            exportar.run(url, tmp / f"exportacao{n}" / "dados", log=lambda _m: None)
        e1, e2 = arquivos(tmp / "exportacao1" / "dados"), arquivos(tmp / "exportacao2" / "dados")
        if e1 != e2:
            diferentes = sorted(k for k in e1.keys() | e2.keys() if e1.get(k) != e2.get(k))
            erros.append(
                f"exportação: {len(diferentes)} arquivos mudaram entre as rodadas: {diferentes[:5]}"
            )
        print(f"exportação: 2 rodadas | arquivos: {len(e1)} | iguais byte a byte: {e1 == e2}")

    print("ERROS:", len(erros))
    for e in erros:
        print(" ", e)
    return 1 if erros else 0


if __name__ == "__main__":
    sys.exit(main())

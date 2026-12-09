"""Coleta dos dados abertos do Senado.

Baixa a lista dos senadores em exercício e as despesas da cota (CEAPS) de cada ano.
Só grava no disco as despesas de quem está na lista (decisão D026): a API devolve
também ex-senadores, e esses dados não devem ser guardados.

A API é a fonte principal (D005). O que a API devolve é gravado sem alteração; a
limpeza e a validação vêm em etapas seguintes.
"""

from __future__ import annotations

import argparse
import json
import sys
import time
from collections.abc import Iterable
from datetime import date, datetime
from pathlib import Path

import httpx

from senadados_pipeline.config import (
    BASE_URL,
    ESPERA_ENTRE_TENTATIVAS,
    FIRST_YEAR,
    LEGIS_URL,
    MAX_DIVERGENCIA_LISTAS,
    RAW_DIR,
    TENTATIVAS,
    anos_do_projeto,
)

MANIFEST = "coleta.json"
ESCOPO = "escopo.json"

# Erros que costumam passar sozinhos: vale tentar de novo. Os outros (404, 400...) não.
TRANSIENT_STATUS = {429, 500, 502, 503, 504}


class ColetaError(Exception):
    """A coleta falhou ou o Senado devolveu algo diferente do esperado."""


def _fetch(client: httpx.Client, path: str, parse, *, attempts: int, wait: float, headers=None):
    """Faz um GET e devolve `parse(resposta)`. Tenta de novo em erro de rede ou de servidor."""
    last_error: Exception | None = None
    for attempt in range(1, attempts + 1):
        try:
            response = client.get(path, headers=headers)
            response.raise_for_status()
            return parse(response)
        except httpx.HTTPStatusError as error:
            last_error = error
            if error.response.status_code not in TRANSIENT_STATUS:
                break
        except (httpx.TransportError, ValueError) as error:
            last_error = error
        if attempt < attempts:
            time.sleep(wait * attempt)
    raise ColetaError(f"falha ao ler {path}: {last_error}") from last_error


def get_json(
    client: httpx.Client,
    path: str,
    *,
    attempts: int = TENTATIVAS,
    wait: float = ESPERA_ENTRE_TENTATIVAS,
    headers=None,
):
    """GET que devolve o JSON."""
    return _fetch(
        client,
        path,
        lambda response: response.json(),
        attempts=attempts,
        wait=wait,
        headers=headers,
    )


def get_text(
    client: httpx.Client,
    path: str,
    *,
    attempts: int = TENTATIVAS,
    wait: float = ESPERA_ENTRE_TENTATIVAS,
) -> str:
    """GET que devolve o texto da página (HTML)."""
    return _fetch(client, path, lambda response: response.text, attempts=attempts, wait=wait)


def fetch_senadores(client: httpx.Client) -> dict:
    """Lista oficial dos senadores em exercício, como o Senado publica."""
    payload = get_json(client, "/senadores")
    if not isinstance(payload, dict) or not isinstance(payload.get("data"), list):
        raise ColetaError("a lista de senadores veio em formato inesperado")
    if not payload["data"]:
        raise ColetaError("a lista de senadores veio vazia")
    for item in payload["data"]:
        if "codigoParlamentar" not in item:
            raise ColetaError("senador sem 'codigoParlamentar' na lista")
    return payload


def senator_codes(senadores: dict) -> set[int]:
    return {int(item["codigoParlamentar"]) for item in senadores["data"]}


def fetch_legis_codes(client: httpx.Client) -> set[int]:
    """Códigos da lista de senadores em exercício da API legislativa.

    Essa API só devolve JSON a quem pede (sem o cabeçalho, devolve XML).
    """
    payload = get_json(
        client, f"{LEGIS_URL}/senador/lista/atual", headers={"Accept": "application/json"}
    )
    try:
        lista = payload["ListaParlamentarEmExercicio"]["Parlamentares"]["Parlamentar"]
        codes = {int(item["IdentificacaoParlamentar"]["CodigoParlamentar"]) for item in lista}
    except (KeyError, TypeError, ValueError) as error:
        raise ColetaError(f"a lista legislativa veio em formato inesperado: {error!r}") from error
    if not codes:
        raise ColetaError("a lista legislativa veio vazia")
    return codes


def reconcile(adm: set[int], legis: set[int]) -> dict:
    """Escopo do dia: só quem as duas listas oficiais dizem que está em exercício (D063).

    Quando um senador troca de lugar com o suplente, as duas APIs do Senado não mudam ao mesmo
    tempo. Quem está em uma só fica de fora no dia e é registrado. Se as listas divergem em mais
    de 5% dos senadores, algo está errado com uma delas e a coleta para.
    """
    escopo = sorted(adm & legis)
    so_adm, so_legis = sorted(adm - legis), sorted(legis - adm)
    if not escopo:
        raise ColetaError("as duas listas de senadores não têm nenhum código em comum")
    if len(so_adm) + len(so_legis) > MAX_DIVERGENCIA_LISTAS * len(adm | legis):
        raise ColetaError(
            "as listas de senadores do Senado divergem demais: "
            f"só na administrativa {so_adm}; só na legislativa {so_legis}"
        )
    return {"escopo": escopo, "so_administrativa": so_adm, "so_legislativa": so_legis}


def read_escopo(raw_dir: Path) -> set[int]:
    """Os senadores do escopo que a coleta gravou. Falha fechada se faltar ou estiver errado."""
    path = raw_dir / ESCOPO
    if not path.exists():
        raise ColetaError(f"falta {path}; rode a coleta antes")
    try:
        escopo = json.loads(path.read_text(encoding="utf-8"))["escopo"]
        codes = {int(code) for code in escopo}
    except (ValueError, KeyError, TypeError) as error:
        raise ColetaError(f"{path.name} está em formato inesperado: {error!r}") from error
    if not codes:
        raise ColetaError(f"{path.name} não tem nenhum senador")
    return codes


def fetch_despesas(client: httpx.Client, year: int, codes: set[int]) -> list[dict]:
    """Despesas de um ano, só dos senadores em exercício (D026)."""
    payload = get_json(client, f"/senadores/despesas_ceaps/{year}")
    if not isinstance(payload, list):
        raise ColetaError(f"as despesas de {year} vieram em formato inesperado")
    for row in payload:
        if "codSenador" not in row:
            raise ColetaError(f"despesa de {year} sem 'codSenador'")
    return [row for row in payload if int(row["codSenador"]) in codes]


def write_json(path: Path, data) -> None:
    """Grava o JSON de forma atômica, para não deixar arquivo pela metade."""
    path.parent.mkdir(parents=True, exist_ok=True)
    temp = path.with_suffix(path.suffix + ".tmp")
    temp.write_text(json.dumps(data, ensure_ascii=False), encoding="utf-8")
    temp.replace(path)


def read_manifest(output: Path) -> dict:
    """Quando cada arquivo foi baixado. Serve para conferir que bases são da mesma foto."""
    path = output / MANIFEST
    if not path.exists():
        return {"senadores": None, "despesas": {}}
    return json.loads(path.read_text(encoding="utf-8"))


def update_manifest(output: Path, when: datetime, *, year: int | None = None) -> None:
    """Registra a hora do download da lista de senadores (`year` vazio) ou de um ano."""
    manifest = read_manifest(output)
    stamp = when.isoformat(timespec="seconds")
    if year is None:
        manifest["senadores"] = stamp
    else:
        manifest["despesas"][str(year)] = stamp
    write_json(output / MANIFEST, manifest)


def now_local() -> datetime:
    return datetime.now().astimezone()


def collect(
    client: httpx.Client,
    output: Path,
    years: Iterable[int],
    *,
    overwrite: bool = False,
    log=print,
    clock=now_local,
) -> dict[str, list[Path]]:
    """Baixa a lista de senadores e as despesas dos anos pedidos.

    Não sobrescreve arquivo existente, a menos que `overwrite` seja verdadeiro. Cada
    download é registrado em `coleta.json`, com a data e a hora.
    """
    written: list[Path] = []
    skipped: list[Path] = []

    senadores = fetch_senadores(client)
    reconciliado = reconcile(senator_codes(senadores), fetch_legis_codes(client))
    codes = set(reconciliado["escopo"])

    list_path = output / "senadores_atuais.json"
    if list_path.exists() and not overwrite:
        skipped.append(list_path)
    else:
        # A lista fica como o Senado publica; o escopo do dia vai num arquivo ao lado.
        write_json(list_path, senadores)
        write_json(output / ESCOPO, reconciliado)
        update_manifest(output, clock())
        written.append(list_path)
    log(f"{len(codes)} senadores em exercício")
    for chave, rotulo in (
        ("so_administrativa", "só na lista administrativa"),
        ("so_legislativa", "só na lista legislativa"),
    ):
        if reconciliado[chave]:
            log(f"fora do escopo, {rotulo}: {reconciliado[chave]}")

    for year in years:
        path = output / "api" / f"ceaps_{year}.json"
        if path.exists() and not overwrite:
            skipped.append(path)
            log(f"{year}: já existe, pulado")
            continue
        rows = fetch_despesas(client, year, codes)
        write_json(path, rows)
        update_manifest(output, clock(), year=year)
        written.append(path)
        log(f"{year}: {len(rows)} despesas")

    return {"written": written, "skipped": skipped}


def parse_years(text: str) -> list[int]:
    """Aceita '2026', '2023-2026' ou '2008,2010-2012'."""
    years: list[int] = []
    for part in text.split(","):
        part = part.strip()
        if "-" in part:
            start, end = (int(x) for x in part.split("-", 1))
            if start > end:
                raise ValueError(f"intervalo invertido: {part}")
            years.extend(range(start, end + 1))
        else:
            years.append(int(part))
    for year in years:
        if year < FIRST_YEAR or year > date.today().year:
            raise ValueError(f"ano fora do intervalo {FIRST_YEAR}-{date.today().year}: {year}")
    return sorted(set(years))


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Coleta os dados abertos do Senado.")
    parser.add_argument(
        "--anos",
        default="{}-{}".format(*anos_do_projeto()),
        help="anos das despesas, por exemplo 2026, 2023-2026 ou 2008,2010-2012",
    )
    parser.add_argument("--saida", type=Path, default=RAW_DIR, help="pasta de saída")
    parser.add_argument(
        "--sobrescrever",
        action="store_true",
        help="substitui arquivos que já existem (por padrão, eles são pulados)",
    )
    args = parser.parse_args(argv)

    try:
        years = parse_years(args.anos)
        with httpx.Client(base_url=BASE_URL, timeout=60.0) as client:
            collect(client, args.saida, years, overwrite=args.sobrescrever)
    except (ColetaError, ValueError) as error:
        print(f"erro: {error}", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

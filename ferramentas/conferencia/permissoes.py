"""Testa as permissões dos papéis do banco conectando como cada um (D042, menor privilégio).

Exemplo com publico.perfil e interno.verificacao_perfil: sd_leitura lê o publico, mas não lê o interno nem escreve;
sd_carga lê o interno, mas não faz UPDATE nem cria tabela. Tudo o que roda é desfeito no fim (rollback).

Uso, a partir da raiz:  uv run --project pipeline --env-file .env python ferramentas/conferencia/permissoes.py
"""

import os
import sys

import psycopg


def tent(url, sql):
    try:
        with psycopg.connect(url, connect_timeout=15) as c, c.cursor() as cur:
            cur.execute(sql)
            r = cur.fetchone() if cur.description else "ok"
            c.rollback()
            return f"permitido {r}"
    except psycopg.errors.InsufficientPrivilege:
        return "NEGADO"
    except Exception as e:
        return f"erro {type(e).__name__}"


L, C = os.environ["DATABASE_URL_LEITURA"], os.environ["DATABASE_URL_CARGA"]
erros = 0
for papel, url, deve, sql in [
    ("sd_leitura", L, True, "SELECT count(*), count(foto_url) FROM publico.perfil"),
    ("sd_leitura", L, False, "SELECT count(*) FROM interno.verificacao_perfil"),
    ("sd_leitura", L, False, "INSERT INTO publico.perfil (cod_senador) VALUES (1)"),
    ("sd_leitura", L, False, "DELETE FROM publico.perfil"),
    ("sd_carga", C, True, "SELECT count(*) FROM interno.verificacao_perfil"),
    ("sd_carga", C, False, "UPDATE publico.perfil SET foto_url = NULL"),
    ("sd_carga", C, False, "CREATE TABLE publico.x (a int)"),
]:
    r = tent(url, sql)
    certo = r.startswith("permitido") if deve else r == "NEGADO"
    erros += not certo
    print(f"{papel:11} {sql[:58]:58} -> {r}{'' if certo else '  <- ERRADO'}")
print("ERROS:", erros)
sys.exit(1 if erros else 0)

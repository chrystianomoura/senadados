"""Constantes compartilhadas pelas etapas do pipeline."""

from datetime import date
from pathlib import Path

BASE_URL = "https://adm.senado.gov.br/adm-dadosabertos/api/v1"

# Portal de transparência: a única fonte do uso mensal de moradia (não há API para isso).
PORTAL_URL = "https://www6g.senado.leg.br/transparencia"

# API de dados abertos legislativos: a lista com a foto e o mandato de cada senador (D045).
LEGIS_URL = "https://legis.senado.leg.br/dadosabertos"

# A cota (CEAPS) tem despesas a partir de 2008.
FIRST_YEAR = 2008


def anos_do_projeto(hoje: date | None = None) -> list[int]:
    """Os anos que o Senadados processa: o atual e o anterior (D048)."""
    ano = (hoje or date.today()).year
    return [ano - 1, ano]


ROOT = Path(__file__).resolve().parents[3]
RAW_DIR = ROOT / "data" / "raw"
CLEAN_DB = ROOT / "data" / "limpo" / "senadados.sqlite"

# Acima dessa fração de falhas num dado descritivo, ele some para todos (D037).
MAX_FAILURE_RATE = 0.05

# Acima dessa fração de senadores em que as duas listas oficiais não concordam, a coleta para
# (D063).
MAX_DIVERGENCIA_LISTAS = 0.05

# Pedidos simultâneos às páginas do portal de transparência (contato, moradia, salário). O host
# dessas páginas mostra uma verificação de segurança a quem pede o robots.txt; 2 por vez, em vez
# de 8, pesa menos para o Senado antes da rotina diária (D058).
PORTAL_WORKERS = 2

# Identificação do pipeline nas consultas ao Senado (sem dados pessoais).
USER_AGENT = "senadados-pipeline/0.1"

# Migrações SQL do banco na nuvem (D042), aplicadas em ordem pelo `migrar`.
MIGRACOES_DIR = ROOT / "pipeline" / "migracoes"

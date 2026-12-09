"""A rotina diária (`atualizacao-diaria.yml`): o passo das conferências para quando uma falha.

Cada conferência roda como `"$@" 2>&1 | tee ...`. Sem `pipefail`, o código de saída do pipe é o do
`tee` (sempre 0), e uma conferência com erro não impedia a publicação. Estes testes leem o
passo do arquivo da rotina e rodam a função `roda` de verdade.
"""

import re
import subprocess
from pathlib import Path

import pytest

ROTINA = Path(__file__).resolve().parents[2] / ".github" / "workflows" / "atualizacao-diaria.yml"


def passo_das_conferencias() -> str:
    texto = ROTINA.read_text(encoding="utf-8")
    achou = re.search(r"- name: conferências\n(.*?)\n      - name: ", texto, re.DOTALL)
    assert achou, "o passo 'conferências' não está na rotina"
    return achou.group(1)


def preambulo_e_funcao() -> str:
    """As linhas `set ...` e a função `roda` do passo, sem os comandos das conferências."""
    linhas = passo_das_conferencias().splitlines()
    uteis = [
        linha.strip() for linha in linhas if re.match(r"\s*(set -|mkdir -p|p=|roda\(\))", linha)
    ]
    assert any(linha.startswith("roda()") for linha in uteis), "a função roda sumiu"
    return "\n".join(uteis)


def rodar(comando: str, pasta: Path) -> subprocess.CompletedProcess:
    script = f"{preambulo_e_funcao()}\n{comando}\n"
    return subprocess.run(
        ["bash", "-c", script], cwd=pasta, capture_output=True, text=True, check=False
    )


def test_o_passo_das_conferencias_liga_o_pipefail():
    assert re.search(r"set -[a-z]*e[a-z]*o pipefail|set -o pipefail", passo_das_conferencias())


def test_conferencia_com_erro_para_a_rotina(tmp_path):
    resultado = rodar("roda falha false\necho depois", tmp_path)
    assert resultado.returncode != 0
    assert "depois" not in resultado.stdout


def test_conferencia_com_erro_depois_de_imprimir_tambem_para(tmp_path):
    resultado = rodar("roda falha sh -c 'echo ERROS: 2; exit 1'\necho depois", tmp_path)
    assert resultado.returncode != 0
    assert "depois" not in resultado.stdout


def test_conferencia_sem_erro_segue_e_guarda_a_saida(tmp_path):
    resultado = rodar("roda ok sh -c 'echo ERROS: 0'\necho depois", tmp_path)
    assert resultado.returncode == 0
    assert "depois" in resultado.stdout
    assert (tmp_path / "ferramentas/saida/teste/ok.log").read_text() == "ERROS: 0\n"


def test_sem_o_pipefail_o_erro_passaria_e_o_teste_sabe_acusar(tmp_path):
    # Mutação: a mesma função sem o pipefail deixa o erro passar. Prova que os testes acima
    # dependem do pipefail e não passariam por acaso.
    sem = preambulo_e_funcao().replace("pipefail", "").replace("set -eo ", "set -e")
    sem = re.sub(r"set -o *\n", "", sem)
    script = f"{sem}\nroda falha false\necho depois\n"
    resultado = subprocess.run(
        ["bash", "-c", script], cwd=tmp_path, capture_output=True, text=True, check=False
    )
    assert resultado.returncode == 0
    assert "depois" in resultado.stdout


@pytest.mark.parametrize("nome", ["privacidade", "html", "manifesto", "fora", "reverso"])
def test_cada_conferencia_continua_na_rotina(nome):
    assert re.search(rf"roda {nome} ", passo_das_conferencias())

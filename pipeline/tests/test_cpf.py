"""CPF dentro de textos (D008). Os números aqui são inventados."""

import pytest

from senadados_pipeline import cpf

VALIDO = "12345678909"  # passa nos dígitos verificadores
ERRADO = "12345678900"


def test_digitos_verificadores():
    assert cpf.is_valid_cpf(VALIDO)
    assert not cpf.is_valid_cpf(ERRADO)
    assert not cpf.is_valid_cpf("11111111111")
    assert not cpf.is_valid_cpf("1234567890")


@pytest.mark.parametrize(
    "texto",
    [
        f"MARIA DE TESTE {VALIDO}",
        "MARIA DE TESTE 123.456.789-09",
        "MARIA DE TESTE 123 456 789 09",
        "MARIA DE TESTE 123456789-09",
        f"{VALIDO} MARIA",
        "doc 123.***.***-45",
        "doc ***.456.789-**",
        "CPF 123.456.789-00",  # com pontuação de CPF, vale mesmo com dígito errado
    ],
)
def test_reconhece_cpf(texto):
    assert cpf.has_cpf(texto)


@pytest.mark.parametrize(
    "texto",
    [
        "CPFL ENERGIA S.A.",
        "12.345.678 MARIA DE TESTE",
        "11.222.333/0001-81",
        "11222333000181",
        f"telefone {ERRADO}",
        "(61) 3303-1234",
    ],
)
def test_nao_confunde_outros_numeros_com_cpf(texto):
    assert not cpf.has_cpf(texto)


@pytest.mark.parametrize(
    ("nome", "esperado"),
    [
        (f"MARIA DE TESTE {VALIDO}", "MARIA DE TESTE"),
        (f"MARIA DE TESTE  {VALIDO} ", "MARIA DE TESTE"),
        (f"MARIA DE TESTE - CPF: {VALIDO}", "MARIA DE TESTE"),
        (f"MARIA DE TESTE ({VALIDO})", "MARIA DE TESTE"),
        (f"{VALIDO} MARIA DE TESTE", "MARIA DE TESTE"),
        (f"MARIA {VALIDO} ME", "MARIA ME"),
        (f"MARIA DE TESTE {ERRADO}", "MARIA DE TESTE"),
        ("MARIA 123.456.789-09", "MARIA"),
        (VALIDO, cpf.SEM_NOME),
    ],
)
def test_tira_o_cpf_do_nome(nome, esperado):
    assert cpf.remove_cpf(nome) == esperado
    assert not cpf.has_cpf(cpf.remove_cpf(nome))


@pytest.mark.parametrize(
    "nome",
    ["CPFL ENERGIA S.A.", "12.345.678 MARIA DE TESTE", "POSTO 24 HORAS LTDA -", "EMPRESA  A (SP)"],
)
def test_nome_sem_cpf_nao_muda(nome):
    assert cpf.remove_cpf(nome) == nome

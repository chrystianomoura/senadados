"""CPF dentro de textos (D008): reconhecer e tirar.

O Senado publica empresas de uma pessoa só com o CPF no fim do nome ("NOME DA PESSOA 00000000000").
O CPF nunca é exibido: ele sai do nome na limpeza e na exportação, e a exportação ainda recusa
qualquer texto que o contenha.
"""

from __future__ import annotations

import re

# Com a pontuação de CPF, inteiro ou mascarado (123.***.***-45): vale mesmo com dígito errado.
_PONTUADO = re.compile(r"(?<!\d)(?:\d{3}|\*{3})\.(?:\d{3}|\*{3})\.(?:\d{3}|\*{3})-(?:\d{2}|\*{2})")
# Onze dígitos, juntos ou separados em 3-3-3-2 por ponto, espaço ou traço.
_ONZE = re.compile(r"(?<!\d)\d{3}[. ]?\d{3}[. ]?\d{3}[-. /]?\d{2}(?!\d)")

SEM_NOME = "Nome não informado"


def is_valid_cpf(digits: str) -> bool:
    """Confere os dois dígitos verificadores de um CPF (11 dígitos)."""
    if len(digits) != 11 or not digits.isdigit() or len(set(digits)) == 1:
        return False
    numbers = [int(d) for d in digits]
    return all(
        sum(numbers[i] * (size + 1 - i) for i in range(size)) * 10 % 11 % 10 == numbers[size]
        for size in (9, 10)
    )


def has_cpf(text: str) -> bool:
    """Há um CPF no texto?

    Sem a pontuação, só contam os números que passam nos dígitos verificadores: telefones e outros
    códigos também podem ter onze dígitos.
    """
    if _PONTUADO.search(text):
        return True
    return any(is_valid_cpf(re.sub(r"\D", "", found)) for found in _ONZE.findall(text))


def remove_cpf(name: str) -> str:
    """O nome sem o CPF. Nome sem número desse tipo volta exatamente como veio.

    Dentro de um nome, qualquer sequência de onze dígitos sai, mesmo com dígito verificador errado:
    um CPF digitado errado também identificaria a pessoa.
    """
    cleaned = _ONZE.sub(" ", _PONTUADO.sub(" ", name))
    if cleaned == name:
        return name
    cleaned = re.sub(r"\(\s*\)", " ", cleaned)
    cleaned = re.sub(r"\s+", " ", cleaned).strip()
    cleaned = re.sub(r"(?:[\s,;:/\-–]|\bCPF\b\.?)+$", "", cleaned, flags=re.IGNORECASE).strip()
    return cleaned or SEM_NOME

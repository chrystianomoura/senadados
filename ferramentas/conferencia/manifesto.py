"""Manifesto de cobertura (P01 de docs/prova.md): nenhum campo dos dados do site fica sem origem registrada.

Lê a tabela "O manifesto de dados exibidos" de docs/prova.md (a coluna "Campo no arquivo de dados") e todos os
campos que existem de fato nos arquivos de web/dados/. Cada campo precisa estar escrito, ele mesmo, numa linha do
manifesto (citar só o bloco, como `salario`, não basta), ou estar em NAO_EXIBIDOS, com o motivo. Também acusa
linha do manifesto que aponta para um campo que não existe mais nos arquivos.

É a regra do manifesto: campo novo no contrato sem linha na tabela reprova o teste.

Uso, a partir da raiz (precisa de web/dados/):  python3 ferramentas/conferencia/manifesto.py [--mutacoes]
--mutacoes acrescenta um campo novo aos dados e tira uma linha do manifesto, e exige que os dois sejam acusados.
Termina com a contagem de ERROS; zero é o esperado.
"""

import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
D = ROOT / "web" / "dados"
PROVA = ROOT / "docs" / "prova.md"

# Campos que não aparecem como dado na tela. Cada um com o motivo.
NAO_EXIBIDOS = {
    "codigo": "o código do senador no Senado: só monta o link para o portal",
    "slug": "o endereço da página do senador",
    "foto_url": "na lista, a mesma foto de `quem_e.foto`, que tem linha no manifesto",
}


def caminhos(o, pre: str = "") -> set[str]:
    """Todos os campos finais de um JSON, como `cota.anos[].meses[].mes`."""
    if isinstance(o, dict):
        return set().union(*(caminhos(v, f"{pre}.{k}" if pre else k) for k, v in o.items())) or {
            pre
        }
    if isinstance(o, list):
        return set().union(*(caminhos(v, pre + "[]") for v in o)) or {pre}
    return {pre}


def campos_dos_dados() -> set[str]:
    """Cada campo com o arquivo de onde vem; a lista e o perfil dividem os campos do cadastro."""
    campos = {f"metadados.json:{c}" for c in caminhos(json.load(open(D / "metadados.json")))}
    campos |= {f"verificacoes.json:{c}" for c in caminhos(json.load(open(D / "verificacoes.json")))}
    for c in caminhos(json.load(open(D / "senadores.json"))):
        campos.add("perfil:" + c.removeprefix("[]."))
    for arq in sorted((D / "senadores").glob("*.json")):
        campos |= {f"perfil:{c}" for c in caminhos(json.load(open(arq)))}
    return campos


def linhas_do_manifesto(texto: str) -> dict[str, str]:
    """Campo coberto -> linha do manifesto que o cobre. Lê só a tabela do manifesto."""
    trecho = texto.split("## O manifesto de dados exibidos", 1)[1].split("\n## ", 1)[0]
    cobertos = {}
    for linha in trecho.splitlines():
        partes = [p.strip() for p in linha.split("|")]
        if len(partes) < 4 or partes[1] in ("Dado exibido", "") or set(partes[1]) <= {"-"}:
            continue
        dado, coluna = partes[1], partes[2]
        arquivo = "perfil"  # senadores.json: os campos do cadastro, os mesmos do perfil
        for token in re.findall(r"`([^`]+)`", coluna):
            if token.endswith(".json"):
                arquivo = token if token in ("metadados.json", "verificacoes.json") else "perfil"
            else:
                cobertos[f"{arquivo}:{token}"] = dado
    return cobertos


def coberto(campo: str, cobertos: dict[str, str]) -> bool:
    """Só o próprio campo cobre: um bloco citado inteiro não cobre um campo novo dentro dele."""
    if campo in cobertos:
        return True
    # bloco nulo ("cota": null, de quem não tem a verba provada): coberto se o manifesto tem campos dentro dele
    return any(c.startswith(campo) and c[len(campo)] in ".[" for c in cobertos)


def bloco_vazio_em_todos(linha: str, campos: set[str]) -> bool:
    """O campo da linha fica dentro de um bloco que hoje está nulo, ou de uma lista vazia, em todos os arquivos.

    Acontece quando o freio esconde um dado de todos, ou quando não há motivo nenhum em "Verificações". Não é
    linha sobrando. Basta um arquivo com o bloco preenchido para o campo voltar a ser exigido.
    """
    return any(
        linha.startswith(bloco)
        and linha[len(bloco)] in ".["
        and not any(c != bloco and c.startswith(bloco) and c[len(bloco)] in ".[" for c in campos)
        for bloco in campos
    )


def conferir(campos: set[str], cobertos: dict[str, str]) -> list[str]:
    erros = []
    for campo in sorted(campos):
        nome = campo.split(":", 1)[1]
        if campo.startswith("perfil:") and nome in NAO_EXIBIDOS:
            continue
        if not coberto(campo, cobertos):
            erros.append(f"campo sem linha no manifesto: {campo}")
    for c, dado in cobertos.items():
        if c not in campos and not bloco_vazio_em_todos(c, campos):
            erros.append(f"linha do manifesto ({dado}) aponta para um campo que não existe: {c}")
    return erros


def main() -> int:
    campos = campos_dos_dados()
    cobertos = linhas_do_manifesto(PROVA.read_text())
    erros = conferir(campos, cobertos)
    print(f"campos nos dados: {len(campos)} | campos e blocos no manifesto: {len(cobertos)}")
    falhas = []
    if "--mutacoes" in sys.argv:
        casos = {
            "campo novo nos dados": (campos | {"perfil:salario.bruta_centavos"}, cobertos),
            "linha tirada do manifesto": (
                campos,
                {k: v for k, v in cobertos.items() if k != "perfil:nome"},
            ),
            "linha que aponta para campo que não existe": (
                campos,
                cobertos | {"perfil:patrimonio": "teste"},
            ),
        }
        for nome, (c, m) in casos.items():
            if not conferir(c, m):
                falhas.append(nome)
        print(f"mutações acusadas: {len(casos) - len(falhas)} de {len(casos)}")
        for n in falhas:
            print("  MUTAÇÃO NÃO ACUSADA:", n)
    print("ERROS:", len(erros))
    for e in erros:
        print(" ", e)
    return 1 if erros or falhas else 0


if __name__ == "__main__":
    sys.exit(main())

"""O que ficou de fora é contado em "Verificações" (P09 de docs/prova.md).

A página "Verificações" diz, para cada verificação e ano, quantos senadores foram idênticos, explicados,
pendentes e ocultos (web/dados/verificacoes.json; o outras.mjs confere que a página mostra esse arquivo). Este
script confere o outro lado: nos arquivos de cada senador (web/dados/senadores/), quem tem o dado tem de somar
idênticos + explicados, e quem não tem, pendentes + ocultos. Assim a contagem da página é a de quem de fato
ficou sem o dado no site, e não só um número copiado do banco.

Só a cota pode deixar senadores fora da contagem: quem não teve nenhuma despesa reembolsada no ano não passa
pela verificação. As outras contam os 81.

Exceção, com o motivo: no e-mail, um senador sem e-mail nas duas fontes do Senado conta como "idêntico" (as
duas dizem o mesmo: nenhum), e não aparece no site. Esses casos são listados e não contam como erro, desde que
nenhum senador com e-mail fique de fora da contagem.

Não usa o código do pipeline. Só precisa de web/dados/. Com --mutacoes, estraga os arquivos (em memória) de 5
jeitos e exige que cada um seja acusado.

Uso, a partir da raiz:  python3 ferramentas/conferencia/fora.py --mutacoes
"""

from __future__ import annotations

import copy
import json
import sys
from pathlib import Path

D = Path(__file__).resolve().parents[2] / "web" / "dados"


def tem(p: dict, verificacao: str, ano: int) -> bool:
    """Se o arquivo do senador traz o dado desta verificação neste ano (o que o site mostra)."""
    anos = lambda bloco: any(a["ano"] == ano for a in (bloco or {}).get("anos", []))  # noqa: E731
    contato = p.get("contato") or {}
    quem = p.get("quem_e") or {}
    return {
        "cota": lambda: anos(p.get("cota")),
        "moradia": lambda: anos(p.get("moradia")),
        "equipe": lambda: bool(p.get("equipe")) and p["equipe"]["ano"] == ano,
        "salario": lambda: bool(p.get("salario")) and p["salario"]["ano"] == ano,
        "contato_email": lambda: bool(contato.get("email")),
        "contato_endereco": lambda: bool(contato.get("endereco")),
        "contato_telefones": lambda: bool(contato.get("telefones")),
        "perfil_foto": lambda: bool(quem.get("foto")),
        "perfil_mandato": lambda: bool(quem.get("mandato")),
    }[verificacao]()


def conferir(resumo: list[dict], perfis: list[dict]) -> tuple[list[str], list[str]]:
    erros, notas = [], []
    for r in resumo:
        v, ano = r["verificacao"], r["ano"]
        com = [p["nome"] for p in perfis if tem(p, v, ano)]
        sem = [p["nome"] for p in perfis if not tem(p, v, ano)]
        mostrados = r["identicos"] + r["explicados"]
        fora = r["pendentes"] + r["ocultos"]
        contados = mostrados + fora
        if contados > len(perfis):
            erros.append(f"{v} {ano}: {contados} senadores contados, mas só {len(perfis)} no site")
        # Só a cota deixa senadores fora da contagem (quem não teve nenhuma despesa reembolsada no ano); as
        # outras verificações passam pelos 81, e um senador fora da contagem seria um sumiço sem explicação.
        if v != "cota" and contados != len(perfis):
            erros.append(f"{v} {ano}: {contados} senadores contados, e o site tem {len(perfis)}")
        if (
            v == "contato_email"
            and len(com) < mostrados
            and len(sem) - fora == mostrados - len(com)
        ):
            notas.append(
                f"{v} {ano}: {len(sem)} sem e-mail nas duas fontes, contados como idênticos ({', '.join(sem)})"
            )
            continue
        if len(com) != mostrados:
            erros.append(
                f"{v} {ano}: {len(com)} senadores têm o dado no site, e 'Verificações' conta {mostrados} "
                f"(idênticos + explicados)"
            )
        # quem não foi contado em nada (por exemplo, sem nenhuma despesa no ano) também não tem o dado
        if len(sem) != fora + (len(perfis) - contados):
            erros.append(
                f"{v} {ano}: {len(sem)} senadores sem o dado no site, e 'Verificações' conta {fora} "
                f"(pendentes + ocultos) e {len(perfis) - contados} sem verificação"
            )
    return erros, notas


def main() -> int:
    lista = json.load(open(D / "senadores.json"))
    perfis = [json.load(open(D / "senadores" / f"{s['slug']}.json")) for s in lista]
    resumo = json.load(open(D / "verificacoes.json"))["resumo"]
    erros, notas = conferir(resumo, perfis)
    print(f"verificações conferidas: {len(resumo)} | senadores: {len(perfis)}")
    for n in notas:
        print(f"nota: {n}")
    if "--mutacoes" in sys.argv:
        # Nenhum estrago depende de haver pendente ou oculto no dia: num dia sem nenhum, o teste tem de rodar.
        def moradia_mexida(f):
            r = copy.deepcopy(resumo)
            f(next(x for x in r if x["verificacao"] == "moradia"))
            return r, perfis

        def perfil_sem(campo, quem):
            ps = copy.deepcopy(perfis)
            alvo = next(p for p in ps if p["slug"] == quem["slug"])
            alvo[campo] = None
            return resumo, ps

        mutacoes = [
            (
                "um idêntico a mais",
                lambda: moradia_mexida(lambda x: x.update(identicos=x["identicos"] + 1)),
            ),
            (
                "um idêntico virou pendente",
                lambda: moradia_mexida(
                    lambda x: x.update(identicos=x["identicos"] - 1, pendentes=x["pendentes"] + 1)
                ),
            ),
            (
                "um oculto a mais",
                lambda: moradia_mexida(lambda x: x.update(ocultos=x["ocultos"] + 1)),
            ),
        ]
        # um dado que o freio escondeu de todos não tem de quem sumir
        for nome, campo in (("moradia", "moradia"), ("salário", "salario")):
            if quem := next((p for p in perfis if p.get(campo)), None):
                mutacoes.append(
                    (f"{nome} sumiu de um senador", lambda c=campo, q=quem: perfil_sem(c, q))
                )
            else:
                print(f"aviso: nenhum senador tem {nome}")
        acusadas = 0
        for nome, faz in mutacoes:
            r, ps = faz()
            if conferir(r, ps)[0]:
                acusadas += 1
            else:
                erros.append(f"mutação não acusada: {nome}")
        print(f"mutações acusadas: {acusadas} de {len(mutacoes)}")
    print("ERROS:", len(erros))
    for e in erros:
        print(" ", e)
    return 1 if erros else 0


if __name__ == "__main__":
    sys.exit(main())

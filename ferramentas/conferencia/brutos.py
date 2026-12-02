"""Recalcula o que o site mostra de cada senador a partir do que o Senado publicou e compara, sem usar o pipeline.

É independente do pipeline: não importa nada de `pipeline/`. Lê o que o Senado publicou (`data/raw/`) e o que o
site mostra (`web/dados/` e `web/public/fotos/`). As regras foram escritas de novo, a partir da D034 (fornecedor),
da D040 (contato) e da D045 (foto e mandato).

Verba e fornecedores, para cada senador e ano em que o site mostra a verba (a partir das despesas brutas):
  - o total do ano, o valor de cada mês e o valor de cada categoria; o mês de maior uso;
  - as 10 maiores empresas, na ordem: CNPJ, nome (a grafia mais frequente), quantidade e total;
  - quantas empresas há no ano e os grupos sem nome (pessoa física, outro, sem documento).
Cadastro, para cada um dos 81 senadores (a partir da lista de senadores e da lista legislativa):
  - nome, partido, UF e se é titular ou suplente, na lista e no perfil;
  - o mandato (anos e datas); o endereço da foto, os arquivos das cópias (existência, tamanho em pontos, nenhuma
    repetida) e que o site não guarda foto de quem não a mostra;
  - o contato do gabinete: endereço, telefones (um por linha, abreviações expandidas) e e-mail, aplicando a regra
    "só aparece o que a API e a página do portal confirmam".

Uso, a partir da raiz (não precisa de .env nem de rede):
  python3 ferramentas/conferencia/brutos.py              confere os dados
  python3 ferramentas/conferencia/brutos.py --mutacoes   e prova que o teste sabe falhar: estraga os dados de
                                                         propósito, de várias formas, e exige que cada uma seja acusada
  uv run --project pipeline python -I ferramentas/conferencia/brutos.py --fotos-oficiais [--mutacoes]
                                                         baixa as fotos oficiais (uma por vez, só em memória) e confere
                                                         que cada cópia do site é a foto do senador, e não a de outro
                                                         (precisa de rede e do Pillow, que o ambiente do pipeline traz)
Termina com a contagem de ERROS; zero é o esperado. Sai com falha se houver erro ou uma mutação passar sem ser acusada.
"""

import collections
import copy
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
DADOS = ROOT / "web/dados"
MAX_EMPRESAS = 10  # contrato dos dados: o perfil leva as 10 maiores empresas por ano
SEM_CATEGORIA = "Sem categoria"
FOTOS = ROOT / "web/public/fotos"
TAMANHO_FOTO = {"p": (240, 300), "g": (480, 600)}  # D047
CREDITO_FOTO = "Foto oficial publicada pelo Senado Federal"
URL_FOTO = "https://legis.senado.leg.br/senadores/fotos-oficiais/{codigo}"  # D045: o endereço final
FORMATO_CNPJ = re.compile(r"^\d{2}\.\d{3}\.\d{3}/\d{4}-\d{2}$")
CPF_NO_NOME = re.compile(r"(?<!\d)\d{3}\.?\d{3}\.?\d{3}-?\d{2}(?!\d)")


# --- regras escritas de novo, a partir da D034 -----------------------------------------------------------------
def cnpj_valido(digitos):
    if len(digitos) != 14 or not digitos.isdigit() or len(set(digitos)) == 1:
        return False

    def digito(base, pesos):
        resto = sum(int(base[i]) * pesos[i] for i in range(len(base))) % 11
        return "0" if resto < 2 else str(11 - resto)

    pesos = [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]
    primeiro = digito(digitos[:12], pesos)
    segundo = digito(digitos[:12] + primeiro, [6, *pesos])
    return digitos[12:] == primeiro + segundo


def tipo_do_fornecedor(documento):
    if documento is None:
        return "sem_documento"
    if "*" in documento:
        return "pessoa_fisica"
    digitos = re.sub(r"\D", "", documento)
    if len(digitos) == 11:
        return "pessoa_fisica"
    if FORMATO_CNPJ.match(documento) and cnpj_valido(digitos):
        return "empresa"
    return "outro"


def sem_cpf(nome):
    """O nome da empresa sem um CPF que o Senado às vezes publica junto (D008)."""
    if not CPF_NO_NOME.search(nome):
        return nome  # o nome vai como o Senado publica, inclusive com espaços repetidos
    return re.sub(r"\s+", " ", CPF_NO_NOME.sub("", nome)).strip(" -,;/")


def centavos(valor):
    return round(float(valor) * 100)


# --- o que o Senado publicou ------------------------------------------------------------------------------------
def ler_brutos(anos):
    """Soma, a partir das linhas brutas, tudo o que o site mostra, por (senador, ano)."""
    linhas = []
    for ano in anos:
        linhas += json.load(open(ROOT / f"data/raw/api/ceaps_{ano}.json"))
    nomes = collections.defaultdict(collections.Counter)
    por = collections.defaultdict(
        lambda: {
            "total": 0,
            "meses": collections.defaultdict(int),
            "categorias": collections.defaultdict(int),
            "empresas": collections.defaultdict(lambda: [0, 0]),
            "grupos": collections.defaultdict(lambda: [0, 0, None]),
        }
    )
    for r in linhas:
        valor = centavos(r["valorReembolsado"])
        d = por[(int(r["codSenador"]), int(r["ano"]))]
        d["total"] += valor
        d["meses"][int(r["mes"])] += valor
        categoria = (r["tipoDespesa"] or "").strip() or SEM_CATEGORIA
        d["categorias"][categoria] += valor
        tipo = tipo_do_fornecedor(r["cpfCnpj"])
        if tipo == "empresa":
            nomes[r["cpfCnpj"]][sem_cpf(r["fornecedor"] or "")] += 1
            e = d["empresas"][r["cpfCnpj"]]
            e[0] += valor
            e[1] += 1
        else:
            g = d["grupos"][tipo]
            g[0] += valor
            g[1] += 1
            g[2] = valor if g[2] is None else max(g[2], valor)
    # o mesmo CNPJ aparece com grafias diferentes: vale a mais frequente e, no empate, a primeira em ordem alfabética
    melhor = {
        cnpj: sorted(c.items(), key=lambda par: (-par[1], par[0]))[0][0]
        for cnpj, c in nomes.items()
    }
    return por, melhor


def ler_site():
    lista = json.load(open(DADOS / "senadores.json"))
    perfis = {
        it["slug"]: json.load(open(DADOS / "senadores" / f"{it['slug']}.json")) for it in lista
    }
    return {"lista": lista, "perfis": perfis}


def ler_fontes():
    """O que o Senado publicou sobre cada senador, por código: a API, o portal e a lista legislativa."""
    api = json.load(open(ROOT / "data/raw/senadores_atuais.json"))["data"]
    portal = json.load(open(ROOT / "data/raw/contato/portal.json"))
    lista = json.load(open(ROOT / "data/raw/perfil/legis_lista_atual.json"))
    legis = lista["ListaParlamentarEmExercicio"]["Parlamentares"]["Parlamentar"]
    return {
        "api": {int(r["codigoParlamentar"]): r for r in api},
        "portal": {int(c): v for c, v in portal.items()},
        "legis": {int(r["IdentificacaoParlamentar"]["CodigoParlamentar"]): r for r in legis},
    }


# --- a conferência --------------------------------------------------------------------------------------------
def conferir(perfis, brutos, melhor_nome):
    """Devolve (erros, contagem por tipo de campo). Não lê nem grava nada: serve também às mutações."""
    erros = []
    n = collections.Counter()

    def igual(tipo, onde, mostrado, esperado):
        n[tipo] += 1
        if mostrado != esperado:
            erros.append(
                f"{onde}: o site mostra {mostrado!r} e as despesas brutas dão {esperado!r}"
            )

    for slug, p in sorted(perfis.items()):
        cota = {a["ano"]: a for a in (p["cota"] or {"anos": []})["anos"]}
        forn = {a["ano"]: a for a in (p["fornecedores"] or {"anos": []})["anos"]}
        if set(forn) != set(cota):
            erros.append(
                f"{slug}: anos dos fornecedores {sorted(forn)} diferem dos da verba {sorted(cota)}"
            )
        for ano, a in cota.items():
            b = brutos.get((p["codigo"], ano))
            onde = f"{slug} {ano}"
            if b is None:
                erros.append(f"{onde}: o site mostra a verba e não há despesa bruta")
                continue
            igual("total do ano", onde, a["total_centavos"], b["total"])
            igual(
                "meses do ano",
                f"{onde} (lista de meses)",
                [m["mes"] for m in a["meses"]],
                sorted(b["meses"]),
            )
            for m in a["meses"]:
                igual(
                    "valor de cada mês",
                    f"{onde} mês {m['mes']}",
                    m["total_centavos"],
                    b["meses"].get(m["mes"]),
                )
            esperadas = {c: v for c, v in b["categorias"].items() if v != 0}
            mostradas = {
                c["nome_oficial"]: c["total_centavos"]
                for c in a["categorias"]
                if c["total_centavos"] != 0
            }
            igual(
                "categorias do ano",
                f"{onde} (categorias com valor)",
                sorted(mostradas),
                sorted(esperadas),
            )
            for c, v in mostradas.items():
                igual("valor de cada categoria", f"{onde} {c[:40]}", v, esperadas.get(c))
            maior = a["maior_mes"]
            igual(
                "mês de maior uso",
                f"{onde} (valor do maior mês)",
                maior["total_centavos"],
                max(b["meses"].values()),
            )
            igual(
                "mês de maior uso",
                f"{onde} (o mês indicado)",
                b["meses"].get(maior["mes"]),
                maior["total_centavos"],
            )

            f = forn.get(ano)
            if f is None:
                erros.append(f"{onde}: há verba e o site não traz o bloco de fornecedores")
                continue
            ordem = sorted(b["empresas"].items(), key=lambda par: (-par[1][0], par[0]))[
                :MAX_EMPRESAS
            ]
            igual(
                "empresas do ano",
                f"{onde} (quantas empresas)",
                f["total_empresas"],
                len(b["empresas"]),
            )
            igual(
                "empresas do ano",
                f"{onde} (empresas listadas)",
                [e["cnpj"] for e in f["empresas"]],
                [c for c, _ in ordem],
            )
            esperado = dict(ordem)
            for e in f["empresas"]:
                total, qtd = esperado.get(e["cnpj"], (None, None))
                igual("total de cada empresa", f"{onde} {e['cnpj']}", e["total_centavos"], total)
                igual("quantidade de cada empresa", f"{onde} {e['cnpj']}", e["qtd_despesas"], qtd)
                bruto = melhor_nome.get(e["cnpj"])
                # o nome tem de ser a grafia mais frequente; se tinha CPF junto, só o resto do nome conta
                igual("nome de cada empresa", f"{onde} {e['cnpj']}", e["nome"], bruto)
            grupos = sorted(b["grupos"].items())
            mostrados = [
                (g["tipo"], g["qtd_despesas"], g["total_centavos"], g["maior_centavos"])
                for g in f["agrupados"]
            ]
            igual(
                "grupos sem nome",
                f"{onde} (pessoa física, outro, sem documento)",
                mostrados,
                [(t, v[1], v[0], v[2]) for t, v in grupos],
            )
        n["verba oculta (não é erro)"] += len(
            {a for (c, a) in brutos if c == p["codigo"]} - set(cota)
        )
    return erros, n


# --- cadastro: identidade, mandato, foto e contato --------------------------------------------------------------
def juntar(texto):
    """Sem diferença de caixa nem de espaços repetidos (a regra do endereço, D040)."""
    return " ".join((texto or "").casefold().split())


def ou_nada(texto):
    """'-' e vazio querem dizer que o Senado não informou."""
    texto = (texto or "").strip()
    return None if texto in ("", "-") else texto


def digitos(texto):
    return re.sub(r"\D", "", texto)


def telefones_da_pagina(texto):
    """'(61) 3303-6187 / 6188' -> ['(61) 3303-6187', '(61) 3303-6188']. None se o formato for inesperado (D040)."""
    if not ou_nada(texto):
        return []
    partes = [x.strip() for x in texto.split("/")]
    inicio = re.fullmatch(r"(\(\d{2}\) \d{4}-)\d{4}", partes[0])
    if not inicio:
        return None
    numeros = [partes[0]]
    for parte in partes[1:]:
        if re.fullmatch(r"\d{4}", parte):
            numeros.append(
                inicio.group(1) + parte
            )  # só os 4 últimos dígitos: vale o começo do primeiro
        elif re.fullmatch(r"\(\d{2}\) \d{4}-\d{4}", parte):
            numeros.append(parte)
        else:
            return None
    return numeros


def contato_esperado(api, portal):
    """O que o site deve mostrar: só o que a API e a página do portal confirmam, com o valor da página."""
    endereco = ou_nada(portal.get("endereco"))
    if not endereco or juntar(ou_nada(api.get("endereco"))) != juntar(endereco):
        endereco = None
    pagina = telefones_da_pagina(portal.get("telefones"))
    da_api = {digitos(t) for t in (api.get("telefones") or "").split(";") if digitos(t)}
    telefones = pagina if pagina is not None and da_api <= {digitos(t) for t in pagina} else []
    da_pagina, email_api = ou_nada(portal.get("email")), ou_nada(api.get("email"))
    email = (
        da_pagina
        if da_pagina and email_api and da_pagina.casefold() == email_api.casefold()
        else None
    )
    return {"endereco": endereco, "telefones": telefones, "email": email}


def dimensoes_webp(caminho):
    """(largura, altura) de um WebP, lendo só o cabeçalho; None se não for um WebP."""
    inicio = open(caminho, "rb").read(40)
    if inicio[:4] != b"RIFF" or inicio[8:12] != b"WEBP":
        return None
    formato = inicio[12:16]
    if formato == b"VP8 " and inicio[23:26] == b"\x9d\x01\x2a":
        return (inicio[26] | inicio[27] << 8) & 0x3FFF, (inicio[28] | inicio[29] << 8) & 0x3FFF
    if formato == b"VP8L":
        bits = int.from_bytes(inicio[21:25], "little")
        return (bits & 0x3FFF) + 1, ((bits >> 14) & 0x3FFF) + 1
    if formato == b"VP8X":
        return int.from_bytes(inicio[24:27], "little") + 1, int.from_bytes(
            inicio[27:30], "little"
        ) + 1
    return None


def conferir_cadastro(site, fontes):
    """Devolve (erros, contagem). Lê só os arquivos de fotos do disco; o resto vem dos argumentos."""
    import hashlib

    erros, n = [], collections.Counter()
    perfis, lista = site["perfis"], site["lista"]
    api, portal, legis = fontes["api"], fontes["portal"], fontes["legis"]

    def igual(tipo, onde, mostrado, esperado):
        n[tipo] += 1
        if mostrado != esperado:
            erros.append(f"{onde}: o site mostra {mostrado!r} e o Senado publicou {esperado!r}")

    igual(
        "senadores no site",
        "conjunto de senadores",
        sorted(i["codigo"] for i in lista),
        sorted(set(api) & set(legis) & set(portal)),
    )
    da_lista = {i["codigo"]: i for i in lista}
    arquivos_de_quem_tem_foto, hashes = set(), collections.defaultdict(list)
    for slug, p in sorted(perfis.items()):
        c, onde = p["codigo"], slug
        if c not in api or c not in legis or c not in portal or c not in da_lista:
            erros.append(f"{onde}: o senador não está em todas as fontes e na lista do site")
            continue
        a, g, item = api[c], portal[c], da_lista[c]

        # identidade: o perfil, a lista do site e a API
        for campo, chave in (
            ("nome", "nomeParlamentar"),
            ("uf", "uf"),
            ("partido", "partido"),
            ("tipo", "titularSuplente"),
        ):
            igual(
                f"identidade: {campo}", onde, p[campo], a[chave].strip()
            )  # o Senado manda "RENZO BRAZ "
            igual(f"identidade: {campo} na lista", onde, item[campo], p[campo])

        # mandato: início da primeira legislatura e fim da última, nas datas e nos anos
        mandato = legis[c]["Mandato"]
        primeira = mandato["PrimeiraLegislaturaDoMandato"]
        ultima = mandato.get("SegundaLegislaturaDoMandato") or primeira
        inicio, fim = primeira["DataInicio"], ultima["DataFim"]
        anos_da_api = [int(x) for x in re.findall(r"\d{4}", a["mandato"])]
        quem = p["quem_e"]
        mostrado = quem["mandato"] if quem else None
        if mostrado:
            igual(
                "mandato: datas",
                onde,
                (mostrado["inicio_data"], mostrado["fim_data"]),
                (inicio, fim),
            )
            igual(
                "mandato: anos",
                onde,
                (mostrado["inicio"], mostrado["fim"]),
                (int(inicio[:4]), int(fim[:4])),
            )
            igual("mandato: as duas listas", onde, [int(inicio[:4]), int(fim[:4])], anos_da_api)
        else:
            n["mandato não exibido (não é erro)"] += 1

        # foto: o endereço, as cópias e o crédito
        publicada = legis[c]["IdentificacaoParlamentar"]["UrlFotoParlamentar"]
        igual(
            "foto: o endereço do Senado é o deste senador",
            onde,
            bool(re.search(rf"senador{c}\.jpg$", publicada)),
            True,
        )
        foto = quem["foto"] if quem else None
        if foto:
            igual("foto: endereço", onde, foto["url"], URL_FOTO.format(codigo=c))
            igual("foto: endereço na lista", onde, item.get("foto_url"), foto["url"])
            igual("foto: crédito", onde, foto["credito"], CREDITO_FOTO)
            arquivos_de_quem_tem_foto.add(c)
            for tam, medida in TAMANHO_FOTO.items():
                arquivo = FOTOS / f"{c}-{tam}.webp"
                existe = arquivo.exists()
                igual("foto: arquivo existe", f"{onde} {arquivo.name}", existe, True)
                if existe:
                    igual(
                        "foto: tamanho em pontos",
                        f"{onde} {arquivo.name}",
                        dimensoes_webp(arquivo),
                        medida,
                    )
                    hashes[(tam, hashlib.sha256(arquivo.read_bytes()).hexdigest())].append(c)
        else:
            igual("foto: sem foto na lista", onde, item.get("foto_url"), None)
            n["foto não exibida (não é erro)"] += 1

        # contato: a regra "só o que a API e a página confirmam"
        esperado = contato_esperado(a, g)
        site_contato = p["contato"] or {"endereco": None, "telefones": [], "email": None}
        for campo in ("endereco", "telefones", "email"):
            igual(f"contato: {campo}", onde, site_contato.get(campo), esperado[campo])
        if not any(esperado.values()):
            igual("contato: bloco ausente quando nada foi provado", onde, p["contato"], None)

    for (tam, _hash), codigos in hashes.items():
        igual(f"foto: nenhuma cópia {tam} repetida", f"senadores {codigos}", len(codigos), 1)
    soltos = {
        int(a.name.split("-")[0]) for a in FOTOS.glob("*.webp") if a.name.split("-")[0].isdigit()
    } - arquivos_de_quem_tem_foto
    igual("foto: arquivos sem senador que a mostre", f"códigos {sorted(soltos)}", len(soltos), 0)
    return erros, n


# --- o conteúdo das fotos ---------------------------------------------------------------------------------------
USER_AGENT = "senadados-pipeline/0.1 (conferencia)"
GRADE = (
    32,
    40,
)  # a foto reduzida a 32 por 40 pontos em tons de cinza: dá para saber de quem é, e não os detalhes
# Diferença média (0 a 255) entre a cópia e a oficial. Julgamento: em 01/12/2026 a pior cópia difere 0,8 e a oficial
# mais parecida de OUTRO senador difere 20,4.
LIMITE_COPIA_GRANDE = 4.0
LIMITE_COPIA_PEQUENA = 6.0  # diferença média entre a cópia pequena e a grande do mesmo senador


def impressao(dados):
    """A imagem recortada ao meio na proporção da GRADE e reduzida, em tons de cinza (0 a 255). Precisa do Pillow.

    As cópias do site são recortes centrais na proporção 4 por 5 (D047), e há fotos oficiais mais largas.
    """
    import io

    from PIL import Image

    amostragem = getattr(getattr(Image, "Resampling", Image), "LANCZOS")  # noqa: B009
    with Image.open(io.BytesIO(dados)) as imagem:
        largura, altura = imagem.size
        alvo = GRADE[0] / GRADE[1]
        if largura / altura > alvo:
            nova = round(altura * alvo)
            caixa = ((largura - nova) // 2, 0, (largura - nova) // 2 + nova, altura)
        else:
            nova = round(largura / alvo)
            caixa = (0, (altura - nova) // 2, largura, (altura - nova) // 2 + nova)
        return list(imagem.convert("L").crop(caixa).resize(GRADE, amostragem).getdata())


def diferenca(a, b):
    return sum(abs(x - y) for x, y in zip(a, b)) / len(a)  # noqa: B905


def baixar_oficiais(enderecos):
    """Baixa a foto de cada senador, uma por vez e com pausa, e devolve (impressões, evidências, erros).

    Nada vai para o disco: cada arquivo é lido na memória, reduzido e descartado. Só o hash e o tamanho ficam.
    Se os primeiros pedidos falharem, para e avisa, sem tentar de outro jeito.
    """
    import hashlib
    import time
    import urllib.request

    impressoes, evidencias, erros, seguidas = {}, {}, [], 0
    for codigo, url in sorted(enderecos.items()):
        try:
            pedido = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
            with urllib.request.urlopen(pedido, timeout=60) as r:
                corpo, tipo, final, status = (
                    r.read(),
                    r.headers.get_content_type(),
                    r.geturl(),
                    r.status,
                )
            seguidas = 0
        except (
            Exception
        ) as erro:  # a rede pode falhar de muitos jeitos; cada um vira um erro com o motivo
            erros.append(f"foto oficial {codigo}: não baixou ({type(erro).__name__}: {erro})")
            seguidas += 1
            if seguidas >= 3 and not impressoes:
                erros.append(
                    "três pedidos seguidos falharam logo de início: parei, sem tentar de outro jeito"
                )
                break
            continue
        problemas = []
        if status != 200:
            problemas.append(f"status {status}")
        if tipo != "image/jpeg":
            problemas.append(f"tipo {tipo}")
        if corpo[:3] != b"\xff\xd8\xff":
            problemas.append("não começa como um JPEG")
        if len(corpo) < 10_000:
            problemas.append(f"só {len(corpo)} bytes")
        if not final.startswith("https://legis.senado.leg.br/"):
            problemas.append(f"endereço final {final}")
        if problemas:
            erros.append(f"foto oficial {codigo}: " + ", ".join(problemas))
        else:
            impressoes[codigo] = impressao(corpo)
        evidencias[codigo] = {
            "bytes": len(corpo),
            "sha256": hashlib.sha256(corpo).hexdigest(),
            "url_final": final,
        }
        time.sleep(0.5)
    return impressoes, evidencias, erros


def impressoes_das_copias(codigos):
    return {
        c: {t: impressao((FOTOS / f"{c}-{t}.webp").read_bytes()) for t in TAMANHO_FOTO}
        for c in codigos
    }


def conferir_conteudo(copias, oficiais):
    """Cada cópia do site tem de ser a foto oficial do próprio senador, e não a de outro. Devolve (erros, n, folga)."""
    erros, n = [], collections.Counter()
    proprias, outras = [], []
    for c, copia in sorted(copias.items()):
        if c not in oficiais:
            erros.append(f"foto {c}: sem foto oficial para comparar")
            continue
        distancias = {k: diferenca(copia["g"], o) for k, o in oficiais.items()}
        propria = distancias[c]
        outra = min(v for k, v in distancias.items() if k != c)
        proprias.append(propria)
        outras.append(outra)
        n["foto: a cópia grande é a oficial do próprio senador"] += 1
        if propria > LIMITE_COPIA_GRANDE:
            erros.append(
                f"foto {c}: a cópia difere {propria:.1f} da oficial (limite {LIMITE_COPIA_GRANDE})"
            )
        if propria >= outra:
            erros.append(
                f"foto {c}: a cópia se parece mais com a de outro senador ({outra:.1f}) do que com a própria ({propria:.1f})"
            )
        n["foto: a cópia pequena é a mesma imagem da grande"] += 1
        entre_copias = diferenca(copia["p"], copia["g"])
        if entre_copias > LIMITE_COPIA_PEQUENA:
            erros.append(f"foto {c}: as duas cópias diferem {entre_copias:.1f}")
    folga = (max(proprias), min(outras)) if proprias else None
    return erros, n, folga


def mutacoes_do_conteudo():
    def troca(c):
        a, b = sorted(c["copias"])[:2]
        c["copias"][a]["g"], c["copias"][b]["g"] = c["copias"][b]["g"], c["copias"][a]["g"]

    def cinza(c):
        a = sorted(c["copias"])[0]
        c["copias"][a]["g"] = [128] * len(c["copias"][a]["g"])

    def de_outro(c):
        a, b = sorted(c["copias"])[:2]
        c["copias"][a]["g"] = list(c["oficiais"][b])

    def pequena_de_outro(c):
        a, b = sorted(c["copias"])[:2]
        c["copias"][a]["p"] = list(c["copias"][b]["p"])

    def espelhada(c):
        a = sorted(c["copias"])[0]
        g = c["copias"][a]["g"]
        largura, altura = GRADE
        c["copias"][a]["g"] = [
            g[y * largura + (largura - 1 - x)] for y in range(altura) for x in range(largura)
        ]

    return [
        ("as fotos de dois senadores trocadas", troca),
        ("uma foto trocada por um cinza liso", cinza),
        ("a foto de um senador no lugar da de outro", de_outro),
        ("a cópia pequena de um senador é a de outro", pequena_de_outro),
        ("uma foto espelhada", espelhada),
    ]


# --- o teste sabe falhar ---------------------------------------------------------------------------------------
def primeiro(perfis, achar):
    """O primeiro (slug, bloco do ano) que satisfaz `achar`."""
    for slug, p in sorted(perfis.items()):
        for a in (p["fornecedores"] or {"anos": []})["anos"]:
            if achar(p, a):
                return slug, p, a
    raise SystemExit("não achei dados para montar uma das mutações")


def mutacoes(perfis):
    """(nome, função que estraga uma cópia dos perfis). Cada uma precisa ser acusada por `conferir`."""

    def cota_do(p, a):
        return next(c for c in p["cota"]["anos"] if c["ano"] == a["ano"])

    def com_duas_empresas(p, a):
        return len(a["empresas"]) >= 2

    def com_grupo(p, a):
        return bool(a["agrupados"])

    def com_dois_meses(p, a):
        return len(cota_do(p, a)["meses"]) >= 2

    def com_duas_categorias(p, a):
        return len([c for c in cota_do(p, a)["categorias"] if c["total_centavos"]]) >= 2

    def estraga(achar, mudar):
        def aplicar(copia):
            slug, p, a = primeiro(copia, achar)
            mudar(p, a, cota_do(p, a))

        return aplicar

    def troca_nomes(copia):
        a, b = sorted(copia)[:2]
        copia[a]["fornecedores"], copia[b]["fornecedores"] = (
            copia[b]["fornecedores"],
            copia[a]["fornecedores"],
        )

    def troca_ordem(p, a, c):
        a["empresas"][0], a["empresas"][1] = a["empresas"][1], a["empresas"][0]

    def move_um_centavo(p, a, c):
        c["meses"][0]["total_centavos"] += 1
        c["meses"][1]["total_centavos"] -= 1

    return [
        (
            "um centavo a mais no total do ano",
            estraga(
                com_duas_empresas, lambda p, a, c: c.update(total_centavos=c["total_centavos"] + 1)
            ),
        ),
        (
            "um centavo a mais em um mês",
            estraga(
                com_dois_meses,
                lambda p, a, c: c["meses"][0].update(
                    total_centavos=c["meses"][0]["total_centavos"] + 1
                ),
            ),
        ),
        (
            "um centavo movido de um mês para outro (o total não muda)",
            estraga(com_dois_meses, move_um_centavo),
        ),
        (
            "um centavo a mais em uma categoria",
            estraga(
                com_duas_categorias,
                lambda p, a, c: next(x for x in c["categorias"] if x["total_centavos"]).update(
                    total_centavos=next(x for x in c["categorias"] if x["total_centavos"])[
                        "total_centavos"
                    ]
                    + 1
                ),
            ),
        ),
        (
            "o mês de maior uso aponta outro valor",
            estraga(
                com_dois_meses,
                lambda p, a, c: c["maior_mes"].update(
                    total_centavos=c["maior_mes"]["total_centavos"] - 1
                ),
            ),
        ),
        (
            "o nome de uma empresa trocado",
            estraga(
                com_duas_empresas,
                lambda p, a, c: a["empresas"][0].update(nome=a["empresas"][1]["nome"]),
            ),
        ),
        (
            "um acento perdido no nome de uma empresa",
            estraga(
                com_duas_empresas,
                lambda p, a, c: a["empresas"][0].update(
                    nome=a["empresas"][0]["nome"].replace("a", "á", 1).replace("e", "é", 1)
                    if re.search("[ae]", a["empresas"][0]["nome"])
                    else a["empresas"][0]["nome"] + "á"
                ),
            ),
        ),
        ("duas empresas fora de ordem", estraga(com_duas_empresas, troca_ordem)),
        (
            "um centavo a menos no total de uma empresa",
            estraga(
                com_duas_empresas,
                lambda p, a, c: a["empresas"][0].update(
                    total_centavos=a["empresas"][0]["total_centavos"] - 1
                ),
            ),
        ),
        (
            "uma despesa a mais na quantidade de uma empresa",
            estraga(
                com_duas_empresas,
                lambda p, a, c: a["empresas"][0].update(
                    qtd_despesas=a["empresas"][0]["qtd_despesas"] + 1
                ),
            ),
        ),
        (
            "um CNPJ trocado por outro",
            estraga(
                com_duas_empresas,
                lambda p, a, c: a["empresas"][0].update(cnpj=a["empresas"][1]["cnpj"]),
            ),
        ),
        (
            "uma empresa retirada da lista",
            estraga(com_duas_empresas, lambda p, a, c: a["empresas"].pop(0)),
        ),
        (
            "o número de empresas do ano errado",
            estraga(
                com_duas_empresas, lambda p, a, c: a.update(total_empresas=a["total_empresas"] + 1)
            ),
        ),
        (
            "o maior pagamento de um grupo errado",
            estraga(
                com_grupo,
                lambda p, a, c: a["agrupados"][0].update(
                    maior_centavos=a["agrupados"][0]["maior_centavos"] + 1
                ),
            ),
        ),
        (
            "a quantidade de um grupo errada",
            estraga(
                com_grupo,
                lambda p, a, c: a["agrupados"][0].update(
                    qtd_despesas=a["agrupados"][0]["qtd_despesas"] + 1
                ),
            ),
        ),
        ("um grupo retirado", estraga(com_grupo, lambda p, a, c: a["agrupados"].pop(0))),
        ("os fornecedores de dois senadores trocados", troca_nomes),
    ]


def mutacoes_do_cadastro():
    """(nome, função que estraga uma cópia do site). Cada uma precisa ser acusada por `conferir_cadastro`."""

    def perfil_com(achar):
        def pega(site):
            for _slug, p in sorted(site["perfis"].items()):
                if achar(p):
                    return p
            raise SystemExit("não achei dados para montar uma das mutações")

        return pega

    com_telefone = perfil_com(lambda p: p["contato"] and p["contato"]["telefones"])
    com_dois_telefones = perfil_com(lambda p: p["contato"] and len(p["contato"]["telefones"]) >= 2)
    com_email = perfil_com(lambda p: p["contato"] and p["contato"]["email"])
    com_endereco = perfil_com(lambda p: p["contato"] and p["contato"]["endereco"])
    com_mandato = perfil_com(lambda p: p["quem_e"] and p["quem_e"]["mandato"])
    com_foto = perfil_com(lambda p: p["quem_e"] and p["quem_e"]["foto"])

    def troca_dois_emails(site):
        a, b = [
            p for _, p in sorted(site["perfis"].items()) if p["contato"] and p["contato"]["email"]
        ][:2]
        a["contato"]["email"], b["contato"]["email"] = b["contato"]["email"], a["contato"]["email"]

    def um_digito(site):
        t = com_telefone(site)["contato"]["telefones"]
        t[0] = t[0][:-1] + str((int(t[0][-1]) + 1) % 10)

    def foto_de_outro(site):
        a, b = [
            p for _, p in sorted(site["perfis"].items()) if p["quem_e"] and p["quem_e"]["foto"]
        ][:2]
        a["quem_e"]["foto"]["url"] = b["quem_e"]["foto"]["url"]

    def senador_a_menos(site):
        site["lista"].pop()

    def foto_na_lista_de_outro(site):
        site["lista"][0]["foto_url"] = site["lista"][1].get("foto_url")

    return [
        ("um dígito de um telefone trocado", um_digito),
        ("um telefone retirado", lambda s: com_dois_telefones(s)["contato"]["telefones"].pop()),
        (
            "um telefone a mais",
            lambda s: com_telefone(s)["contato"]["telefones"].append("(61) 3303-0000"),
        ),
        (
            "o e-mail em outra caixa",
            lambda s: com_email(s)["contato"].update(
                email=com_email(s)["contato"]["email"].upper()
            ),
        ),
        ("os e-mails de dois senadores trocados", troca_dois_emails),
        (
            "o endereço do gabinete com um ponto a mais",
            lambda s: com_endereco(s)["contato"].update(
                endereco=com_endereco(s)["contato"]["endereco"] + "."
            ),
        ),
        (
            "o contato inteiro retirado de quem o tem",
            lambda s: com_telefone(s).update(contato=None),
        ),
        (
            "o ano de início do mandato mudado",
            lambda s: com_mandato(s)["quem_e"]["mandato"].update(
                inicio=com_mandato(s)["quem_e"]["mandato"]["inicio"] + 1
            ),
        ),
        (
            "a data de fim do mandato mudada",
            lambda s: com_mandato(s)["quem_e"]["mandato"].update(fim_data="2030-01-31"),
        ),
        ("a foto de um senador apontando para outro", foto_de_outro),
        (
            "o crédito da foto mudado",
            lambda s: com_foto(s)["quem_e"]["foto"].update(credito="Foto de arquivo"),
        ),
        ("a foto da lista de um senador trocada pela de outro", foto_na_lista_de_outro),
        ("o partido trocado", lambda s: s["perfis"][sorted(s["perfis"])[0]].update(partido="XYZ")),
        ("a UF trocada", lambda s: s["perfis"][sorted(s["perfis"])[0]].update(uf="ZZ")),
        (
            "titular no lugar de suplente",
            lambda s: s["perfis"][sorted(s["perfis"])[0]].update(tipo="Suplente?"),
        ),
        (
            "o nome da lista diferente do perfil",
            lambda s: s["lista"][0].update(nome=s["lista"][0]["nome"] + " X"),
        ),
        ("um senador a menos na lista do site", senador_a_menos),
    ]


def provar_que_sabe_falhar(site, brutos, melhor, fontes, conteudo=None):
    """Estraga uma cópia dos dados de cada jeito e exige que a conferência correspondente acuse."""
    if conferir(site["perfis"], brutos, melhor)[0] or conferir_cadastro(site, fontes)[0]:
        raise SystemExit("as mutações só fazem sentido com zero erros nos dados de verdade")
    casos = [
        (nome, lambda c, f=f: f(c["perfis"]), lambda c: conferir(c["perfis"], brutos, melhor)[0])
        for nome, f in mutacoes(site["perfis"])
    ] + [(nome, f, lambda c: conferir_cadastro(c, fontes)[0]) for nome, f in mutacoes_do_cadastro()]
    nao_acusadas = []
    for nome, estraga, confere in casos:
        copia = copy.deepcopy(site)
        estraga(copia)
        achados = confere(copia)
        print(
            f"  {'acusada ' if achados else 'PASSOU  '} {nome}"
            + (f"  ({len(achados)} erro(s))" if achados else "")
        )
        if not achados:
            nao_acusadas.append(nome)
    for nome, estraga in mutacoes_do_conteudo() if conteudo else []:
        copia = copy.deepcopy(conteudo)
        estraga(copia)
        achados = conferir_conteudo(copia["copias"], copia["oficiais"])[0]
        casos.append(nome)
        print(
            f"  {'acusada ' if achados else 'PASSOU  '} {nome}"
            + (f"  ({len(achados)} erro(s))" if achados else "")
        )
        if not achados:
            nao_acusadas.append(nome)
    return nao_acusadas, len(casos)


def main():
    meta = json.load(open(DADOS / "metadados.json"))
    ini, fim = (int(x) for x in meta["anos"].split("-"))
    brutos, melhor = ler_brutos(range(ini, fim + 1))
    site, fontes = ler_site(), ler_fontes()
    erros, n = conferir(site["perfis"], brutos, melhor)
    erros_cadastro, n_cadastro = conferir_cadastro(site, fontes)
    erros, n = erros + erros_cadastro, n + n_cadastro
    conteudo, folga = None, None
    if "--fotos-oficiais" in sys.argv:
        enderecos = {
            p["codigo"]: p["quem_e"]["foto"]["url"]
            for p in site["perfis"].values()
            if p["quem_e"] and p["quem_e"]["foto"]
        }
        print(f"baixando {len(enderecos)} fotos oficiais, uma por vez, só em memória...")
        oficiais, evidencias, erros_download = baixar_oficiais(enderecos)
        copias = impressoes_das_copias(sorted(enderecos))
        erros_foto, n_foto, folga = conferir_conteudo(copias, oficiais)
        erros, n = erros + erros_download + erros_foto, n + n_foto
        conteudo = {"copias": copias, "oficiais": oficiais}
        saida = ROOT / "ferramentas/saida"
        saida.mkdir(exist_ok=True)
        (saida / "fotos_oficiais.json").write_text(
            json.dumps(
                {
                    "baixadas_em": meta["data_referencia"],
                    "fotos": {str(c): v for c, v in sorted(evidencias.items())},
                },
                indent=1,
            )
        )
    print(
        f"dados de {meta['data_referencia']} | anos {ini}-{fim} | senadores no site: {len(site['perfis'])}"
    )
    for tipo, qtd in sorted(n.items()):
        print(f"  {qtd:6d} {tipo}")
    print(f"campos conferidos: {sum(v for k, v in n.items() if 'não é erro' not in k)}")
    if folga:
        print(
            f"fotos: a pior cópia difere {folga[0]:.1f} da oficial e a oficial mais parecida de OUTRO senador "
            f"difere {folga[1]:.1f} (limite da cópia: {LIMITE_COPIA_GRANDE})"
        )
    falhas = []
    if "--mutacoes" in sys.argv:
        print("o teste sabe falhar? (cada mutação precisa ser acusada)")
        falhas, total = provar_que_sabe_falhar(site, brutos, melhor, fontes, conteudo)
        print(f"mutações acusadas: {total - len(falhas)} de {total}")
    print("ERROS:", len(erros) + len(falhas))
    for e in erros[:30]:
        print(" ", e)
    for f in falhas:
        print("  mutação não acusada:", f)
    return 1 if erros or falhas else 0


if __name__ == "__main__":
    sys.exit(main())

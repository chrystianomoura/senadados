import json
from datetime import UTC, datetime

import httpx
import pytest

from senadados_pipeline import coleta

SENADORES = {
    "statusCode": 200,
    "msg": "ok",
    "data": [
        {"codigoParlamentar": 1, "nomeParlamentar": "FULANA"},
        {"codigoParlamentar": 2, "nomeParlamentar": "BELTRANO"},
    ],
}

# 1 e 2 estão em exercício; 99 saiu do mandato e não pode ser guardado (D026).
DESPESAS = [
    {"id": 10, "codSenador": 1, "valorReembolsado": 10.0},
    {"id": 11, "codSenador": 99, "valorReembolsado": 20.0},
    {"id": 12, "codSenador": 2, "valorReembolsado": 30.0},
]


def legis(*codes: int) -> dict:
    """A lista de senadores em exercício da API legislativa, só com o que a coleta lê."""
    return {
        "ListaParlamentarEmExercicio": {
            "Parlamentares": {
                "Parlamentar": [
                    {"IdentificacaoParlamentar": {"CodigoParlamentar": str(code)}} for code in codes
                ]
            }
        }
    }


LEGIS_PATH = "/dadosabertos/senador/lista/atual"


def make_client(routes: dict, calls: list | None = None) -> httpx.Client:
    def handler(request: httpx.Request) -> httpx.Response:
        if calls is not None:
            calls.append(request.url.path)
        body = routes.get(request.url.path)
        if body is None:
            return httpx.Response(404)
        return httpx.Response(200, json=body)

    return httpx.Client(
        base_url="https://example.test/api/v1", transport=httpx.MockTransport(handler)
    )


ROUTES = {
    "/api/v1/senadores": SENADORES,
    LEGIS_PATH: legis(1, 2),
    "/api/v1/senadores/despesas_ceaps/2024": DESPESAS,
}


def test_grava_so_despesas_de_quem_esta_em_exercicio(tmp_path):
    client = make_client(ROUTES)
    coleta.collect(client, tmp_path, [2024], log=lambda _: None)

    saved = json.loads((tmp_path / "api" / "ceaps_2024.json").read_text(encoding="utf-8"))
    assert [row["id"] for row in saved] == [10, 12]


def test_grava_a_lista_como_o_senado_publica(tmp_path):
    client = make_client(ROUTES)
    coleta.collect(client, tmp_path, [2024], log=lambda _: None)

    saved = json.loads((tmp_path / "senadores_atuais.json").read_text(encoding="utf-8"))
    assert saved == SENADORES


def test_registra_quando_cada_arquivo_foi_baixado(tmp_path):
    moment = datetime(2026, 11, 18, 12, 30, tzinfo=UTC)
    coleta.collect(make_client(ROUTES), tmp_path, [2024], log=lambda _: None, clock=lambda: moment)

    manifest = coleta.read_manifest(tmp_path)
    assert manifest == {
        "senadores": "2026-11-18T12:30:00+00:00",
        "despesas": {"2024": "2026-11-18T12:30:00+00:00"},
    }


def test_manifesto_nao_muda_para_arquivo_pulado(tmp_path):
    first = datetime(2026, 11, 18, 12, 0, tzinfo=UTC)
    later = datetime(2026, 11, 19, 12, 0, tzinfo=UTC)
    coleta.collect(make_client(ROUTES), tmp_path, [2024], log=lambda _: None, clock=lambda: first)
    coleta.collect(make_client(ROUTES), tmp_path, [2024], log=lambda _: None, clock=lambda: later)

    assert coleta.read_manifest(tmp_path)["despesas"] == {"2024": "2026-11-18T12:00:00+00:00"}


def test_manifesto_vazio_quando_nao_houve_coleta(tmp_path):
    assert coleta.read_manifest(tmp_path) == {"senadores": None, "despesas": {}}


def test_nao_sobrescreve_arquivo_existente(tmp_path):
    existing = tmp_path / "api" / "ceaps_2024.json"
    existing.parent.mkdir(parents=True)
    existing.write_text("[]", encoding="utf-8")

    result = coleta.collect(make_client(ROUTES), tmp_path, [2024], log=lambda _: None)

    assert existing.read_text(encoding="utf-8") == "[]"
    assert existing in result["skipped"]


def test_sobrescreve_quando_pedido(tmp_path):
    existing = tmp_path / "api" / "ceaps_2024.json"
    existing.parent.mkdir(parents=True)
    existing.write_text("[]", encoding="utf-8")

    coleta.collect(make_client(ROUTES), tmp_path, [2024], overwrite=True, log=lambda _: None)

    assert len(json.loads(existing.read_text(encoding="utf-8"))) == 2


def test_falha_se_a_lista_vier_em_formato_inesperado(tmp_path):
    client = make_client({"/api/v1/senadores": [{"codigoParlamentar": 1}]})
    with pytest.raises(coleta.ColetaError):
        coleta.collect(client, tmp_path, [2024], log=lambda _: None)


def test_falha_se_a_lista_vier_vazia(tmp_path):
    client = make_client({"/api/v1/senadores": {"data": []}})
    with pytest.raises(coleta.ColetaError):
        coleta.collect(client, tmp_path, [2024], log=lambda _: None)


def test_falha_se_as_despesas_vierem_em_formato_inesperado(tmp_path):
    routes = {**ROUTES, "/api/v1/senadores/despesas_ceaps/2024": {"data": DESPESAS}}
    with pytest.raises(coleta.ColetaError):
        coleta.collect(make_client(routes), tmp_path, [2024], log=lambda _: None)


def test_falha_se_a_despesa_nao_tiver_codigo_do_senador(tmp_path):
    routes = {**ROUTES, "/api/v1/senadores/despesas_ceaps/2024": [{"id": 1}]}
    with pytest.raises(coleta.ColetaError):
        coleta.collect(make_client(routes), tmp_path, [2024], log=lambda _: None)


def test_nao_deixa_arquivo_pela_metade_se_a_coleta_falhar(tmp_path):
    routes = {**ROUTES, "/api/v1/senadores/despesas_ceaps/2024": {"erro": True}}
    with pytest.raises(coleta.ColetaError):
        coleta.collect(make_client(routes), tmp_path, [2024], log=lambda _: None)

    assert not (tmp_path / "api" / "ceaps_2024.json").exists()
    assert not list(tmp_path.rglob("*.tmp"))


def test_tenta_de_novo_quando_a_rede_falha(monkeypatch):
    monkeypatch.setattr(coleta.time, "sleep", lambda _: None)
    attempts = []

    def handler(_request: httpx.Request) -> httpx.Response:
        attempts.append(1)
        if len(attempts) < 3:
            return httpx.Response(503)
        return httpx.Response(200, json=[1])

    client = httpx.Client(base_url="https://example.test", transport=httpx.MockTransport(handler))
    assert coleta.get_json(client, "/x") == [1]
    assert len(attempts) == 3


def test_espera_cada_vez_mais_entre_as_tentativas(monkeypatch):
    esperas: list[float] = []
    monkeypatch.setattr(coleta.time, "sleep", esperas.append)
    client = httpx.Client(
        base_url="https://example.test",
        transport=httpx.MockTransport(lambda _request: httpx.Response(503)),
    )
    with pytest.raises(coleta.ColetaError):
        coleta.get_json(client, "/x")

    # 5 tentativas, 4 esperas: 3, 6, 9 e 12 segundos (30 no total).
    assert esperas == [3.0, 6.0, 9.0, 12.0]


def test_aguenta_uma_instabilidade_de_quatro_falhas_seguidas(monkeypatch):
    monkeypatch.setattr(coleta.time, "sleep", lambda _: None)
    chamadas = []

    def handler(_request: httpx.Request) -> httpx.Response:
        chamadas.append(1)
        return httpx.Response(503) if len(chamadas) < 5 else httpx.Response(200, json=[1])

    client = httpx.Client(base_url="https://example.test", transport=httpx.MockTransport(handler))
    assert coleta.get_json(client, "/x") == [1]
    assert len(chamadas) == 5


def test_nao_passa_de_cinco_tentativas(monkeypatch):
    monkeypatch.setattr(coleta.time, "sleep", lambda _: None)
    chamadas = []

    def handler(_request: httpx.Request) -> httpx.Response:
        chamadas.append(1)
        return httpx.Response(503)

    client = httpx.Client(base_url="https://example.test", transport=httpx.MockTransport(handler))
    with pytest.raises(coleta.ColetaError):
        coleta.get_json(client, "/x")
    assert len(chamadas) == 5


@pytest.mark.parametrize("status", [429, 500, 502, 503, 504])
def test_repete_os_erros_que_passam_sozinhos(monkeypatch, status):
    monkeypatch.setattr(coleta.time, "sleep", lambda _: None)
    chamadas = []

    def handler(_request: httpx.Request) -> httpx.Response:
        chamadas.append(1)
        return httpx.Response(status) if len(chamadas) == 1 else httpx.Response(200, json=[1])

    client = httpx.Client(base_url="https://example.test", transport=httpx.MockTransport(handler))
    assert coleta.get_json(client, "/x") == [1]


def test_repete_erro_de_rede(monkeypatch):
    monkeypatch.setattr(coleta.time, "sleep", lambda _: None)
    chamadas = []

    def handler(request: httpx.Request) -> httpx.Response:
        chamadas.append(1)
        if len(chamadas) < 3:
            raise httpx.ConnectError("sem rede", request=request)
        return httpx.Response(200, json=[1])

    client = httpx.Client(base_url="https://example.test", transport=httpx.MockTransport(handler))
    assert coleta.get_json(client, "/x") == [1]
    assert len(chamadas) == 3


def test_get_text_tambem_usa_a_retentativa_nova(monkeypatch):
    monkeypatch.setattr(coleta.time, "sleep", lambda _: None)
    chamadas = []

    def handler(_request: httpx.Request) -> httpx.Response:
        chamadas.append(1)
        return httpx.Response(502) if len(chamadas) < 5 else httpx.Response(200, text="ok")

    client = httpx.Client(base_url="https://example.test", transport=httpx.MockTransport(handler))
    assert coleta.get_text(client, "/x") == "ok"


def test_desiste_depois_de_varias_falhas(monkeypatch):
    monkeypatch.setattr(coleta.time, "sleep", lambda _: None)
    client = httpx.Client(
        base_url="https://example.test",
        transport=httpx.MockTransport(lambda _request: httpx.Response(503)),
    )
    with pytest.raises(coleta.ColetaError):
        coleta.get_json(client, "/x")


@pytest.mark.parametrize(
    ("text", "expected"),
    [
        ("2026", [2026]),
        ("2023-2025", [2023, 2024, 2025]),
        ("2010-2011,2008", [2008, 2010, 2011]),
    ],
)
def test_parse_years(text, expected):
    assert coleta.parse_years(text) == expected


@pytest.mark.parametrize("text", ["2007", "2099-2100", "2026-2024", "abc"])
def test_parse_years_recusa_valores_invalidos(text):
    with pytest.raises(ValueError):
        coleta.parse_years(text)


def test_nao_tenta_de_novo_quando_o_erro_nao_passa_sozinho(monkeypatch):
    monkeypatch.setattr(coleta.time, "sleep", lambda _: None)
    attempts = []

    def handler(_request: httpx.Request) -> httpx.Response:
        attempts.append(1)
        return httpx.Response(404)

    client = httpx.Client(base_url="https://example.test", transport=httpx.MockTransport(handler))
    with pytest.raises(coleta.ColetaError):
        coleta.get_json(client, "/x")
    assert len(attempts) == 1


def test_falha_se_um_senador_da_lista_nao_tiver_codigo(tmp_path):
    routes = {"/api/v1/senadores": {"data": [{"nomeParlamentar": "SEM CODIGO"}]}}
    with pytest.raises(coleta.ColetaError):
        coleta.collect(make_client(routes), tmp_path, [2024], log=lambda _: None)


def test_linha_de_comando_recusa_ano_invalido(capsys):
    assert coleta.main(["--anos", "2007"]) == 1
    assert "erro:" in capsys.readouterr().err


# --- escopo do dia: as duas listas oficiais têm de concordar (D063) ---------
def lista_adm(*codes: int) -> dict:
    return {"data": [{"codigoParlamentar": code, "nomeParlamentar": f"S{code}"} for code in codes]}


# Listas de tamanho real: com poucos senadores, uma divergência já passa de 5%.
COMUNS = list(range(100, 160))


def test_escopo_e_quem_esta_nas_duas_listas(tmp_path):
    # O caso de 09/12/2026: o suplente (3) saiu da lista legislativa, e o titular (4) ainda não
    # entrou na administrativa.
    routes = {
        **ROUTES,
        "/api/v1/senadores": lista_adm(*COMUNS, 3),
        LEGIS_PATH: legis(*COMUNS, 4),
        "/api/v1/senadores/despesas_ceaps/2024": [
            {"id": 1, "codSenador": 100},
            {"id": 2, "codSenador": 3},
            {"id": 3, "codSenador": 4},
        ],
    }
    coleta.collect(make_client(routes), tmp_path, [2024], log=lambda _: None)

    escopo = json.loads((tmp_path / "escopo.json").read_text(encoding="utf-8"))
    assert escopo == {"escopo": COMUNS, "so_administrativa": [3], "so_legislativa": [4]}
    saved = json.loads((tmp_path / "api" / "ceaps_2024.json").read_text(encoding="utf-8"))
    assert [row["id"] for row in saved] == [1]


def test_a_lista_administrativa_continua_como_o_senado_publica(tmp_path):
    routes = {
        **ROUTES,
        "/api/v1/senadores": lista_adm(*COMUNS, 3),
        LEGIS_PATH: legis(*COMUNS),
        "/api/v1/senadores/despesas_ceaps/2024": [],
    }
    coleta.collect(make_client(routes), tmp_path, [2024], log=lambda _: None)

    saved = json.loads((tmp_path / "senadores_atuais.json").read_text(encoding="utf-8"))
    assert saved == lista_adm(*COMUNS, 3)


def test_avisa_quem_ficou_fora_do_escopo(tmp_path):
    routes = {
        **ROUTES,
        "/api/v1/senadores": lista_adm(*COMUNS, 3),
        LEGIS_PATH: legis(*COMUNS),
        "/api/v1/senadores/despesas_ceaps/2024": [],
    }
    avisos: list[str] = []
    coleta.collect(make_client(routes), tmp_path, [2024], log=avisos.append)

    assert any("só na lista administrativa" in aviso and "[3]" in aviso for aviso in avisos)


def test_pede_a_lista_legislativa_em_json(tmp_path):
    vistos: list[str] = []

    def handler(request: httpx.Request) -> httpx.Response:
        if request.url.path == LEGIS_PATH:
            vistos.append(request.headers.get("accept", ""))
        body = ROUTES.get(request.url.path)
        return httpx.Response(404) if body is None else httpx.Response(200, json=body)

    client = httpx.Client(
        base_url="https://example.test/api/v1", transport=httpx.MockTransport(handler)
    )
    coleta.collect(client, tmp_path, [2024], log=lambda _: None)

    assert vistos == ["application/json"]


def test_reconcile_aceita_ate_5_por_cento_de_divergencia():
    adm = set(range(100))
    assert coleta.reconcile(adm, set(range(95)))["so_administrativa"] == [95, 96, 97, 98, 99]
    with pytest.raises(coleta.ColetaError, match="divergem demais"):
        coleta.reconcile(adm, set(range(94)))


def test_reconcile_conta_a_divergencia_dos_dois_lados():
    adm = set(range(100))
    legis_ = set(range(3)) | set(range(5, 100)) | {200, 201, 202, 203}
    # 2 só na administrativa (3, 4) e 4 só na legislativa: 6 de 106 passa de 5%.
    with pytest.raises(coleta.ColetaError, match="divergem demais"):
        coleta.reconcile(adm, legis_)


def test_reconcile_recusa_listas_sem_nada_em_comum():
    with pytest.raises(coleta.ColetaError, match="nenhum código em comum"):
        coleta.reconcile({1, 2}, {3, 4})


def test_para_se_a_lista_legislativa_vier_quebrada(tmp_path):
    for corpo in ({"erro": True}, legis(), {"ListaParlamentarEmExercicio": []}):
        routes = {**ROUTES, LEGIS_PATH: corpo}
        with pytest.raises(coleta.ColetaError):
            coleta.collect(make_client(routes), tmp_path, [2024], log=lambda _: None)
    assert not (tmp_path / "escopo.json").exists()


def test_para_se_a_lista_legislativa_estiver_fora_do_ar(tmp_path):
    routes = {k: v for k, v in ROUTES.items() if k != LEGIS_PATH}
    with pytest.raises(coleta.ColetaError):
        coleta.collect(make_client(routes), tmp_path, [2024], log=lambda _: None)


def test_read_escopo_le_o_que_a_coleta_gravou(tmp_path):
    coleta.collect(make_client(ROUTES), tmp_path, [2024], log=lambda _: None)
    assert coleta.read_escopo(tmp_path) == {1, 2}


@pytest.mark.parametrize("conteudo", [None, "{}", "[]", '{"escopo": []}', '{"escopo": ["a"]}'])
def test_read_escopo_falha_fechada(tmp_path, conteudo):
    if conteudo is not None:
        (tmp_path / "escopo.json").write_text(conteudo, encoding="utf-8")
    with pytest.raises(coleta.ColetaError):
        coleta.read_escopo(tmp_path)

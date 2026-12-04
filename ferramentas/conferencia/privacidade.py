"""Procura o que não pode ser publicado: nos arquivos do site, no repositório e no histórico do git.

Em web/out/ (todos os arquivos de texto, não só as páginas): CPF (D008), caminho deste computador, endereço de
banco, chave, e-mail que não seja do Senado, e os limites do Cloudflare Pages (20.000 arquivos, 25 MiB cada,
lidos na documentação oficial em 30/11/2026 e relidos em 03/12/2026). Nos arquivos versionados e em todo o histórico: senha dentro de
endereço de banco, chaves e arquivos .env ou de dados baixados. Nenhum valor achado é mostrado, só o lugar.

Uso, depois de `npm run build` em web/:  python3 ferramentas/conferencia/privacidade.py
Termina com a contagem de ERROS; zero é o esperado.
"""

import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "web" / "out"
sys.path.insert(0, str(ROOT / "pipeline" / "src"))

from senadados_pipeline.cpf import has_cpf  # noqa: E402

TEXTO = {".html", ".js", ".css", ".json", ".txt", ".svg", ".xml", ".map", ".webmanifest", ""}
SEGREDO = {
    "endereço de banco com senha": re.compile(
        r"postgres(?:ql)?://[^\s:@/\"'<>{}$]+:[^\s@/\"'<>{}$]{6,}@(?!localhost|127\.0\.0\.1)"
    ),
    "senha da Neon": re.compile(r"\bnpg_[A-Za-z0-9]{8,}"),
    "chave privada": re.compile(r"BEGIN [A-Z ]*PRIVATE KEY"),
    "token": re.compile(
        r"\b(?:gh[pousr]_[A-Za-z0-9]{20,}|github_pat_\w{20,}|AKIA[0-9A-Z]{16}|sk-[A-Za-z0-9_-]{32,})"
    ),
}
SO_NO_SITE = {
    "caminho deste computador": re.compile(r"/Users/\w+|/home/\w+/"),
    "endereço do banco": re.compile(r"neon\.tech|DATABASE_URL"),
}
EMAIL = re.compile(r"[\w.+-]+@[\w-]+(?:\.[\w-]+)+")

erros: list[str] = []

# 1) o que vai ao ar
arquivos = [p for p in OUT.rglob("*") if p.is_file()]
if not arquivos:
    erros.append("web/out/ não existe: rode `npm run build` em web/")
for p in arquivos:
    rel = p.relative_to(OUT)
    if p.stat().st_size > 25 * 1024 * 1024:
        erros.append(f"site: {rel} passa de 25 MiB")
    if p.suffix not in TEXTO:
        continue
    t = p.read_text(encoding="utf-8", errors="replace")
    # no código gerado, números longos de bibliotecas não são texto para o cidadão
    if p.suffix != ".js" and has_cpf(t):
        erros.append(f"site: CPF em {rel}")
    for nome, padrao in (SEGREDO | SO_NO_SITE).items():
        if padrao.search(t):
            erros.append(f"site: {nome} em {rel}")
    for achado in set(EMAIL.findall(t)):
        dominio = achado.rsplit("@", 1)[1].lower()
        if not (
            dominio.endswith("senado.leg.br") or dominio.endswith((".png", ".webp", ".js", ".css"))
        ):
            erros.append(f"site: e-mail de fora do Senado em {rel}")
if len(arquivos) > 20_000:
    erros.append(f"site: {len(arquivos)} arquivos (limite de 20.000)")
total = sum(p.stat().st_size for p in arquivos)
print(f"site: {len(arquivos)} arquivos, {total / 1e6:.1f} MB")


def git(*args: str) -> str:
    return subprocess.run(["git", *args], cwd=ROOT, capture_output=True, check=True).stdout.decode(
        "utf-8", "replace"
    )


# 2) o repositório: nomes de arquivo em todo o histórico
nomes = set(git("log", "--all", "--name-only", "--pretty=format:").split("\n")) - {""}
for n in sorted(nomes):
    base = n.rsplit("/", 1)[-1]
    if (
        (base.startswith(".env") and not base.endswith(".example"))
        or n.startswith(("data/raw/", "data/limpo/", "web/dados/", "web/out/"))
        or n.endswith(".sqlite")
    ):
        erros.append(f"git: arquivo que não deveria estar no histórico: {n}")
# 3) o conteúdo de todo o histórico
commit = arquivo = ""
linhas = 0
for linha in git("log", "--all", "-p", "--no-color", "--pretty=format:commit %h").split("\n"):
    if linha.startswith("commit "):
        commit = linha[7:]
    elif linha.startswith("+++ "):
        arquivo = linha[6:]
    elif linha.startswith("+"):
        linhas += 1
        for nome, padrao in SEGREDO.items():
            # os testes usam senhas inventadas
            if padrao.search(linha) and "/tests/" not in arquivo:
                erros.append(f"git: {nome} em {arquivo} ({commit})")
print(f"git: {len(nomes)} arquivos e {linhas} linhas acrescentadas no histórico")

print("ERROS:", len(set(erros)))
[print(" ", e) for e in sorted(set(erros))[:30]]
sys.exit(1 if erros else 0)

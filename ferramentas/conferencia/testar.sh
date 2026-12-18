#!/bin/sh
# Roda o teste inteiro antes de publicar (docs/testes.md) e diz o que passou e o que falhou. Uma etapa que
# falha não interrompe as seguintes. A saída de cada uma fica em ferramentas/saida/teste/.
#
# Uso, a partir da raiz do repositório:  sh ferramentas/conferencia/testar.sh
# A etapa "dados" precisa do .env (o próprio `uv` o carrega) e de data/; sem eles, ela é pulada e avisada.
# A etapa "lighthouse" só roda com BASE=https://... (o site publicado, D056); sem ela, é pulada.
cd "$(dirname "$0")/../.." || exit 1
# No Mac, a tela não apaga enquanto o teste roda: com ela apagada, o Chrome deixa de desenhar as páginas, a
# rolagem suave para e há páginas sem resposta (04/12/2026: 17 páginas sem resposta e 12 falhas do cabeçalho
# com a tela apagando; 0 na rodada completa com ela acesa). O caffeinate só vale enquanto este script roda.
command -v caffeinate >/dev/null 2>&1 && caffeinate -d -i -w $$ &
S=ferramentas/saida/teste
mkdir -p "$S"
falhas=""

etapa() {
  nome=$1
  shift
  printf '%-22s' "$nome"
  if "$@" >"$S/$nome.log" 2>&1; then
    echo ok
  else
    echo FALHOU
    falhas="$falhas $nome"
  fi
}

etapa lint-pipeline sh -c 'cd pipeline && uv run ruff check .'
etapa lint-ferramentas uv run --project pipeline ruff check ferramentas
etapa testes-pipeline sh -c 'cd pipeline && uv run pytest -q'
etapa tipos-site sh -c 'cd web && npm run typecheck'
etapa testes-site sh -c 'cd web && npm test'
etapa dependencias-site sh -c 'cd web && npm audit --audit-level=moderate'
etapa gerar-site sh -c 'cd web && rm -rf out && npm run build'
etapa links-dos-docs python3 ferramentas/conferencia/links.py
etapa privacidade python3 ferramentas/conferencia/privacidade.py
etapa html python3 ferramentas/conferencia/site.py
etapa manifesto python3 ferramentas/conferencia/manifesto.py --mutacoes
etapa fora python3 ferramentas/conferencia/fora.py --mutacoes
etapa reverso python3 ferramentas/conferencia/reverso.py --mutacoes
# O verificador escreve os valores como o site escreve, inclusive nas bordas (negativos, meios-valores).
etapa formatacao python3 ferramentas/conferencia/formatacao.py
if [ -d data/raw/api ] && [ -d web/dados ]; then
  etapa brutos python3 ferramentas/conferencia/brutos.py --mutacoes
else
  echo "brutos                PULADA (falta data/raw/api ou web/dados)"
  falhas="$falhas brutos(pulada)"
fi
if [ "$PORTAL" = 1 ] && [ -d web/dados ]; then
  # opcional (PORTAL=1): lê as 81 páginas do portal do Senado, uma a cada 10 segundos (cerca de 14 minutos)
  etapa portal python3 ferramentas/conferencia/portal.py --mutacoes
fi
if [ "$FOTOS" = 1 ] && [ -d data/raw/api ] && [ -d web/dados ]; then
  # opcional (FOTOS=1): baixa as 81 fotos oficiais (cerca de 22 MB, uma por vez, só em memória)
  etapa fotos-oficiais uv run --project pipeline python -I ferramentas/conferencia/brutos.py --fotos-oficiais
fi
if [ -f .env ] && [ -f data/limpo/senadados.sqlite ]; then
  etapa dados uv run --project pipeline --env-file .env python ferramentas/conferencia/dados.py
  etapa repetibilidade uv run --project pipeline --env-file .env python ferramentas/conferencia/repetir.py
  etapa permissoes-do-banco uv run --project pipeline --env-file .env python ferramentas/conferencia/permissoes.py
else
  echo "dados                 PULADA (falta .env ou data/)"
  falhas="$falhas dados(pulada)"
fi
etapa paginas node ferramentas/conferencia/paginas.mjs
etapa fluxos node ferramentas/conferencia/fluxos.mjs
if [ -n "$BASE" ]; then
  etapa lighthouse node ferramentas/conferencia/lighthouse.mjs
else
  # D056 (03/12/2026): o Lighthouse só mede o site publicado; sem BASE, não é falha
  echo "lighthouse            PULADA (roda só depois de publicar, com BASE=https://...)"
fi

# junta o resultado de todas as etapas num relatório só, com a data (docs/prova.md, passo 7)
python3 ferramentas/conferencia/relatorio.py > "$S/relatorio.log" 2>&1
echo "relatório da prova: ferramentas/saida/relatorio-da-prova.md"

echo
if [ -z "$falhas" ]; then
  echo "TUDO PASSOU. Relatórios em $S/"
else
  echo "FALHOU:$falhas"
  echo "Veja $S/<etapa>.log"
  exit 1
fi

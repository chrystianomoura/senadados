# Site

O site do Senadados: páginas estáticas em Next.js (TypeScript), geradas a partir dos arquivos JSON do pipeline ([D044](../docs/decisoes.md#d044-site-antes-da-api-com-dados-em-arquivos-json-gerados-do-esquema-público), [D046](../docs/decisoes.md#d046-site-em-nextjs-16-com-exportação-estática-fontes-hospedadas-e-testes-com-vitest)). O site **não** consulta o banco nem a API: só lê arquivos, na hora do build.

## O que existe

| Página | Endereço | O que tem |
|---|---|---|
| Início | `/` | Abertura com retratos sorteados a cada visita (cada um leva ao perfil; ao voltar são os mesmos), "Como funciona" e busca por nome com filtros por estado e partido |
| Perfil do senador | `/senador/{endereço}/` e `/senador/{endereço}/{ano}/` | Foto, mandato, resumo do ano, guias que se abrem, botão para trocar de ano e botão para comparar; no cabeçalho, a seta que volta à página anterior ([D055](../docs/decisoes.md#d055-seta-de-voltar-no-perfil-e-na-comparação)) |
| Comparação | `/comparar/` | Dois senadores escolhidos por busca, no ano atual ou no anterior; a escolha fica no endereço (`?a=...&b=...&ano=...`); no cabeçalho, a seta de voltar ([D055](../docs/decisoes.md#d055-seta-de-voltar-no-perfil-e-na-comparação)) ([D050](../docs/decisoes.md#d050-comparação-de-dois-senadores-lado-a-lado)) |
| Verificações | `/verificacoes/` | O resultado das conferências e as diferenças nos dados do Senado, com prints |
| Sobre os dados | `/sobre-os-dados/` | De onde vêm os dados, o que as palavras significam, o que o site não faz, como pesquisar e como citar ([D052](../docs/decisoes.md#d052-página-sobre-os-dados-frases-do-senado-onde-existem)) |

O cabeçalho é fixo e não tem menu, e o rodapé traz a autoria com o LinkedIn e o GitHub ([D054](../docs/decisoes.md#d054-rodapé-com-a-autoria-e-os-perfis-do-mantenedor)). A foto aparece quando o JSON a traz (o crédito, ao passar o mouse) e as iniciais quando não. Não há ranking ([D051](../docs/decisoes.md#d051-sem-ranking-entre-os-senadores)).

## Como rodar

Precisa de Node 22.12 ou mais novo. Primeiro, gere os arquivos de dados e as cópias das fotos (de dentro de `pipeline/`, com o `.env` na raiz; veja [pipeline/README.md](../pipeline/README.md)). As fotos pedem a coleta e as verificações do mesmo dia; sem elas o site funciona, com as fotos vindas do Senado:

```bash
uv run --env-file ../.env python -m senadados_pipeline.exportar
```

Depois, de dentro de `web/`:

```bash
npm install
```

```bash
npm run dev
```

Abra `http://localhost:3000`. Para gerar as páginas prontas em `out/`:

```bash
npm run build
```

Para publicar em `senadados.pages.dev` (Cloudflare Pages, [D003](../docs/decisoes.md#d003-site-em-nextjs-estático-no-cloudflare-pages)), depois do build e das conferências, a partir da raiz do repositório e com o login do `wrangler` na conta do mantenedor:

```bash
npx wrangler pages deploy web/out --project-name senadados --branch main
```

Conferências: `npm run typecheck` (tipos) e `npm test` (as funções de formatação, de busca, dos anos, das verificações, da comparação e da seta de voltar de "Sobre os dados" e "Verificações", com Vitest).

## Como é organizado

| Caminho | O que é |
|---|---|
| `dados/` | Os JSON do [contrato](../docs/contrato-dos-dados.md), gerados pelo exportador. **Fora do git.** Sem eles o build para com uma mensagem que diz o que fazer |
| `src/lib/types.ts` | Os tipos do contrato |
| `src/lib/dados.ts` | Leitura dos JSON (só no build) |
| `src/lib/formato.ts` | Dinheiro, meses, nomes, partido e datas em português do Brasil, com os testes ao lado |
| `src/lib/busca.ts` | Busca por nome e filtros da home, com testes |
| `src/lib/anos.ts` | Quais anos a página do senador oferece e qual abre (o atual, quando a verba dele já tem dois meses) e quais mostram o salário, a equipe e o contato, com testes ([D048](../docs/decisoes.md#d048-só-o-ano-atual-e-o-anterior-com-troca-de-ano-na-página-do-senador), [D067](../docs/decisoes.md#d067-a-virada-do-ano-e-a-troca-de-legislatura)) |
| `src/lib/comparar.ts` | O resumo de um perfil e as seis guias da comparação de dois senadores (frase, diferença e destaque), com testes ([D050](../docs/decisoes.md#d050-comparação-de-dois-senadores-lado-a-lado)) |
| `src/lib/historico.ts` | A posição de cada página na visita, para a seta de voltar não sair do site, com testes ([D055](../docs/decisoes.md#d055-seta-de-voltar-no-perfil-e-na-comparação)) |
| `src/lib/volta.ts` | Para onde a seta de voltar de "Sobre os dados" e "Verificações" leva e o que diz aos leitores de tela, com testes ([D052](../docs/decisoes.md#d052-página-sobre-os-dados-frases-do-senado-onde-existem)) |
| `src/lib/verificacoes.ts`, `src/lib/divergencias.ts` | Os nomes, a ordem e os casos da página "Verificações", com testes |
| `src/components/` | O perfil e as peças dele (guia que se abre, barras, gráfico mensal, "de onde vem este número"), a comparação (`Comparador`), a troca de ano sem sair do lugar (`TrocarAno`), o rodapé (`Rodape`), a seta de voltar do perfil e da comparação (`Historico`) e a de "Sobre os dados" e "Verificações" (`Voltar`), o cabeçalho fixo (`CabecalhoTopo`) e a busca |
| `src/components/abertura/` | A abertura da home: nome, o que é e o mosaico de retratos sorteados no navegador, com link para cada perfil |
| `public/fotos/` | As cópias reduzidas das fotos, geradas por `python -m senadados_pipeline.fotos` ([D047](../docs/decisoes.md#d047-cópias-reduzidas-das-fotos-oficiais-com-pillow)). **Fora do git.** Sem elas o site usa o endereço oficial da foto |
| `public/evidencias/` | As imagens de prova da página "Verificações", **copiadas de `docs/evidencias/`** a cada `dev` e `build` por `scripts/copiar-evidencias.mjs`. Fora do git ([D038](../docs/decisoes.md#d038-documento-público-de-divergências-com-prova-em-imagem)) |
| `public/favicon.ico`, `icon*.{svg,png}`, `apple-touch-icon.png`, `manifest.webmanifest` | Os ícones do site (aba, iPhone e Android) e o manifest, gerados por [ferramentas/marca/](../ferramentas/README.md#marca-gerar-os-ícones-do-site) ([D029](../docs/decisoes.md#d029-identidade-visual)) |
| `public/compartilhamento.png` | A imagem que aparece ao compartilhar um link do site, gerada por `ferramentas/marca/gerar_compartilhamento.mjs`; o título e a descrição de cada página no cartão saem de `src/lib/compartilhar.ts` ([D062](../docs/decisoes.md#d062-cartão-de-compartilhamento-com-uma-imagem-só-para-o-site)) |
| `public/_headers` | Cabeçalhos do Cloudflare Pages, com a política de conteúdo (CSP). Vai para `out/` no build ([D045](../docs/decisoes.md#d045-foto-e-mandato-do-senador-com-o-endereço-oficial-do-senado-e-verificação-entre-duas-listas)) |
| `src/app/` | As rotas (`/`, `/senador/{endereço}/`, `/senador/{endereço}/{ano}/` para o outro ano, `/comparar/`, `/verificacoes/` e `/sobre-os-dados/`) e o CSS (a identidade da [D029](../docs/decisoes.md#d029-identidade-visual), portada do protótipo em `design/`) |

## Regras

- **Dado não provado vem como `null` e o site não mostra nada no lugar.** Sem selo, sem aviso ([D025](../docs/decisoes.md#d025-só-o-comprovado-a-prova-real)).
- **Sem lógica de negócio no site.** Ele formata e mostra o que o pipeline já provou.
- **Linguagem neutra** e nenhum julgamento sobre legalidade ([D010](../docs/decisoes.md#d010-linguagem-neutra), [D024](../docs/decisoes.md#d024-sem-camada-jurídica)).
- **Fontes hospedadas no próprio site:** o navegador só contata o próprio site.

# .github/workflows

Automações do GitHub Actions ([D059](../../docs/decisoes.md#d059-atualização-diária-no-github-actions-com-registro-no-git)). Este arquivo fica em `.github/workflows/`, e não em `.github/`, porque o GitHub mostra um `README.md` de `.github/` no lugar do README principal, na página do repositório.

| Arquivo | O que faz |
|---|---|
| `atualizacao-diaria.yml` | Todo dia às 3h43 (Brasília), pedida pelo [despertador da Cloudflare](../../agendador/README.md) (D066), com os horários do GitHub de reserva: coleta, verificações, carga no Neon com a guarda da D058, exportação, geração do site, conferências e publicação no Cloudflare Pages. Guarda a saída de cada conferência e gera o relatório da prova. Depois grava uma linha em [`data/atualizacoes.md`](../../data/atualizacoes.md) e, se publicou, o relatório do dia em [`data/relatorio-da-prova.md`](../../data/relatorio-da-prova.md) ([D061](../../docs/decisoes.md#d061-relatório-da-prova-publicado-em-data-pela-rotina-diária)). Também roda à mão (aba Actions, "Run workflow"); sem marcar "publicar", só ensaia |

**Segredos** (Settings → Secrets and variables → Actions), criados pelo mantenedor: `DATABASE_URL_CARGA` e `DATABASE_URL_LEITURA` (os papéis `sd_carga` e `sd_leitura`), `CLOUDFLARE_API_TOKEN` (só com permissão de editar o Cloudflare Pages) e `CLOUDFLARE_ACCOUNT_ID`. Nenhum fica no código.

**Se parar:** o GitHub mostra a execução em vermelho na aba Actions, e a linha do dia em `data/atualizacoes.md` diz a etapa. Se foi a guarda da carga, confira a causa antes de qualquer `--aceitar-queda` (veja [pipeline/README.md](../../pipeline/README.md)).

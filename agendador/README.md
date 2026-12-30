# agendador/

O despertador da atualização diária ([D066](../docs/decisoes.md#d066-despertador-da-rotina-diária-na-cloudflare)): um Worker da Cloudflare que, **às 3h43 de Brasília**, pede ao GitHub para rodar a rotina publicando. Ele não coleta nem publica nada.

| Arquivo | O que faz |
|---|---|
| `agendador.mjs` | Faz o pedido (`workflow_dispatch`, na `main`, com "publicar") e falha alto se o GitHub recusar |
| `agendador.test.mjs` | `node --test agendador/*.test.mjs` |
| `wrangler.jsonc` | Nome, horário (em UTC) e sem endereço público |

**Publicar de novo** (de dentro de `agendador/`; o `wrangler login` precisa da permissão de Workers):

```bash
npx --yes wrangler@4.171.0 deploy
```

**Segredo:** `GITHUB_TOKEN`, guardado só na Cloudflare (Worker → Settings → Variables and secrets). É uma chave do GitHub do tipo *fine-grained*, só deste repositório, com `Actions: Read and write`.

**A chave vence em 28/12/2027.** Antes disso, gere outra com as mesmas permissões e troque o segredo. Se vencer, o site continua atualizando pelas reservas do GitHub, com o atraso de sempre.

**Como conferir:** em [data/atualizacoes.md](../data/atualizacoes.md), a linha do dia sai de madrugada. Uma recusa do GitHub aparece como erro nos registros do Worker, no painel da Cloudflare.

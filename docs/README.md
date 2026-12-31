# Documentação

Leia nesta ordem se for a primeira vez no projeto.

| Documento | Para que serve |
|---|---|
| [../README.md](../README.md) | O que é o projeto, para quem, e por que cada tecnologia |
| [escopo.md](escopo.md) | O que o site mostra: telas, regras de exibição, versões e ordem de construção |
| [decisoes.md](decisoes.md) | Cada decisão com o seu porquê, com índice e situação atual |
| [fontes-de-dados.md](fontes-de-dados.md) | De onde vêm os dados, formato, qualidade e termos de uso |
| [andamento.md](andamento.md) | O que foi entregue na versão 1, o teste final, como o projeto segue sozinho e os limites conhecidos; abaixo, o registro histórico |
| [contrato-dos-dados.md](contrato-dos-dados.md) | Quais arquivos JSON o site lê e o que cada um traz (versão 2, em uso pelo site) |
| [verificacoes.md](verificacoes.md) | Resultado de cada conferência entre bases do Senado, com o histórico das medições |
| [testes.md](testes.md) | O roteiro do teste completo antes de publicar: a parte automática, a manual e o teste do site no ar |
| [prova.md](prova.md) | As promessas sobre por que dá para confiar nos dados (P01 a P10, todas com teste), o manifesto de cada dado exibido e de onde veio a seção do README |
| [divergencias-nos-dados-do-senado.md](divergencias-nos-dados-do-senado.md) | Onde os dados do Senado não batem entre si, explicado para qualquer pessoa e provado com prints |
| [../AGENTS.md](../AGENTS.md) | Regras de trabalho para qualquer pessoa ou agente (commits, dados, comportamento) |
| [../design/README.md](../design/README.md) | Protótipo da página e identidade visual |
| [../data/README.md](../data/README.md) | O que fica em `data/raw/` (fora do git), o registro de cada atualização e o relatório da prova do último dia publicado |
| [../pipeline/README.md](../pipeline/README.md) | O código que coleta, limpa e verifica os dados, e como rodá-lo |
| [../ferramentas/README.md](../ferramentas/README.md) | Scripts de apoio: refazer as imagens de prova e as do site, conferir os dados, testar o site e repetir as pesquisas |
| [../web/README.md](../web/README.md) | O site: como rodar, as páginas e de onde cada arquivo vem |
| [../.github/workflows/README.md](../.github/workflows/README.md) | A atualização diária no GitHub Actions e os segredos que ela usa |

A pasta [evidencias/](evidencias/) guarda as imagens de prova das divergências nos dados do Senado.

## Regra de manutenção

Mudou o código ou uma regra? Atualize o documento afetado **no mesmo commit**. Decisões não são apagadas: marcam-se como substituídas ([decisoes.md](decisoes.md)).

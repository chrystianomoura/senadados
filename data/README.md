# Dados

Esta pasta guarda os dados baixados do Senado para análise e conferência. **Nada daqui vai para o git**: o repositório guarda o código que gera os dados, não os dados ([D014](../docs/decisoes.md#d014-dados-crus-fora-do-git)). Só três arquivos são versionados: este, o [`atualizacoes.md`](atualizacoes.md), o registro de cada execução da rotina diária ([D059](../docs/decisoes.md#d059-atualização-diária-no-github-actions-com-registro-no-git)), que não traz dado nenhum, só a data, o resultado e o link da execução, e o [`relatorio-da-prova.md`](relatorio-da-prova.md), o resultado de cada conferência no último dia publicado ([D061](../docs/decisoes.md#d061-relatório-da-prova-publicado-em-data-pela-rotina-diária)), que traz só a linha de resumo de cada conferência.

## `raw/` (local, ignorado pelo git)

| Caminho | O que é | Origem |
|---|---|---|
| `raw/api/ceaps_AAAA.json` | Despesas da cota do ano atual e do anterior (fonte principal; [D048](../docs/decisoes.md#d048-só-o-ano-atual-e-o-anterior-com-troca-de-ano-na-página-do-senador)) | API `despesas_ceaps/{ano}` |
| `raw/recursos/{código}.json` | Resumo de recursos de cada um dos 81 senadores em exercício, **baixado à mão em 11/11** (o pipeline não o usa: baixa o resumo na hora) | API `recursos-utilizados` |
| `raw/senadores_atuais.json` | Lista dos senadores em exercício da API administrativa, como o Senado publica (81 em 09/12/2026) | API `senadores` |
| `raw/escopo.json` | Os senadores do dia: quem **as duas listas oficiais** (a administrativa e a legislativa) dizem que está em exercício, mais os códigos que ficaram de fora por estarem em uma lista só ([D063](../docs/decisoes.md#d063-escopo-do-dia-pela-concordância-das-duas-listas-oficiais)) | Gerado pela coleta |
| `raw/perfil/` | `auxilio_moradia.json` e `escritorios_apoio.json`, **baixados à mão em 11 e 12/11** (o pipeline não os usa); a lista legislativa está na linha abaixo | APIs do Senado |
| `raw/folha/` | Só as lotações (unidades do Senado, sem pessoas). A folha de setembro e a lista de servidores ativos, que traziam nomes de servidores, foram apagadas em 18/11/2026 | API `servidores` |
| `raw/equipe/` | Número de pessoas por gabinete e vínculo (lista de servidores contada na hora, **sem nomes**) e o bloco de pessoal do resumo de cada senador | Pipeline (`equipe`) |
| `raw/moradia/` | `uso.json`: uso de auxílio-moradia e de imóvel funcional por senador no ano atual (resumo da API, tela do portal e página mensal) e a lista do mês; `uso_{ano}.json`: o mesmo do ano anterior, sem a lista ([D049](../docs/decisoes.md#d049-moradia-do-ano-anterior-com-três-fontes)) | Pipeline (`moradia`) |
| `raw/contato/` | Endereço do gabinete, telefones e e-mail como a página de cada senador mostra | Pipeline (`contato`) |
| `raw/salario/` | A folha do mês mais recente **só com as linhas dos senadores**, e a identificação de cada senador no portal | Pipeline (`salario`) |
| `raw/perfil/legis_lista_atual.json` | A lista legislativa que a verificação do perfil baixa na hora (foto e mandato; [D045](../docs/decisoes.md#d045-foto-e-mandato-do-senador-com-o-endereço-oficial-do-senado-e-verificação-entre-duas-listas)). Os outros arquivos de `raw/perfil/` são os baixados à mão | Pipeline (`perfil`) |
| `raw/coleta.json` | Data e hora de cada download da lista e das despesas por ano; serve para garantir que as bases são da mesma foto dos dados | Gerado pela coleta |

Endereços completos e o que cada um traz: [docs/fontes-de-dados.md](../docs/fontes-de-dados.md).

## `limpo/` (local, ignorado pelo git)

| Caminho | O que é |
|---|---|
| `limpo/senadados.sqlite` | Despesas e senadores já validados e limpos, gerados por `pipeline/` ([D034](../docs/decisoes.md#d034-limpeza-com-validação-em-sqlite-local-sem-nome-nem-documento-de-pessoa-física)). Pode ser refeito a qualquer momento a partir de `raw/` |

## Regras

- **Só senadores em exercício** ([D026](../docs/decisoes.md#d026-só-senadores-em-exercício)). A coleta do pipeline já grava só as despesas de quem está na lista ([D033](../docs/decisoes.md#d033-coleta-local-que-só-grava-quem-está-em-exercício)).
- **Substituídos em 18/11/2026:** os `raw/api/ceaps_AAAA.json` baixados à mão em 11/11 traziam ex-senadores (em 2024, 16 dos 88 senadores da despesa não estavam na lista). Foram trocados pelos da coleta do pipeline, já filtrados: 154.298 registros em 19 arquivos, nenhum de fora da lista. O resto de `raw/` (resumos, perfil, folha) cobre só quem está em exercício, mas **não foi atualizado** e segue de 11/11 e 12/11.
- **Sem segredos e sem dados pessoais além dos públicos do Senado.** O CPF de pessoa física nunca é exibido ([D008](../docs/decisoes.md#d008-pessoas-físicas-agrupadas-e-cpf-nunca-exibido)).
- Os arquivos podem ser baixados de novo a qualquer momento; o pipeline faz isso de forma repetível (`coleta --sobrescrever`, veja [pipeline/README.md](../pipeline/README.md)). As URLs de conexão do banco na nuvem ficam num `.env` na raiz, que o git ignora.

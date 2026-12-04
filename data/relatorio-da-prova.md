# Relatório da prova dos dados

Gerado em 04/12/2026 12:15. Dados do Senado de 03/12/2026, anos 2025-2026, 81 senadores. As promessas estão em `docs/prova.md`. Prova que o site mostra o que o Senado publica, e não que o Senado esteja certo: não é uma auditoria (P10).

| Promessa | Conferência | Erros | Mutações acusadas | O que ela disse |
|---|---|---|---|---|
| P01 Todo campo exibido tem origem registrada no manifesto | manifesto.py | 0 | 3 de 3 | campos nos dados: 70 / campos e blocos no manifesto: 61 · mutações acusadas: 3 de 3 |
| P02 O Senado concorda com ele mesmo, ou o número não aparece | testes do pipeline | 0 |  | 464 passed in 1.32s |
| P03 Do dado bruto à tela, nada se perde nem muda | dados.py | 0 |  | anos no banco: [2025, 2026] / anos fornecedores: [2025, 2026] · verificações no resumo: 11 / iguais ao local: True · blocos de cota conferidos contra o banco: 153 / moradia: 159 / salário: 77 · despesas brutas (JSON do Senado) x site: 153 totais, 0 diferenças |
| P03 Do dado bruto à tela, nada se perde nem muda | brutos.py | 0 | 34 de 34 | dados de 2026-12-03 / anos 2025-2026 / senadores no site: 81 · campos conferidos: 9963 · o teste sabe falhar? (cada mutação precisa ser acusada) · mutações acusadas: 34 de 34 |
| P03 Do dado bruto à tela, nada se perde nem muda | paginas.mjs | 0 | 952 de 952 | páginas comparadas com os dados: 157 (perfis, a página inicial, "Verificações" e "Sobre os dados") · mutações da página inicial, "Verificações" e "Sobre os dados" acusadas: 13 de 13 · o teste sabe falhar? mutações da tela acusadas: 28 de 28 · dados estragados de propósito em cada perfil, acusados pela tela: 911 de 911 |
| P03 Do dado bruto à tela, nada se perde nem muda | fluxos.mjs | 0 | 13 de 13 | inexistente em 1280: 0 ocorrências · dados de 2026-12-03 · senadores: 81 / larguras: 320, 375, 1280 / verificações feitas: 10341 · o teste sabe falhar? mutações da comparação acusadas: 13 de 13 |
| P04 Nada aparece na tela sem estar nos dados | reverso.py | 0 | 11 de 11 | páginas de senador lidas: 154 / mais 'Verificações' e a página inicial · mutações acusadas: 11 de 11 |
| P05 O site mostra o que o portal do Senado mostra | portal.py | não rodou nesta vez | | opcional: não bloqueia a publicação (D057) |
| P07 Com os mesmos dados, a mesma saída | repetir.py | 0 |  | dados brutos: 95 arquivos com hash em ferramentas/saida/repetibilidade.json · limpeza: 2 rodadas com os dados de 2026-12-03 / despesas: 38889 / iguais entre si: True / iguais ao banco local: True · exportação: 2 rodadas / arquivos: 84 / iguais byte a byte: True |
| P08 Nenhum CPF nem nome de assessor chega ao site | privacidade.py | 0 |  | site: 997 arquivos, 32.3 MB · git: 154 arquivos e 27497 linhas acrescentadas no histórico |
| P08 Nenhum CPF nem nome de assessor chega ao site | site.py | 0 |  | páginas de outro ano: 73 · sem nenhum dado comprovado: [] · botões de trocar de ano conferidos (ida): 73 · botões de volta: 73 de 73 |
| P09 O que ficou de fora é contado em Verificações | fora.py | 0 | 5 de 5 | verificações conferidas: 11 / senadores: 81 · nota: contato_email 2026: 2 sem e-mail nas duas fontes, contados como idênticos (RENZO BRAZ, SARGENTO REGINAURO) · mutações acusadas: 5 de 5 |
| P09 O que ficou de fora é contado em Verificações | paginas.mjs (outras.mjs) | 0 | 952 de 952 | páginas comparadas com os dados: 157 (perfis, a página inicial, "Verificações" e "Sobre os dados") · mutações da página inicial, "Verificações" e "Sobre os dados" acusadas: 13 de 13 · o teste sabe falhar? mutações da tela acusadas: 28 de 28 · dados estragados de propósito em cada perfil, acusados pela tela: 911 de 911 |

**P06, o teste sabe falhar:** 1018 de 1018 mutações acusadas, somando as conferências acima.

**Resultado:** todas as conferências passaram.

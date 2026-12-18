# Relatório da prova dos dados

Gerado em 18/12/2026 11:51 pela rotina diária. Dados do Senado de 18/12/2026, anos 2025-2026, 81 senadores. As promessas estão em `docs/prova.md`. Prova que o site mostra o que o Senado publica, e não que o Senado esteja certo: não é uma auditoria (P10).

| Promessa | Conferência | Erros | Mutações acusadas | O que ela disse |
|---|---|---|---|---|
| P01 Todo campo exibido tem origem registrada no manifesto | manifesto.py | 0 | 3 de 3 | campos nos dados: 72 / campos e blocos no manifesto: 61 · mutações acusadas: 3 de 3 |
| P02 O Senado concorda com ele mesmo, ou o número não aparece | testes do pipeline | não roda na rotina | | veja a última rodada completa em docs/andamento.md |
| P03 Do dado bruto à tela, nada se perde nem muda | dados.py | 0 |  | anos no banco: [2025, 2026] / anos fornecedores: [2025, 2026] · verificações no resumo: 11 / iguais ao local: True · blocos de cota conferidos contra o banco: 152 / moradia: 159 / salário: 76 · despesas brutas (JSON do Senado) x site: 152 totais, 0 diferenças |
| P03 Do dado bruto à tela, nada se perde nem muda | brutos.py | 0 |  | dados de 2026-12-18 / anos 2025-2026 / senadores no site: 81 · campos conferidos: 9966 |
| P03 Do dado bruto à tela, nada se perde nem muda | paginas.mjs | 0 | 945 de 945 | páginas comparadas com os dados: 157 (perfis, a página inicial, "Verificações" e "Sobre os dados") · mutações da página inicial, "Verificações" e "Sobre os dados" acusadas: 13 de 13 · o teste sabe falhar? mutações da tela acusadas: 28 de 28 · dados estragados de propósito em cada perfil, acusados pela tela: 904 de 904 |
| P03 Do dado bruto à tela, nada se perde nem muda | fluxos.mjs | não roda na rotina | | veja a última rodada completa em docs/andamento.md |
| P04 Nada aparece na tela sem estar nos dados | reverso.py | 0 | 12 de 12 | páginas de senador lidas: 154 / mais 'Verificações' e a página inicial · mutações acusadas: 12 de 12 |
| P04 Nada aparece na tela sem estar nos dados | formatacao.py | 0 |  | valores de borda: 35 / formas: 3 (reais, reaisMil, grafico) / com e sem o sinal |
| P05 O site mostra o que o portal do Senado mostra | portal.py | 28 | 413 de 413 | mutações acusadas: 413 de 413 · observações (não são erro): 0 · o portal mudou de formato: 0 · divergências: 28 |
| P07 Com os mesmos dados, a mesma saída | repetir.py | 0 |  | dados brutos: 12 arquivos com hash em ferramentas/saida/repetibilidade.json · limpeza: 2 rodadas com os dados de 2026-12-18 / despesas: 40039 / iguais entre si: True / iguais ao banco local: True · exportação: 2 rodadas / arquivos: 84 / iguais byte a byte: True |
| P08 Nenhum CPF nem nome de assessor chega ao site | privacidade.py | 0 |  | site: 996 arquivos, 33.4 MB · git: 168 arquivos e 29933 linhas acrescentadas no histórico |
| P08 Nenhum CPF nem nome de assessor chega ao site | site.py | 0 |  | páginas de outro ano: 73 · sem nenhum dado comprovado: [] · botões de trocar de ano conferidos (ida): 73 · botões de volta: 73 de 73 |
| P09 O que ficou de fora é contado em Verificações | fora.py | 0 | 5 de 5 | verificações conferidas: 11 / senadores: 81 · nota: contato_email 2026: 2 sem e-mail nas duas fontes, contados como idênticos (RENZO BRAZ, GIL PARAIBANO) · mutações acusadas: 5 de 5 |
| P09 O que ficou de fora é contado em Verificações | paginas.mjs (outras.mjs) | 0 | 945 de 945 | páginas comparadas com os dados: 157 (perfis, a página inicial, "Verificações" e "Sobre os dados") · mutações da página inicial, "Verificações" e "Sobre os dados" acusadas: 13 de 13 · o teste sabe falhar? mutações da tela acusadas: 28 de 28 · dados estragados de propósito em cada perfil, acusados pela tela: 904 de 904 |

**P06, o teste sabe falhar:** 1378 de 1378 mutações acusadas, somando as conferências acima.

**Resultado:** há pendências:
- P05: portal.py com 28 erro(s)

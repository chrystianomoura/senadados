# Relatório da prova dos dados

Gerado em 02/01/2027 04:07 pela rotina diária. Dados do Senado de 02/01/2027, anos 2026-2027, 80 senadores. As promessas estão em `docs/prova.md`. Prova que o site mostra o que o Senado publica, e não que o Senado esteja certo: não é uma auditoria (P10).

| Promessa | Conferência | Erros | Mutações acusadas | O que ela disse |
|---|---|---|---|---|
| P01 Todo campo exibido tem origem registrada no manifesto | manifesto.py | 0 | 3 de 3 | campos nos dados: 71 / campos e blocos no manifesto: 61 · mutações acusadas: 3 de 3 |
| P02 O Senado concorda com ele mesmo, ou o número não aparece | testes do pipeline | não roda na rotina | | veja a última rodada completa em docs/andamento.md |
| P03 Do dado bruto à tela, nada se perde nem muda | dados.py | 0 |  | anos no banco: [2026] / anos fornecedores: [2026] · verificações no resumo: 10 / iguais ao local: True · blocos de cota conferidos contra o banco: 79 / moradia: 98 / salário: 77 · despesas brutas (JSON do Senado) x site: 79 totais, 0 diferenças |
| P03 Do dado bruto à tela, nada se perde nem muda | brutos.py | 0 |  | dados de 2027-01-02 / anos 2026-2027 / senadores no site: 80 · campos conferidos: 6048 |
| P03 Do dado bruto à tela, nada se perde nem muda | paginas.mjs | 0 | 821 de 821 | páginas comparadas com os dados: 162 (perfis, a página inicial, "Verificações" e "Sobre os dados") · mutações da página inicial, "Verificações" e "Sobre os dados" acusadas: 13 de 13 · o teste sabe falhar? mutações da tela acusadas: 28 de 28 · dados estragados de propósito em cada perfil, acusados pela tela: 780 de 780 |
| P03 Do dado bruto à tela, nada se perde nem muda | fluxos.mjs | não roda na rotina | | veja a última rodada completa em docs/andamento.md |
| P04 Nada aparece na tela sem estar nos dados | reverso.py | 0 | 12 de 12 | páginas de senador lidas: 159 / mais 'Verificações' e a página inicial · mutações acusadas: 12 de 12 |
| P04 Nada aparece na tela sem estar nos dados | formatacao.py | 0 |  | valores de borda: 35 / formas: 3 (reais, reaisMil, grafico) / com e sem o sinal |
| P05 O site mostra o que o portal do Senado mostra | portal.py | 0 | 494 de 494 | mutações acusadas: 494 de 494 · observações (não são erro): 0 · o portal mudou de formato: 0 · divergências: 0 |
| P07 Com os mesmos dados, a mesma saída | repetir.py | 0 |  | dados brutos: 12 arquivos com hash em ferramentas/saida/repetibilidade.json · limpeza: 2 rodadas com os dados de 2027-01-02 / despesas: 18375 / iguais entre si: True / iguais ao banco local: True · exportação: 2 rodadas / arquivos: 83 / iguais byte a byte: True |
| P08 Nenhum CPF nem nome de assessor chega ao site | privacidade.py | 0 |  | site: 1021 arquivos, 29.0 MB · git: 172 arquivos e 30760 linhas acrescentadas no histórico |
| P08 Nenhum CPF nem nome de assessor chega ao site | site.py | 0 |  | páginas de outro ano: 79 · sem nenhum dado comprovado: [] · botões de trocar de ano conferidos (ida): 79 · botões de volta: 79 de 79 |
| P09 O que ficou de fora é contado em Verificações | fora.py | 0 | 5 de 5 | verificações conferidas: 10 / senadores: 80 · nota: contato_email 2027: 1 sem e-mail nas duas fontes, contados como idênticos (RENZO BRAZ) · mutações acusadas: 5 de 5 |
| P09 O que ficou de fora é contado em Verificações | paginas.mjs (outras.mjs) | 0 | 821 de 821 | páginas comparadas com os dados: 162 (perfis, a página inicial, "Verificações" e "Sobre os dados") · mutações da página inicial, "Verificações" e "Sobre os dados" acusadas: 13 de 13 · o teste sabe falhar? mutações da tela acusadas: 28 de 28 · dados estragados de propósito em cada perfil, acusados pela tela: 780 de 780 |

**P06, o teste sabe falhar:** 1335 de 1335 mutações acusadas, somando as conferências acima.

**Resultado:** todas as conferências passaram.

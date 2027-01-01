# Andamento do projeto

Resumo do que existe e do que foi provado. É o documento para quem chega agora e quer saber **em que pé o projeto está**. Os detalhes de cada decisão estão em [decisoes.md](decisoes.md), e os de cada conferência, em [verificacoes.md](verificacoes.md). Daqui para baixo, as seções com data são o **registro histórico** de como se chegou até aqui.

**Última atualização:** 01/01/2027, com a correção do salário na virada do ano ([D068](decisoes.md#d068-link-de-subsídios-na-virada-do-ano)). O ensaio numa branch do Neon passou, e o site foi publicado no mesmo dia.

## Em uma frase

**O Senadados está na versão 1.1 (31/12/2026); a versão 1 foi entregue em 04/12.** O site está no ar em [senadados.pages.dev](https://senadados.pages.dev), com início, perfil de cada senador em exercício (ano atual e anterior), comparação de dois senadores, "Verificações" e "Sobre os dados". Ele se atualiza sozinho todo dia às 3h43 de Brasília ([D066](decisoes.md#d066-despertador-da-rotina-diária-na-cloudflare)), do download dos dados do Senado à publicação, e cada número que aparece passou pelas verificações entre as bases do Senado e por uma conferência independente do pipeline, com um teste que sabe falhar. **A única parte do plano que não foi feita é a API**, que fica para uma versão futura, **sem data prevista** ([D044](decisoes.md#d044-site-antes-da-api-com-dados-em-arquivos-json-gerados-do-esquema-público)).

## O que foi entregue

| Parte | Estado |
|---|---|
| Escopo, regras, protótipo e identidade visual | Concluídos ([escopo.md](escopo.md), [D029](decisoes.md#d029-identidade-visual)) |
| Pipeline: coleta, validação, limpeza e as verificações da cota, da equipe, da moradia, do contato, do salário e do perfil | Concluído ([pipeline/README.md](../pipeline/README.md)); 520 testes de Python |
| Freio por causa da falha e guarda antes de gravar | Concluídos ([D058](decisoes.md#d058-freio-do-salário-por-causa-da-falha-e-guarda-antes-de-gravar)) |
| Banco no Neon | No ar desde 19/11/2026, atualizado pela rotina diária ([D042](decisoes.md#d042-banco-no-neon-só-dados-agregados-dois-esquemas-e-carga-repetível)) |
| Exportador dos dados do site | Concluído ([contrato-dos-dados.md](contrato-dos-dados.md)) |
| Site | No ar desde 03/12/2026: início, perfil (com a troca de ano), comparação, "Verificações" e "Sobre os dados"; cartão com imagem ao compartilhar um link ([D062](decisoes.md#d062-cartão-de-compartilhamento-com-uma-imagem-só-para-o-site)); 81 testes de TypeScript |
| Documento público de divergências nos dados do Senado | Concluído; cinco casos com imagens, refeitas em 31/12/2026, à tarde ([divergencias-nos-dados-do-senado.md](divergencias-nos-dados-do-senado.md)) |
| Prova dos dados | Concluída ([prova.md](prova.md), [D057](decisoes.md#d057-prova-dos-dados-promessas-escritas-primeiro-e-um-teste-para-cada-uma)): manifesto (P01), verba, fornecedores, cadastro e fotos a partir dos brutos, a tela de todas as páginas e a comparação (P03), o sentido inverso (P04), a leitura do portal (P05), as mutações (P06) e a repetibilidade (P07). Relatório do último dia publicado em [data/relatorio-da-prova.md](../data/relatorio-da-prova.md) ([D061](decisoes.md#d061-relatório-da-prova-publicado-em-data-pela-rotina-diária)) |
| Atualização diária | Ligada desde 04/12/2026, às 3h43 de Brasília desde o ajuste de 29/12, pedida pela Cloudflare ([D066](decisoes.md#d066-despertador-da-rotina-diária-na-cloudflare)), com o GitHub de reserva ([D059](decisoes.md#d059-atualização-diária-no-github-actions-com-registro-no-git)), com uma linha por execução em [data/atualizacoes.md](../data/atualizacoes.md) |
| Licença | MIT para o código e CC BY 4.0 para os textos ([D060](decisoes.md#d060-licença-mit-para-o-código-e-cc-by-40-para-os-textos)) |
| **API** | **Não feita.** Fica para uma versão futura, sem data prevista |

Fora do escopo, por decisão: ranking entre os senadores ([D051](decisoes.md#d051-sem-ranking-entre-os-senadores)) e canal para reportar erro ([D053](decisoes.md#d053-sem-canal-para-reportar-erro-nem-registro-de-correções)).

## Teste final (04/12/2026)

Com os dados de 03/12/2026, todas as etapas do `testar.sh` passaram com 0 erros: lint, 464 testes do pipeline, tipos e 79 testes do site, `npm audit`, build, links dos documentos, privacidade, HTML, manifesto, sentido inverso, brutos, banco, repetibilidade, permissões do banco, `paginas.mjs` (1.106 aberturas nas sete larguras, 157 páginas comparadas com os dados) e `fluxos.mjs` (10.341 verificações). Mutações: 1.013 de 1.013 acusadas. A leitura do portal (P05) rodou ao vivo em 04/12: 81 páginas, 617 de 617 mutações acusadas. **Publicado pela rotina em 04/12/2026, às 12h56, com os dados do dia:** todas as conferências da rotina com 0 erros, a leitura do portal com as 81 páginas e 0 divergências, e 1.611 de 1.611 mutações acusadas ([data/relatorio-da-prova.md](../data/relatorio-da-prova.md)). **Lighthouse no site publicado: 100 em desempenho, acessibilidade, boas práticas e busca, nas cinco páginas, no celular e no computador** ([testes.md](testes.md#9-versão-1-publicada-04122026-dados-de-0412)).

## Pendências abertas em 31/12/2026 (para quem continuar)

Apague esta seção quando todas estiverem resolvidas.

2. **Troca de legislatura, antes de 01/02/2027:** planejar o freio da equipe, do contato, do perfil e da moradia e a guarda da carga, com até 54 senadores novos ([D067](decisoes.md#d067-a-virada-do-ano-e-a-troca-de-legislatura)). Em 01/01/2027, um senador que ainda só constava na lista legislativa (6021) não tinha o link de subsídios nem em 2027 nem em 2026; quando entrar no escopo, uma falha assim conta no freio ([D068](decisoes.md#d068-link-de-subsídios-na-virada-do-ano)).
3. **Horário da rotina:** observar até 05/01 se a linha do dia em [data/atualizacoes.md](../data/atualizacoes.md) sai perto das 4h10 e se o arquivo do Senado continua saindo antes das 3h ([D066](decisoes.md#d066-despertador-da-rotina-diária-na-cloudflare)).
4. **Frases fixas sobre 2026** em `web/src/lib/divergencias.ts`: rever em janeiro se continuam corretas.
5. **Segurança no GitHub:** a `main` não tem proteção, e a busca de segredos, o bloqueio no push e o Dependabot estão desligados. Ao proteger a `main`, o robô precisa continuar gravando nela.
6. **Pillow 13.0.0:** há um aviso moderado (GHSA-rr9w-vmjp-9cg9) numa função que o projeto não usa (`ImageMath`), e não havia versão nova em 31/12.
7. **Prints das divergências:** refeitos em 31/12/2026. A segunda revisão dos documentos foi feita em 31/12, depois do release; o histórico das verificações ficou como registro, sem conferência nova.
8. **Um dado secundário trava o site todo:** em 01/01/2027 a falha só do salário barrou também a publicação da verba ([D058](decisoes.md#d058-freio-do-salário-por-causa-da-falha-e-guarda-antes-de-gravar), [D068](decisoes.md#d068-link-de-subsídios-na-virada-do-ano)). Rever depois de fevereiro se a guarda deve continuar barrando tudo; qualquer mudança altera regra do projeto e pede decisão.

**Resolvida em 01/01/2027:** a primeira rotina de 2027 falhou duas vezes porque a página de 2027 abria sem o link de subsídios; com a correção ([D068](decisoes.md#d068-link-de-subsídios-na-virada-do-ano)), publicou às 19h17. No ano novo, o Senado ainda não tinha verba de 2027, e a página mensal de moradia ainda não tinha meses.

**Resolvida em 31/12:** as 6 diferenças na verba entre o site e o portal (P05, 28 e 29/12). A rotina rodava antes de o Senado gerar o arquivo do dia; em 30 e 31/12 o P05 passou com 0 diferenças.

## Como o projeto segue sozinho

- **Todo dia, às 3h43** (o despertador da Cloudflare pede a execução; o GitHub tem dois horários de reserva, que atrasam horas e não fazem nada se o dia já foi publicado): a rotina baixa os dados, verifica, grava no banco, gera o site, confere e publica. Se algo falha, nada é publicado e o site continua com os dados do dia anterior (falha fechada); a linha do dia em `data/atualizacoes.md` diz em que etapa parou.
- **Quem sai do mandato sai do site, e quem entra aparece**, pela lista oficial do Senado (D026), sem mexer no código.
- **A virada do ano é automática:** o site mostra o ano atual e o anterior ([D048](decisoes.md#d048-só-o-ano-atual-e-o-anterior-com-troca-de-ano-na-página-do-senador)), e as conferências leem o ano dos próprios dados.
- **Casos que o Senado resolve sozinho, acompanhados pela rotina:** nos dados de 31/12/2026, a moradia de 4 senadores está pendente, a equipe de 3 gabinetes e o salário de 3 senadores ficam ocultos, e 1 telefone diverge. O dado fica de fora só para quem não passou. Os números de cada dia estão na página "Verificações" do site.

## Para quem quiser continuar

**A chave do despertador vence em 28/12/2027** ([agendador/](../agendador/README.md)).

Leia o [AGENTS.md](../AGENTS.md), o [README.md](../README.md) e o [prova.md](prova.md). Os dados locais (`data/raw/`, `data/limpo/`, `web/dados/`, `web/out/`, `web/public/fotos/`) **não vão para o git**: refaça-os com o pipeline ([Como rodar tudo, do zero](#como-rodar-tudo-do-zero)). Antes de mexer em qualquer coisa, rode `sh ferramentas/conferencia/testar.sh`.

**Cuidados que continuam valendo:**

- **Nunca contorne um controle de bot do Senado.** A consulta de remuneração exige reCAPTCHA (o salário fica com fonte única, [prova.md](prova.md#salário-caminhos-legítimos)) e o host `www6g` pode mostrar "Verificando sua conexão". Se aparecer um desafio, pare e avise.
- **Carga e Neon:** qualquer carga à mão segue a D043 (ensaio primeiro, depois `--apply`). Coleta, limpeza e verificações precisam ser do **mesmo dia**.
- **Conferir duas vezes:** um teste que passa de primeira pode estar vazio. Estrague o dado de propósito e exija que o teste acuse.
- **No Mac, a tela não pode apagar durante o teste:** com ela apagada, o Chrome deixa de desenhar as páginas. O `testar.sh` já mantém a tela acesa.
- **Regras do projeto:** commits em português, um assunto por commit e sem linha de autoria de IA; o que não foi verificado é escrito como "não verificado".

## Mudança de 23/11/2026: só o ano atual e o anterior

Pela [D048](decisoes.md#d048-só-o-ano-atual-e-o-anterior-com-troca-de-ano-na-página-do-senador), o pipeline passou a coletar, limpar e verificar só o ano atual e o anterior, e a página do senador ganhou o botão para trocar de ano (a verba, os fornecedores e, pela [D049](decisoes.md#d049-moradia-do-ano-anterior-com-três-fontes), a moradia mudam; salário, equipe e contato só existem no ano dos dados). **Os números dos documentos que falam de "2008 a 2026" (154 mil despesas, 19 anos, 1.539 consultas, R$ 213 milhões) são da medição de 18/11/2026 e deixaram de valer para a execução diária.**

## Como rodar tudo, do zero

Detalhes em [pipeline/README.md](../pipeline/README.md#rodar-tudo-na-ordem). Em resumo, de dentro de `pipeline/`, nesta ordem e **no mesmo dia**:

1. `coleta` (baixa as despesas do ano atual e do anterior e a lista de senadores)
2. `limpeza` (valida, limpa e grava o banco SQLite local)
3. `verificacao`, `equipe`, `moradia`, `contato`, `salario` e `perfil`
4. `fotos` (as cópias reduzidas das fotos que o site usa, [D047](decisoes.md#d047-cópias-reduzidas-das-fotos-oficiais-com-pillow))
5. Para o banco na nuvem (precisa do `.env`): `papeis` (só na primeira vez), `migrar` e `carga`, cada um **primeiro em ensaio** e depois com `--apply`

Uma execução completa, feita em 18/11/2026 numa pasta vazia, **reproduziu todos os números da medição daquele dia**. Ocupava 68 MB de dados brutos e 34 MB no banco local, com 19 anos. **Com dois anos (23/11/2026): 17 MB de dados brutos e 9 MB no banco local.**

## O que estava provado em 03/12/2026

Com só o ano atual e o anterior ([D048](decisoes.md#d048-só-o-ano-atual-e-o-anterior-com-troca-de-ano-na-página-do-senador)) e a moradia dos dois anos ([D049](decisoes.md#d049-moradia-do-ano-anterior-com-três-fontes)). São 81 senadores em exercício: 70 titulares e 11 suplentes. O que mudou desde 30/11 está em [verificacoes.md](verificacoes.md#recarga-de-03122026).

| Verificação | Resultado | Aparece no site para |
|---|---|---|
| Cota de 2026 | 73 idênticos e 7 explicados | 80 |
| Cota de 2025 | 67 idênticos e 6 explicados | 73 |
| Equipe do gabinete | 80 idênticos, 1 sem explicação | 80 |
| Moradia de 2026 | 77 idênticos, 1 explicado, 3 pendentes | 78 |
| Moradia de 2025 | 80 idênticos, 1 explicado (três fontes) | 81, mas só abre a página de 2025 de quem tem a verba de 2025 |
| Endereço do gabinete | 81 idênticos | 81 |
| Telefones | 66 idênticos e 15 explicados | 81 |
| E-mail | 81 idênticos (2 sem e-mail nas duas fontes) | 79 |
| Salário (folha de novembro) | 77 passam nas cinco provas; 4 sem explicação, nenhum conta para o freio (D058) | 77 |
| Foto e mandato | 81 idênticos em cada um | 81 |

## O que foi provado (18/11/2026, registro histórico)

| Verificação | Resultado | Aparece no site para |
|---|---|---|
| Cota, 2010 a 2026 (medição de 18/11, registro histórico) | Nenhuma divergência sem explicação (2026: 73 idênticos e 7 explicados) | Hoje só 2025 e 2026 (23/11: 2025, 67 + 5 explicados; 2026, 72 + 7) |
| Cota, 2008 e 2009 | 5 senadores sem explicação em cada ano | **Não aparece** |
| Equipe do gabinete | 80 de 81 idênticos, 1 sem explicação | 80 |
| Moradia | 76 idênticos, 1 explicado, 4 pendentes, 0 sem explicação | 77 |
| Endereço do gabinete | 81 idênticos | 81 |
| Telefones | 66 idênticos e 15 explicados | 81 |
| E-mail | 81 idênticos (2 senadores sem e-mail nas duas fontes) | 79 |
| Salário | 79 de 81 passam em cinco provas; 2 sem explicação | 79 |
| Perfil (foto e mandato), 23/11 | 81 idênticos em cada campo | 81 |

Os números da cota são os de 2026 contra o resumo do Senado **do mesmo dia**. Os dados totais de 18/11: 81 senadores em exercício, 154.298 despesas de 2008 a 2026, R$ 213 milhões. **Em 30/11/2026, com só 2025 e 2026: 38.745 despesas e R$ 61,6 milhões.**

## As decisões de 18 a 30/11/2026

| Decisão | Em uma linha |
|---|---|
| [D033](decisoes.md#d033-coleta-local-que-só-grava-quem-está-em-exercício) | A coleta só grava quem está em exercício, não sobrescreve e para se o Senado mudar o formato |
| [D034](decisoes.md#d034-limpeza-com-validação-em-sqlite-local-sem-nome-nem-documento-de-pessoa-física) | Limpeza com Pandera, valores em centavos, pessoa física sem nome e documento; formato local SQLite |
| [D035](decisoes.md#d035-verificação-automática-da-cota-por-categoria-na-mesma-foto-dos-dados) | Cota por categoria contra o resumo, só se tudo for do mesmo dia |
| [D036](decisoes.md#d036-verificação-automática-da-equipe-do-gabinete-por-vínculo) | Equipe por gabinete e vínculo, sem guardar nomes |
| [D037](decisoes.md#d037-exibição-por-tipo-de-dado-e-freio-de-segurança) | Dado que compara é tudo ou nada; dado descritivo aparece para quem foi provado, com freio de 5% |
| [D038](decisoes.md#d038-documento-público-de-divergências-com-prova-em-imagem) | Divergências do Senado publicadas com prova em imagem |
| [D039](decisoes.md#d039-verificação-automática-da-moradia-mês-a-mês) | Moradia com quatro fontes; "pendente" separado de "sem explicação" |
| [D040](decisoes.md#d040-verificação-automática-do-contato-do-gabinete) | Contato campo a campo, com freio por campo |
| [D041](decisoes.md#d041-verificação-automática-do-salário-pela-identidade-do-senador) | Salário ligado pela identidade do senador, em cinco provas |
| [D042](decisoes.md#d042-banco-no-neon-só-dados-agregados-dois-esquemas-e-carga-repetível) | Banco no Neon: só dados agregados, esquemas `publico` e `interno`, três papéis de menor privilégio (19/11) |
| [D043](decisoes.md#d043-migrações-em-sql-puro-driver-psycopg-e-carga-que-ensaia-antes-de-gravar) | Migrações em SQL puro, driver psycopg e carga que ensaia antes de gravar (19/11) |
| [D044](decisoes.md#d044-site-antes-da-api-com-dados-em-arquivos-json-gerados-do-esquema-público) | Site antes da API, com dados em arquivos JSON gerados do esquema `publico` (19/11) |
| [D045](decisoes.md#d045-foto-e-mandato-do-senador-com-o-endereço-oficial-do-senado-e-verificação-entre-duas-listas) | Foto e mandato do senador: endereço oficial do Senado, com crédito, e verificação entre duas listas (19/11) |
| [D046](decisoes.md#d046-site-em-nextjs-16-com-exportação-estática-fontes-hospedadas-e-testes-com-vitest) | Site em Next.js 16 com exportação estática, fontes hospedadas, testes com Vitest e, em 20/11, a revisão da home, do perfil e dos textos |
| [D047](decisoes.md#d047-cópias-reduzidas-das-fotos-oficiais-com-pillow) | Cópias reduzidas das fotos em WebP, de 23 MB para 3,4 MB, com Pillow (23/11) |
| [D048](decisoes.md#d048-só-o-ano-atual-e-o-anterior-com-troca-de-ano-na-página-do-senador) | Só o ano atual e o anterior, com botão para trocar de ano no perfil (23/11) |
| [D049](decisoes.md#d049-moradia-do-ano-anterior-com-três-fontes) | Moradia do ano anterior com três fontes (23/11) |
| [D050](decisoes.md#d050-comparação-de-dois-senadores-lado-a-lado) | Comparação de dois senadores (24/11), revista em 30/11: os dois anos e linguagem simples |
| [D051](decisoes.md#d051-sem-ranking-entre-os-senadores) | Sem ranking entre os senadores (30/11) |
| [D052](decisoes.md#d052-página-sobre-os-dados-frases-do-senado-onde-existem) | Página "Sobre os dados", com as frases do Senado onde existem (30/11) |
| [D053](decisoes.md#d053-sem-canal-para-reportar-erro-nem-registro-de-correções) | Sem canal para reportar erro nem registro de correções (30/11) |
| [D054](decisoes.md#d054-rodapé-com-a-autoria-e-os-perfis-do-mantenedor) | Rodapé com a autoria, o LinkedIn e o GitHub (30/11) |
| [D055](decisoes.md#d055-seta-de-voltar-no-perfil-e-na-comparação) | Seta de voltar no perfil e na comparação; sai o botão "Voltar ao perfil" (30/11) |
| [D056](decisoes.md#d056-teste-completo-antes-de-publicar) | Teste completo antes de publicar: roteiro, varreduras e parte manual (30/11) |
| [D057](decisoes.md#d057-prova-dos-dados-promessas-escritas-primeiro-e-um-teste-para-cada-uma) | Prova dos dados: promessas escritas primeiro e um teste para cada uma, com o teste sabendo falhar (01/12) |

## O que aprendemos

- **Os dados agregados cabem com folga.** O banco inteiro ocupa **20 MB** no PostgreSQL da Neon (17 tabelas na época; 18 desde a migração 003), contra 34 MB do SQLite com as despesas linha a linha, e o plano gratuito dá 1 GB.
- **Ensaiar antes de gravar compensa.** O ensaio numa branch e a repetição dos comandos (que não acharam nada pendente nem mudaram as contagens) deram segurança para aplicar na produção, onde a primeira carga saiu com o mesmo resultado.
- **Comparar bases de dias diferentes gera divergência falsa.** A primeira conferência da cota estava errada por isso. Hoje a verificação se recusa a rodar se as bases não forem do mesmo dia.
- **Falhar fechado funciona.** Um endereço de página sem o ano fez 81 senadores caírem em "sem explicação" e **nenhum contato foi exibido**, em vez de um dado errado aparecer.
- **O Senado mostra números diferentes em publicações do próprio Senado.** Isso virou o documento [divergencias-nos-dados-do-senado.md](divergencias-nos-dados-do-senado.md), com 11 imagens de prova. Um dos casos (a equipe do gabinete de um senador) foi visto também na API e pode ser corrigido a qualquer momento.
- **Tudo ou nada era rígido demais para dado descritivo.** Um gabinete que não bate escondia a equipe dos 81. A D037 separou os dois tipos de dado.
- **Testar a página real encontra o que o código não mostra.** A rolagem suave global fazia a página do senador abrir cortada vindo da home e a volta passar pelo topo; um clique na marca refazia a página e sorteava outras fotos. Só apareceram medindo a posição da rolagem e das fotos no navegador.
- **Conferir o dado antes de escrever o texto.** O aviso de que a remuneração básica "não é o total antes dos descontos" vinha de uma regra geral; olhando a folha de outubro, em 75 de 80 linhas o líquido é o salário-base menos previdência e imposto de renda. O texto foi corrigido (veja a D046).
- **Um total do Senado inteiro não é o que parece.** A planilha de execução orçamentária traz R$ 5,28 bilhões pagos em 2024, mas cerca de 83% é pessoal e aposentadorias; o "senadômetro" e o destaque de quem mais usou a verba foram estudados e descartados (D046).
- **Um sinal de bot é um limite, e não um obstáculo.** A consulta de remuneração do portal exige reCAPTCHA. Não foi contornada, e o salário ficou com fonte única. Em 01/12 apareceu um segundo, a "Verificando sua conexão" do host das páginas de transparência: também não foi contornada.
- **Um teste que nunca falha pode estar vazio.** A conferência da tela passou de primeira nos 154 perfis; só depois de estragar o dado de propósito em cada um (909 casos, todos acusados) dá para confiar nela. Os alarmes falsos do dia (nomes com espaços duplos, um nome da API com espaço no fim, uma foto mais larga que 4 por 5) foram erro do script, e a regra foi corrigida em vez de afrouxada.
- **A varredura completa acha o que a amostra não acha.** Só ao abrir as 158 páginas em sete larguras apareceu o perfil que alargava a 320 pontos, por um nome de empresa de 25 caracteres sem espaço.
- **"O mês mais recente que tem linhas" não é "a folha do mês".** Em 01/12 a API já trazia a folha de dezembro com 10.191 linhas, todas suplementares (a do 13º): a verificação teria escondido o salário dos 81. A escolha do mês passou a exigir uma folha normal.
- **O Senado paga à parte e mexe em mês já publicado.** Em 28/12 o 13º em folha suplementar zerou o salário na verificação e a guarda barrou a carga; a folha de novembro também tinha ganhado suplementares de diárias. A regra passou a olhar o que a suplementar traz ([D065](decisoes.md#d065-folha-suplementar-de-13º-e-diárias-não-esconde-o-salário)).

## Limites conhecidos

Não são tarefas abertas: são limites da versão 1, escritos para ninguém ser surpreendido. **A única parte do plano não feita é a API.**

**Casos que só o Senado explica, ou que se resolvem sozinhos** (o dado fica de fora só para quem não passou, e a rotina diária confere de novo todo dia):

- **Equipe, 1 gabinete (03/12/2026):** Camilo Santana (o resumo traz 1 efetivo que a lista de servidores não tem). Fabiano Contarato e Marcio Bittar, de 30/11, voltaram a conferir.
- **Moradia, 3 pendentes (03/12/2026; os mesmos com os dados de 04/12):** Esperidião Amin, Flávio Arns e Sargento Reginauro. Em 30/11 eram 5, e a causa provável era a página mensal ir só até outubro. **Investigado em 04/12/2026, com os dados brutos de 03/12:**
  - Para os três, três fontes concordam que **usaram o auxílio-moradia**: o resumo da API ("Utilizou"), a tela do portal ("Utilizou", em 11, 7 e 3 meses) e a página mensal (auxílio em novembro de 2026). Só a lista do mês da API (`/senadores/auxilio-moradia-imoveis-funcionais`, que diz quem usa **agora**, em dezembro) diz que não usam nenhum benefício.
  - **A diferença é só no auxílio-moradia.** Na página mensal, 4 senadores usaram o auxílio em novembro (os três e Renzo Braz); a lista de dezembro marca o auxílio só para Renzo Braz, o mais recente deles (desde outubro). No imóvel funcional, a lista e a página mensal concordam (62 na página em novembro, 63 na lista).
  - **Causa: não verificada.** Há duas leituras possíveis, e os dados públicos de hoje não separam uma da outra: (a) os três deixaram de receber o auxílio em dezembro, e a lista está à frente da página mensal; (b) a lista do mês não registra o auxílio de quem o recebe há mais tempo. A regra atual (pendente, o dado fica de fora só para os três) já trata os dois casos sem mostrar nada errado.
  - **Como saber:** quando a página mensal publicar dezembro de 2026 (começo de janeiro), se ela disser "Não utilizou" para os três, vale a leitura (a), e a verificação passa sozinha; se disser "Utilizou", vale a (b), e a lista do mês deixa de ser uma fonte confiável para o auxílio. Os números são de uma coleta; a investigação não baixou nada de novo do Senado.
- **Salário, 3 de fora (28/12/2026, folha de dezembro):** um com outros valores na folha suplementar, um com valor não positivo na folha normal e um que o portal informa como desligado ([D065](decisoes.md#d065-folha-suplementar-de-13º-e-diárias-não-esconde-o-salário)). O salário aparece para 78 de 81.
- **Situação em 31/12/2026 (publicada no site):** salário para 78 de 81, equipe para 78, moradia de 2026 para 77 (4 pendentes) e telefones para 80. Os três itens acima são o registro das datas em que foram investigados; os casos de hoje não foram investigados um a um.
- **Equipe e salário de 2025:** ficam de fora. As provas atuais não passam para o ano anterior ([D049](decisoes.md#d049-moradia-do-ano-anterior-com-três-fontes)).
- **Anos de 2008 a 2024:** deixaram de ser processados ([D048](decisoes.md#d048-só-o-ano-atual-e-o-anterior-com-troca-de-ano-na-página-do-senador)); as medições antigas ficam como registro histórico.

**Limites da versão 1:**

- **O que não foi verificado:** Safari, Firefox e um celular de verdade (o celular foi simulado no navegador, em 320, 375 e 430 pontos). O roteiro manual M1 a M13 fica em [testes.md](testes.md) para quem quiser fazê-lo; só o M10 foi feito (03/12/2026).
- **Ordem da rotina diária:** a carga grava no Neon antes das conferências (`brutos.py` e `dados.py` comparam o banco com o que foi baixado no dia, por isso vêm depois). Se uma conferência falha, nada é publicado, mas o banco fica com os dados novos e o site com os anteriores até a próxima execução que passar. O site, que é o que o cidadão vê, nunca mostra um dado que não passou.
- **Prints do documento de divergências:** são de 31/12/2026, entre 16h e 16h21, e **não se atualizam sozinhos**; para refazer, use [ferramentas/provas/](../ferramentas/README.md#provas-refazer-as-imagens-da-página-verificações) e confira os números do texto à mão.
- **Limites dos planos gratuitos:** os da Neon foram reconfirmados em 19/11/2026, os do Cloudflare Pages em 30/11 e 03/12, e os do GitHub Actions em 03/12/2026, nas páginas oficiais. A rotina usa uma fração de cada um.
- **A prova mostra consistência, não é auditoria:** o site mostra o que o Senado publica, e não diz se o Senado está certo (P10).

## O banco no Neon (feito em 19/11/2026)

Etapa 3 da ordem de construção, concluída: o projeto `senadados` na Neon (plano gratuito, `aws-us-east-2`, PostgreSQL 18) tem os esquemas `publico` e `interno`, os papéis `sd_carga` (escreve) e `sd_leitura` (só lê o `publico`), as migrações 001 e 002 e os dados provados de 18/11/2026. As decisões estão na [D042](decisoes.md#d042-banco-no-neon-só-dados-agregados-dois-esquemas-e-carga-repetível) e na [D043](decisoes.md#d043-migrações-em-sql-puro-driver-psycopg-e-carga-que-ensaia-antes-de-gravar); o que foi conferido na produção (permissões, soma das despesas igual à do SQLite, 20 MB) está na D043.

## Ordem de construção do site (concluída)

O site vem antes da API ([D044](decisoes.md#d044-site-antes-da-api-com-dados-em-arquivos-json-gerados-do-esquema-público)). A ordem:

1. **Contrato dos dados e exportador** (**feito em 19/11/2026**, ensaiado numa branch e depois rodado contra a produção): arquivos JSON gerados do esquema `publico` com o papel `sd_leitura`, um por senador, mais a lista, as verificações e os metadados ([contrato-dos-dados.md](contrato-dos-dados.md)). Os JSON não vão para o git. A migração 003 já foi aplicada na produção e os dados recarregados (19/11/2026).
2. **Esqueleto do site** em `web/` (**feito em 19/11/2026**: Next.js, TypeScript, exportação estática, identidade da D029, com um `README.md` curto).
3. **Primeira página real** (**feita em 19/11/2026**): o perfil do senador, lendo o JSON do passo 1.
4. **Home** (**feita em 20/11/2026**): abertura, "Como funciona", busca e filtros, e a lista com foto e selos. Perfil e home foram refeitos em 20/11 com textos em linguagem simples.
5. **Foto e mandato** (**feito em 23/11/2026**, [D045](decisoes.md#d045-foto-e-mandato-do-senador-com-o-endereço-oficial-do-senado-e-verificação-entre-duas-listas)): verificação "perfil", migração 004, carga, exportador e o site (foto na lista e no perfil, mandato no cartão).
6. **Página "Verificações"** (**feita em 23/11/2026**): a tabela de conferências, os motivos, a frase fixa e a seção de divergências com prints (hoje 3 casos; o documento guarda também os 2 de anos que o site deixou de usar).
7. **Regra de dois anos e moradia de 2025** (**feitas em 23/11/2026**, [D048](decisoes.md#d048-só-o-ano-atual-e-o-anterior-com-troca-de-ano-na-página-do-senador) e [D049](decisoes.md#d049-moradia-do-ano-anterior-com-três-fontes)): o perfil ganhou o botão para trocar de ano.
8. **Comparação de dois senadores** (**feita em 24/11/2026**, [D050](decisoes.md#d050-comparação-de-dois-senadores-lado-a-lado)): `/comparar/`, lado a lado, com busca, link da escolha, barra fixa com os dois e botão no perfil.
9. **Página "Sobre os dados"** (**feita em 30/11/2026**, [D052](decisoes.md#d052-página-sobre-os-dados-frases-do-senado-onde-existem)): de onde vêm os dados, o que as palavras significam, o que o site não faz, como pesquisar e como citar.
10. **Sem ranking** ([D051](decisoes.md#d051-sem-ranking-entre-os-senadores)) **e sem canal para reportar erro** ([D053](decisoes.md#d053-sem-canal-para-reportar-erro-nem-registro-de-correções)), desde 30/11/2026.
11. **Feitos:** teste completo ([testes.md](testes.md)), publicação no Cloudflare Pages (03/12/2026), rotina diária (04/12/2026) e prova dos dados (04/12/2026). **A API ficou para uma versão futura, sem data prevista.**

**A atualização diária** está ligada desde 04/12/2026 ([D059](decisoes.md#d059-atualização-diária-no-github-actions-com-registro-no-git)): uma rotina do GitHub Actions que repete coleta, limpeza, verificações, carga, exportação, build, conferências e publicação, e grava uma linha em [`data/atualizacoes.md`](../data/atualizacoes.md) e o relatório da prova em [`data/relatorio-da-prova.md`](../data/relatorio-da-prova.md). Se um dia a API for feita, a hospedagem dela ainda precisa ser decidida (a D004 escolheu a Render, com os limites lidos em 19/11/2026, que precisariam ser relidos).

## Registro dos commits de 18/11/2026

A branch `feat/pipeline-coleta`, a partir da `main` (o histórico do git tem os detalhes e os hashes):

| Título do commit | O quê |
|---|---|
| `feat(pipeline): adiciona coleta das despesas e da lista de senadores` | Coleta |
| `docs: corrige números da cota e registra a lição da mesma foto dos dados` | Correção dos números da cota |
| `feat(pipeline): valida e limpa as despesas e grava um banco SQLite local` | Validação, limpeza e banco local |
| `feat(pipeline): verifica a cota por categoria contra o resumo do Senado` | Verificação da cota |
| `refactor(pipeline): consolida constantes e trava coleta inconsistente` | Constantes em um lugar só e trava da coleta |
| `feat(pipeline): verifica a equipe do gabinete e exibe por tipo de dado` | Equipe e regra de exibição |
| `docs: publica divergências dos dados do Senado com prova em imagem` | Documento de divergências |
| `feat(pipeline): verifica a moradia mês a mês com quatro fontes do Senado` | Moradia |
| `feat(pipeline): verifica o contato do gabinete campo a campo` | Contato |
| `feat(pipeline): verifica o salário pela identidade do senador` | Salário |
| `refactor(pipeline): junta constantes e a conferência da mesma foto` | Revisão geral: código |
| `docs: documenta o dia e atualiza o que ficou para trás` | Revisão geral: documentos e este arquivo |

## Registro dos commits de 19/11/2026

A branch `feat/banco-neon`, a partir da `main`:

| Título do commit | O quê |
|---|---|
| `docs: registra o desenho do banco no Neon (D042)` | Desenho do banco |
| `docs: aceita a D042 e registra a criação do projeto no Neon` | Decisão aceita e projeto criado |
| `feat(pipeline): adiciona migrações e carga dos dados no banco do Neon` | Migrações, executor e carga |
| `feat(pipeline): cria os papéis do banco e ensaia tudo numa branch da Neon` | Papéis e ensaio ponta a ponta |
| `docs: registra a aplicação do banco na produção do Neon` | Banco aplicado na produção |
| `docs: atualiza os documentos depois do banco no ar` | Revisão geral dos documentos |

Na branch `docs/site-primeiro`, a partir da `main` depois do PR #2:

| Título do commit | O quê |
|---|---|
| `docs: registra que o site vem antes da API (D044)` | Nova ordem de construção |
| `docs: define o contrato dos dados do site e a foto do senador (D045)` | Contrato em rascunho e decisão da foto e do mandato |
| `feat(pipeline): adiciona o exportador dos dados do site` | Migração 003, ajuste da carga e exportador (branch `feat/exportador-site`) |

Na branch `feat/site-perfil`, a partir da `feat/exportador-site`:

| Título do commit | O quê |
|---|---|
| `feat(web): adiciona o site com o perfil do senador (D046)` | Esqueleto do site, perfil com dados reais e lista provisória |
| `feat(web): adiciona a home com busca e a foto oficial` | Home, cartões de mesma altura e suporte à foto (branch `feat/site-home`) |
| `feat(web): dá estilo aos selos de partido e UF e aumenta as fotos` | Selos e retratos maiores na lista |

Na branch `feat/site-revisao`, a partir da `feat/site-home` (20/11/2026):

| Título do commit | O quê |
|---|---|
| `feat(web): adiciona o partido sem sigla, o uso curto e as datas coladas` | Funções de apresentação com testes (21 no total) |
| `feat(web): refaz a home, fixa o cabeçalho e remove o rodapé` | Abertura com retratos sorteados, "Como funciona", busca, cabeçalho fixo sem menu; rodapé removido |
| `feat(web): refaz o perfil do senador e os textos das guias` | Cartão único da foto e dos dados, resumo de seis cartões, guias fechadas e textos em linguagem simples |
| `refactor(web): remove a leitura das verificações, que nenhuma tela usa` | Código sem uso |
| `docs: registra a revisão do site e atualiza os documentos` | D046 e demais documentos |

## Registro dos commits de 23/11/2026

Três pull requests, cada um a partir da `main` do anterior:

| PR e branch | O quê |
|---|---|
| #6, `fix/uso-texto-um-mes` | Concordância de "Usou no mês" e o texto do contrato sobre o salário-base |
| #7, `feat/perfil-foto-mandato` | `feat(pipeline): verifica a foto e o mandato do senador (D045)`; `feat(web): mostra mandato e foto na lista e libera a imagem na CSP`; `feat(pipeline): reduz as fotos para o site carregar mais rápido (D047)`; `docs: registra foto, mandato, CSP, cópias das fotos e a recarga de 23/11` |
| #8, `feat/pagina-verificacoes` | `docs: refaz as imagens de prova com a captura de 23/11/2026`; `feat(pipeline): processa só o ano atual e o anterior (D048)`; `feat(pipeline): confere a moradia do ano anterior (3 fontes, D049)`; `feat(web): página Verificações, troca de ano e moradia por ano`; `docs: registra dois anos, a moradia de 2025 e a revisão geral` |

## Registro dos commits de 30/11/2026

Na branch `feat/web-comparar`, depois do commit que criou a comparação:

| Título do commit | O quê |
|---|---|
| `data(pipeline): retira o CPF dos nomes de empresa (D008)` | Limpeza, exportação e testes contra CPF no nome |
| `feat(web): revisa a comparação de dois senadores (D050)` | Os dois anos, volta ao perfil, cor, layout no celular e linguagem |
| `fix(web): distingue empresas de mesmo nome pelo CNPJ` | Linhas identificadas pelo CNPJ no perfil e na comparação |
| `feat(web): leva os retratos da home ao perfil` | Fotos clicáveis e o mesmo sorteio ao voltar |
| `fix(web): ajusta o perfil e o toque no celular` | Troca de ano sem pular, cartão que cabe na tela e sem efeito de toque |
| `docs: refaz as imagens de prova com a captura de 30/11/2026` | Prints novos e os números dos casos |
| `docs: registra a recarga de 30/11 e atualiza o que ficou para trás` | Dados de 30/11, README e documentos revistos |

No pull request #12, na mesma branch, depois do #11:

| Título do commit | O quê |
|---|---|
| `docs: retira o ranking do projeto (D051)` | Fim do ranking e da posição entre os senadores |
| `feat(web): adiciona a página Sobre os dados (D052)` | A página, os links para ela e os documentos |

Depois do pull request #12:

| Título do commit | O quê |
|---|---|
| `docs: retira o canal de erro e revisa os documentos antes de publicar` | D053, fontes citadas na página "Sobre os dados" e estados atualizados |

Depois do pull request #13:

| Título do commit | O quê |
|---|---|
| `docs: registra a escolha do Cloudflare Pages antes de publicar` | D003 revista, com os limites lidos nas páginas oficiais |
| `fix(web): para os atalhos logo abaixo do cabeçalho` | Atalhos de "Sobre os dados" e botões "Entender" |
| `feat(web): adiciona o botão Voltar em Sobre os dados e Verificações` | Volta ao perfil de origem ou à página inicial |

Depois do pull request #14:

| Título do commit | O quê |
|---|---|
| `fix(web): ajusta o "Limpar filtros" e os endereços longos no celular` | Botão centralizado e "Verificações" sem estourar a largura |
| `feat(web): adiciona o rodapé com a autoria e os perfis (D054)` | Nome, LinkedIn e GitHub no fim de todas as páginas |

Depois do pull request #15:

| Título do commit | O quê |
|---|---|
| `feat(web): adiciona a seta de voltar no perfil e na comparação (D055)` | A seta, a volta no mesmo ponto e o fim do "Voltar ao perfil" |
| `fix(web): deixa o selo do partido igual ao da UF na página inicial` | Selos escuros na lista |
| `test: prepara o teste completo antes de publicar (D056)` | Roteiro, varreduras no navegador e checagem de privacidade |

Depois do pull request #16:

| Título do commit | O quê |
|---|---|
| `feat(web): adiciona os ícones do site e o manifest (D029)` | Ícones da aba, do iPhone e do Android |
| `fix(web): corrige a comparação e a abertura em telas estreitas` | Números sobrepostos, nomes cortados, títulos e toque |
| `test: acusa número sobreposto e corrige a moradia de 2025 nos fluxos` | O teste passa a ver o defeito e deixa de acusar o que é de propósito |

## Registro dos commits de 01/12/2026

Em quatro branches, juntadas à `main` no mesmo dia pelos pull requests #18 a #21:

| Branch | Título do commit | O quê |
|---|---|---|
| `fix/salario-folha-normal` | `fix(pipeline): escolhe a folha do mês mais recente que tem folha normal` | O mês da folha exige uma folha normal; 3 testes e a D041 atualizada |
| `fix/web-nome-sem-espacos` | `fix(web): deixa um nome sem espaços não alargar a página em telas estreitas` | `overflow-wrap: anywhere` na regra de quebra de linha |
| `docs/prova-dos-dados` | `docs: escreve a prova dos dados e registra a D057` | `prova.md` (promessas, manifesto, rascunho do README) e a D057 |
| `test/conferencia-dos-brutos` | `test: confere a verba e os fornecedores a partir das despesas brutas` | `brutos.py`: totais, meses, categorias e fornecedores contra as despesas brutas, e 17 mutações |
| `test/conferencia-dos-brutos` | `test: confere identidade, mandato, foto e contato a partir do que o Senado publicou` | Cadastro e contato; 34 mutações |
| `test/conferencia-dos-brutos` | `test: confere que cada foto do site é a foto oficial do próprio senador` | `--fotos-oficiais`: baixa as 81 fotos, uma por vez e em memória; 39 mutações |
| `test/conferencia-dos-brutos` | `test: confere na tela tudo o que o perfil mostra, sem tolerância` | `tela.mjs` e o `paginas.mjs`: 154 perfis, 28 mutações e 909 dados estragados de propósito |
| `test/conferencia-dos-brutos` | `docs: marca como resolvido o nome sem espaços que alargava o perfil em 320 pontos` | Situação do achado em `testes.md` |
| `test/conferencia-dos-brutos` | `docs: atualiza o andamento e os documentos com o trabalho de 01/12/2026` | Este registro, o README, o AGENTS, o `escopo.md`, o `testes.md`, o `verificacoes.md` e as correções do `prova.md` |

A `test/conferencia-dos-brutos` estava empilhada sobre a `docs/prova-dos-dados`; a ordem de junção foi #18, #19, #20 e #21 (com a base do #21 trocada para a `main`). Depois dela, a `main` passa nos 433 testes de Python, nos 79 do site, no `brutos.py` (9.960 campos, 34 mutações acusadas) e no `paginas.mjs` a 320 pontos (154 perfis, 0 erros).

## Registro dos commits de 03/12/2026

Na branch `data/freio-e-guarda`, ainda sem pull request:

| Título do commit | O quê |
|---|---|
| `data(pipeline): separa as falhas do salário por causa e guarda a carga` | A D058: o freio do salário conta só os prováveis defeitos, e a carga não grava se mais de 5% dos senadores que continuam perderiam um dado que está no ar (`--aceitar-queda` para gravar depois de conferir); as páginas do portal passam a ser pedidas 2 por vez (`PORTAL_WORKERS`). 31 testes novos (464 no total) e mutações acusadas |

**Rodado no mesmo dia**, com o OK do mantenedor: coleta, limpeza, verificações, carga em ensaio e depois gravada na Neon (dados de 03/12/2026). O registro está em [verificacoes.md](verificacoes.md#recarga-de-03122026).
| `docs: registra a recarga de 03/12/2026 com o freio por causa e a guarda` | Os números do dia em `verificacoes.md`, `andamento.md`, README e AGENTS |
| `docs: registra o site gerado com os dados de 03/12/2026 e as conferências` | Exportador, fotos e build refeitos; `dados.py`, `brutos.py`, `site.py`, `privacidade.py` e `paginas.mjs` (1.280 pontos) com 0 erros |

Na branch `ci/atualizacao-diaria`, a partir da `main` depois da publicação:

| Título do commit | O quê |
|---|---|
| `docs: registra o M9 e o "Copiar o link" como aprovados` | A última parte manual do teste, conferida pelo mantenedor no celular |
| `ci: adiciona a atualização diária no GitHub Actions` | A D059: a rotina das 7h17, o registro em `data/atualizacoes.md` e o `.github/README.md` com os segredos |
| `docs: registra a cópia de segredo para a área de transferência` | A exceção no AGENTS.md, a pedido do mantenedor, para criar os segredos sem que o valor apareça |
| `ci: confere a tela em duas larguras na rotina diária` | `paginas.mjs` em 320 e 1.280 pontos todo dia; as sete larguras ficam para quando o código muda |
| `ci: tira o gatilho de ensaio da branch da rotina diária` | O gatilho servia só para os dois ensaios de 04/12/2026, que passaram (17min45s e 6min29s) |

Antes, a branch `ci/teste-atualizacao` (sem merge, apagada em 04/12/2026 depois de cumprir o papel) rodou coleta, limpeza e verificações nos computadores do GitHub, sem segredos, em 3min19s, com os mesmos números do dia.

## Registro dos commits de 04/12/2026

Na branch `fix/conferencia-anos-dinamicos`:

| Título do commit | O quê |
|---|---|
| `fix(ci): tira os anos e o total de senadores fixos de dados.py` | `dados.py`, que roda na rotina diária, tinha 2025, 2026 e 81 senadores escritos no código. Em 01/01/2027 a rotina pararia todo dia, e também pararia se um senador entrasse ou saísse. Agora os anos vêm da data de referência dos dados (o ano e o anterior, D048) e o total, da lista oficial do mesmo dia (D026). Rodado com os dados de 03/12: 0 erros. Numa cópia, a virada para 2027 com o banco ainda em 2025 e 2026 e um senador a mais na lista foram acusados |

Na branch `chore/pendencias-de-04-12`, a partir da `fix/conferencia-anos-dinamicos` (as pendências da lista, menos a API):

| Título do commit | O quê |
|---|---|
| `refactor: formata o código Python com o ruff format` | Os 10 arquivos que reprovavam no `ruff format --check`; só formatação |
| `test: confere o salário líquido entre o banco e o JSON` | `dados.py` compara o bloco inteiro do salário: 77 de 77 |
| `test: confere o site no sentido inverso, da tela para os dados (P04)` | `reverso.py`: 154 páginas de senador, "Verificações" e a página inicial; 11 de 11 mutações |
| `test: confere que a limpeza e a exportação se repetem (P07)` | `repetir.py`: hash dos 95 arquivos brutos; limpeza e exportação iguais em duas rodadas |
| `test: confere que cada campo do site tem linha no manifesto (P01)` | `manifesto.py`: 70 campos; achou 3 campos exibidos que a tabela não citava |
| `test: confere a página inicial, Verificações e Sobre os dados na tela` | `outras.mjs`, chamado pelo `paginas.mjs`; 13 de 13 mutações |
| `fix(web): diz que a atualização dos dados é automática e diária` | "Sobre os dados" ainda dizia que a atualização era feita à mão |
| `docs: registra a investigação dos 3 pendentes da moradia` | A diferença é só no auxílio-moradia, na lista do mês; a página mensal de dezembro decide |
| `fix(web): mostra o crédito da foto também em telas de toque` | O crédito saiu do `title` e virou uma linha visível; o `paginas.mjs` o confere |
| `test: lê o portal do Senado e compara com o site (P05)` | `portal.py`, 1 página a cada 10 segundos; na rotina, depois da publicação, sem bloqueá-la |
| `docs: adiciona a licença MIT para o código e CC BY 4.0 para os textos` | A D060, com o OK do mantenedor |
| `test: confere a comparação de dois senadores sem tolerância` | `comparacao.mjs`, chamado pelo `fluxos.mjs`: cada metade de cada cartão nos dois anos; 13 de 13 mutações |
| `feat: publica o relatório da prova em data/ pela rotina diária` | `relatorio.py` e a D061: a rotina guarda a saída de cada conferência e grava `data/relatorio-da-prova.md` nos dias publicados; o `testar.sh` mantém a tela do Mac acesa |

**Teste completo em 04/12/2026** (`testar.sh` e a varredura e os fluxos refeitos com a tela acesa, dados de 03/12): todas as etapas passaram, 0 erros. `paginas.mjs`: 1.106 aberturas nas sete larguras, 157 páginas comparadas com os dados. `fluxos.mjs`: 10.341 verificações. Mutações: 1.013 de 1.013 acusadas (veja [data/relatorio-da-prova.md](../data/relatorio-da-prova.md)). Uma rodada anterior, com a tela do Mac apagando, deu 17 páginas sem resposta do Chrome e 12 falhas de "a marca subir ao topo", e nenhuma diferença de dado; com a tela acesa, 0. A leitura do portal não foi refeita: as páginas guardadas são da foto de 04/12, e o site local é de 03/12.

## Registro do encerramento da versão 1 (04/12/2026)

Na branch `chore/encerramento`, depois do merge dos pull requests #30 e #31:

| Título do commit | O quê |
|---|---|
| `feat(web): mostra um cartão com imagem ao compartilhar um link` | A D062: título, descrição e imagem de cada página ao compartilhar; a opção creme, escolhida numa página de teste local |
| `docs: refaz as imagens de prova em 04/12/2026` | As 11 imagens de novo, às 12h12; os cinco casos com os mesmos números de 03/12, conferidos à mão |
| `ci: agenda a rotina diária em UTC` | A execução agendada das 7h17 não aconteceu na primeira manhã; o horário passou a ser `17 10 * * *` em UTC |
| `test: confere que o que ficou de fora é contado em Verificações (P09)` | `fora.py`: a última promessa parcial da prova; 0 erros, 5 de 5 mutações |
| `docs: registra a entrega da versão 1 e reescreve o README` | Todos os documentos passam a descrever a versão entregue; só a API fica de fora, sem data |

Também em 04/12/2026: os 3 pendentes da moradia foram olhados de novo com os dados de 04/12 (os mesmos três; a página mensal de dezembro, no começo de janeiro, decide, e a rotina confere sozinha), e o piscar das fotos ao rolar foi dado como resolvido pelo mantenedor.

## Versão 1.1 (28 a 31/12/2026)

| O quê | Por quê |
|---|---|
| Folha suplementar só com 13º, diárias e descontos não esconde o salário ([D065](decisoes.md#d065-folha-suplementar-de-13º-e-diárias-não-esconde-o-salário)) | O 13º zerou o salário na verificação, e a guarda barrou a atualização de 28/12 |
| Texto do salário diz o que entra, e corrige a frase sobre auxílios | A tela precisa dizer o que o número cobre |
| Imagens de prova refeitas em 28/12, às 16h10, com os números do dia | Os casos 1 e 4 mudaram desde 04/12 |
| Despertador na Cloudflare ([D066](decisoes.md#d066-despertador-da-rotina-diária-na-cloudflare)) | O agendamento do GitHub atrasava horas |
| Rotina começa às 3h43, e não à 0h43 (29/12) | À 0h43 o Senado ainda não tinha gerado o arquivo do dia |
| Conferências preparadas para a virada do ano ([D067](decisoes.md#d067-a-virada-do-ano-e-a-troca-de-legislatura), 31/12) | A rotina de 01/01/2027 deixaria de publicar |
| A página que abre mostra salário, equipe e contato atuais (31/12) | Em janeiro ela é a do ano anterior e perderia esses dados |
| Quem ainda não está na folha não conta no freio do salário (31/12) | Senadores recém-empossados esconderiam o salário de todos |
| Resumo de gabinete vazio é falha só daquele senador; o registro do dia tenta o `git push` de novo; actions presas ao código do commit (31/12) | Achados da auditoria antes do release |

Na tarde de 31/12, depois do release, as imagens de prova foram refeitas. Os cinco casos continuam valendo, e só o caso 1 mudou de números (22 pessoas na tela e 23 na exportação).

A correção do salário foi publicada em 28/12 pela própria rotina (16h07): 81 senadores, salário para 78. O [release v1.1.0](https://github.com/chrystianomoura/senadados/releases/tag/v1.1.0) saiu em 31/12/2026.


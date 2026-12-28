# Verificações (prova real)

Resultado de cada conferência feita entre as bases do Senado, com o método e a classificação (regra em [D025](decisoes.md#d025-só-o-comprovado-a-prova-real)). As primeiras foram feitas à mão em **11 e 12/11/2026**; desde 18/11 são automáticas, e desde 04/12/2026 rodam todo dia na rotina diária ([D059](decisoes.md#d059-atualização-diária-no-github-actions-com-registro-no-git)). As seções com data são o registro de cada medição; a mais recente é a [recarga de 03/12/2026](#recarga-de-03122026), e os números de cada dia publicado aparecem na página "Verificações" do site e em [data/relatorio-da-prova.md](../data/relatorio-da-prova.md).

**O que estas conferências provam:** que os números são **consistentes entre as bases do Senado**. Não são uma auditoria, e todas as bases vêm do mesmo sistema do Senado, então provam **consistência e origem**, não independência ([D027](decisoes.md#d027-como-conferir-os-dados)).

**Classificação:** *idêntico* (aparece), *divergência explicada* (aparece) ou *divergência sem explicação* (fica oculto, com o motivo registrado aqui).

## Canais usados

Todos gratuitos e **sem chave**.

| Canal | O que traz | Observação |
|---|---|---|
| API de despesas da cota (`despesas_ceaps/{ano}`) | Cada linha de despesa | Fonte principal |
| CSV de despesas | As mesmas linhas | Congelado desde 2021 nos anos antigos |
| API de recursos por senador (`recursos-utilizados?ano=`) | Cota por categoria, benefícios e pessoal | Testado em 2023, 2025 e 2026. A profundidade do histórico não foi testada |
| Página de transparência de cada senador (`.../transparencia/sen/{código}/?ano=`) | O mesmo conteúdo, 2023 a 2026 | Valores batem com a API (conferido em um senador). Indica a origem: "Sistema Cotas" |
| Exportação dessa página (CSV e JSON) | O mesmo conteúdo, em arquivo | O endereço existe; não baixei |
| Página mensal de benefícios (`.../beneficios/?numeroFuncional=&ano=`) | Auxílio-moradia e imóvel funcional mês a mês | Resolveu a divergência de moradia |
| Relatório de moradia do Senado | Quem recebe auxílio no **mês de emissão** | Não traz meses anteriores |

**Como o Senado descreve a moradia** (página de transparência): o auxílio-moradia é para quem "não ocupa apartamentos funcionais", "com a finalidade de cobrir despesas com aluguel ou diária de hotel". A página **não diz** que o imóvel fica em Brasília.

**Desde 23/11/2026 o Senadados processa só o ano atual e o anterior ([D048](decisoes.md#d048-só-o-ano-atual-e-o-anterior-com-troca-de-ano-na-página-do-senador)).** Os resultados desta seção são **de 18/11/2026**, e os de 2008 a 2024 são **registro histórico** que não é mais refeito. Os números mais recentes (03/12/2026, só 2025 e 2026) estão no fim, em [Recarga de 03/12/2026](#recarga-de-03122026).

## Resultados

| # | Conferência | Resultado | Classificação |
|---|---|---|---|
| 1 | Cota por ano: despesas detalhadas × resumo, por categoria | 2010 a 2026: tudo bate (2026: 73 idênticos, 7 explicados); 2008 e 2009: 5 senadores sem explicação em cada | 2010 a 2026 aparecem; 2008 e 2009 ficam ocultos |
| 2 | Moradia: resumo da API × tela × página mensal × lista do mês | 76 idênticos, 1 explicado, 4 pendentes, 0 sem explicação (18/11/2026) | Aparece para 77; 4 ficam sem informação até o mês fechar |
| 3 | Contato do gabinete: API × página do senador | Endereço 81 idênticos; telefones 66 idênticos e 15 explicados; e-mail 81 idênticos (2 sem e-mail nas duas fontes) (18/11/2026) | Aparecem para 81 (endereço e telefones) e 79 (e-mail) |
| 4 | Salário: folha × identidade do senador | 79 de 81 passam em todas as provas; 2 sem explicação (18/11/2026) | Aparece para 79; 2 ficam sem salário |
| 5 | Equipe: resumo × lista de servidores, por gabinete e vínculo | 80 de 81 idênticos; 1 sem explicação (18/11/2026) | Aparece para 80; 1 gabinete oculto (D037) |
| 6 | CSV × API em 2008 | 8 valores diferentes em 2.449 linhas | Sem impacto no MVP |

### 1. Cota de 2026, despesas detalhadas contra o resumo do Senado

Somei as despesas de cada senador na API e comparei com o total que o próprio Senado publica no resumo.

**Refeita em 18/11/2026**, com despesas e resumo baixados no mesmo dia:

- **74 de 81 senadores batem no centavo.** Um deles é Jorge Kajuru, que não tem despesa e tem resumo zero.
- **7 divergem**, entre R$ 748,39 e R$ 35.000,00. Em todos, a diferença é **exatamente a soma das linhas sem categoria**: a API as inclui e o resumo não. Entre os senadores em exercício são **59 linhas, R$ 162.260,84** em 2026.
- **Classificação:** idêntico (74) e divergência explicada (7). **Nenhuma divergência sem explicação.** Por que o resumo deixa de fora as linhas sem categoria **só o Senado pode explicar**.

**Primeira medição (11/11/2026):** 72 de 79 idênticos e 7 explicados, com "60 linhas, R$ 164.450,50". Dois pontos dela estavam imprecisos: o número de linhas e o valor incluíam ex-senadores (hoje, na API inteira, são 62 linhas e R$ 171.450,50, em 9 senadores; só em exercício, 59 e R$ 162.260,84), e os arquivos tinham uma foto mais antiga dos dados.

**Por que os números mudaram entre 11/11 e 18/11:** o Senado continuou publicando. O resumo mudou para 59 senadores (+R$ 674.349,27 no total, e 5 totais diminuíram, o maior em R$ 13.347,28, causa não investigada). Leany Lemos, que tinha resumo zero em 11/11, passou a ter uma despesa de R$ 15.200 (competência de novembro). Os arquivos antigos de despesas foram sobrescritos sem cópia, então a comparação linha a linha não é possível; o "antes" é o resumo de 11/11, que ainda está em `data/raw/recursos/`.

**Lição:** conferir duas bases só faz sentido se as duas forem baixadas **na mesma foto dos dados** (mesmo dia). A verificação automática do pipeline deve baixar tudo junto e registrar a data.

#### Todos os anos, pela verificação automática (18/11/2026)

Agora é código (`pipeline/`, [D035](decisoes.md#d035-verificação-automática-da-cota-por-categoria-na-mesma-foto-dos-dados)), compara **por categoria** (as 7 do resumo), e só roda se coleta, limpeza e resumo forem do mesmo dia. Pares senador-ano sem valor nos dois lados (por exemplo, Jorge Kajuru, que não tem despesa nem resumo) não entram na conta.

| Anos | Idênticos | Explicados (só linhas sem categoria) | Sem explicação |
|---|---|---|---|
| 2008 | 0 | 0 | **5** |
| 2009 | 0 | 0 | **5** |
| 2010 a 2018 | 5 a 15 por ano | 0 | 0 |
| 2019 a 2022 | 50 a 53 por ano | 0 | 0 |
| 2023 | 62 | 12 | 0 |
| 2024 | 56 | 16 | 0 |
| 2025 | 67 | 6 | 0 |
| 2026 | 73 | 7 | 0 |

**2008 e 2009:** em 2008 o resumo do Senado vem **vazio** (valor zero) para os 5 senadores que já tinham despesa; em 2009 o resumo é **menor** que as despesas (por exemplo, R$ 129.049,97 contra R$ 156.517,14 num caso), e a diferença não é a das linhas sem categoria. Não sabemos o motivo (o resumo pode cobrir só parte do ano, mas isso **não foi confirmado**). Pela regra da D025, a cota desses dois anos **não aparece**.

### 2. Moradia, quatro fontes do Senado

**Refeita em 18/11/2026 pela verificação automática** ([D039](decisoes.md#d039-verificação-automática-da-moradia-mês-a-mês)). Para cada um dos 81 senadores, compara: (1) o resumo anual da API, (2) o resumo da tela do portal ("Utilizou (em 10 meses)"), (3) a página mensal do portal, que traz o uso mês a mês, e (4) a lista do mês, da API, que diz quem usa o benefício agora.

- **As três primeiras concordam nos 81**, no sim ou não e no número de meses.
- **1 explicado:** um senador tem "Renúncia ao benefício" na tela, nos dois benefícios, e "Não utilizou" na API. É a mesma coisa dita de dois jeitos.
- **4 pendentes:** usaram auxílio-moradia até outubro (último mês da página mensal), e a lista de hoje diz que não usam. **São períodos diferentes**, e o mês de novembro ainda não está na página mensal. A causa provável é essa, mas **não está provada**.
- **0 sem explicação.** A moradia aparece para **77** senadores.

**Primeira medição (12/11/2026), superada:**

O resumo diz que **12** senadores "utilizaram" auxílio-moradia em 2026. A lista do mês diz que **1** recebe. Cruzei os 12 casos com a página mensal de benefícios:

- **Nos 12**, o resumo anual **bate** com a página mensal (por exemplo, "Utilizou (em 10 meses)").
- **9 de 12** não usaram auxílio no último mês listado, o que combina com a lista (que olha só o mês de emissão).
- **3 de 12** usaram até outubro, e a lista, de novembro, diz que não. A diferença de um mês **pode** explicar, mas **não está provada**.
- **Conclusão:** as bases não se contradizem; medem períodos diferentes. **Classificação:** 9 explicados, 3 pendentes (ficam sem informação até serem provados).

### 3. Contato do gabinete, API contra a página de cada senador

**Refeita em 18/11/2026 pela verificação automática** ([D040](decisoes.md#d040-verificação-automática-do-contato-do-gabinete)). Compara, campo a campo, a API de dados abertos com a seção "Dados pessoais" da página de cada um dos 81 senadores.

- **Endereço do gabinete:** **81 idênticos** (ignorando caixa alta e espaços repetidos).
- **Telefones:** **66 idênticos e 15 explicados**: a página traz números a mais que a API, e **todos os números da API estão na página** (a API lista no máximo 2 números e a página, até 5). O motivo de a API listar menos **não foi confirmado**.
- **E-mail:** **81 idênticos**. Em **2 senadores** nenhuma das duas fontes traz e-mail (a API escreve "-"), e por isso o e-mail aparece para **79**.
- **0 sem explicação.** O escritório de apoio continua fora (D031).

**Primeira medição (12/11/2026), com os mesmos resultados:**

Comparei endereço do gabinete, telefones e e-mail da API (`senadores`) com a seção "Dados pessoais" da página de cada um dos 81 senadores.

- **Endereço do gabinete:** igual nos **81**.
- **Telefones:** **66 iguais** e **15 em que a página traz números a mais** que a API (11 casos com 1 número a mais, 3 com 2, 1 com 3). A API nunca lista mais de 2 números (34 senadores com 1 e 47 com 2); a página lista até 4. O padrão sugere que a API corta em 2, mas **o Senado não confirma**. Não há número "quebrado": são linhas a mais.
- **Telefones abreviados:** a página escreve, por exemplo, "(61) 3303-6187 / 6188 / 6183". Expandindo o início do primeiro número para os seguintes, o resultado inclui **todos** os números da API nos 81 senadores. O fax não é usado.
- **E-mail:** **não há divergência.** A diferença que a primeira comparação mostrou era só uma quebra de linha no fim do e-mail na API. O que existe é **ausência**: **2 suplentes não têm e-mail** em nenhuma das duas fontes. Os outros 79 têm e-mail igual nos dois lados.
- **Escritório de apoio:** 75 senadores têm escritório na lista e 75 no resumo, mas só **74 coincidem**; fica fora ([D031](decisoes.md#d031-onde-fica-o-gabinete-endereço-entra-telefone-e-mail-e-escritório-de-apoio-ficam-fora)).
- **Decisão do mantenedor (12/11/2026):** entram endereço, telefone (da página do portal) e e-mail, **para quem os tem**; o escritório fica fora.

### 4. Salário

**Refeita em 18/11/2026 pela verificação automática** ([D041](decisoes.md#d041-verificação-automática-do-salário-pela-identidade-do-senador)), com a folha de **outubro de 2026** (a de novembro ainda não existe). Cada senador passa por cinco provas: a identidade pelo código (vínculo "parlamentar", situação "ativo" e UF, na página de identificação que o portal liga à página dele), uma única matrícula com esse nome na folha, uma única folha normal no mês, a conta interna (o líquido é a soma dos 11 componentes) e valores positivos.

- **79 de 81 passam em tudo.** Os 79 têm a mesma remuneração básica, **R$ 46.366,19**, e o líquido vai de R$ 26,1 mil a R$ 37,1 mil, por causa de descontos.
- **2 sem explicação**, ambos suplentes que assumiram em outubro:
  - em um deles, **há duas matrículas com o mesmo nome** na folha (uma com R$ 6.686,29 e outra com R$ 38.887,77), e não dá para saber qual é a do senador, então as linhas nem são guardadas;
  - no outro, há uma **folha suplementar com valores** (R$ 46.366,19 em "vantagens indenizatórias") além da folha normal de R$ 47.911,73, e o total do mês não é um número só.
- **O suplente que antes não tinha correspondência** (nome com "de" na folha e sem "de" na lista legislativa) agora é ligado, porque a chave é o nome civil da página de identificação do próprio senador, e não o da lista legislativa.
- **A conta interna fecha em 100% das 10.480 linhas normais da folha de outubro.**
- **A consulta de remuneração do portal de servidores exige reCAPTCHA.** O pipeline **não tenta contorná-lo** e lê só a identificação, que o portal mostra sem desafio. Por isso a folha continua sendo **fonte única do valor**.
- **Mudança de 28/12/2026 ([D065](decisoes.md#d065-folha-suplementar-de-13º-e-diárias-não-esconde-o-salário)):** folha suplementar só com 13º, diárias e descontos deixou de esconder o salário. Ensaio com a folha de 12/2026: 78 de 81 passam. Ficam de fora um com outros valores na suplementar, um com valor não positivo na folha normal e um que o portal informa como desligado.

**Primeira medição (11/11/2026), superada:**

- Ligando a folha de setembro de 2026 ao senador pelo **nome completo**, **78 dos 81** foram encontrados, sem nome repetido.
- **77 têm a mesma remuneração básica: R$ 46.366,19.** Um titular tem R$ 44.820,65; a diferença **não foi explicada**, então não se afirma que o salário é igual para todos.
- O líquido varia de cerca de R$ 26,1 mil a R$ 37,1 mil, por causa de descontos e vantagens.
- Os 3 sem correspondência são suplentes em exercício. Podem não estar na folha normal ou ter o nome escrito de outra forma; **não foi explicado**. Ficam sem salário.
- Ligar por nome funciona, mas é frágil: precisa de validação a cada mês ([D016](decisoes.md#d016-salário-ligado-pelo-nome-completo-com-validação-mensal)).

### 5. Equipe do gabinete

**Refeita em 18/11/2026 pela verificação automática** ([D036](decisoes.md#d036-verificação-automática-da-equipe-do-gabinete-por-vínculo)). Compara, para cada um dos 81 gabinetes, o total e a quebra por vínculo (comissionado, efetivo, requisitado) do resumo oficial com a lista de servidores ativos, sem contar o próprio senador. Os dois baixados no mesmo dia, e só as contagens são guardadas (nunca nomes).

- **80 de 81 gabinetes idênticos**, no total e em cada vínculo. Isso inclui o gabinete com 70 pessoas, em que as duas bases concordam.
- **1 sem explicação:** no gabinete de Camilo Santana, o resumo traz **1 efetivo** que a lista de ativos não tem (resumo 28 pessoas, lista 27). Resumo e lista concordam nos 27 comissionados. Soma de hoje: resumo 1.712, lista 1.711, e essa é a diferença de uma pessoa que já aparecia em 11/11.
- **Terceira fonte (18/11/2026, 16h49):** a **tela** do portal (`www6g.senado.leg.br/transparencia/sen/6336/?ano=2026`) mostra 27 pessoas, todas comissionadas, e o **“Exportar HTML” da mesma página** mostra 28, com 1 efetivo. Nos 81 gabinetes, a tela e a exportação concordam em comissionados, efetivos e requisitados em 80; este é o que difere. Detalhes e prints em [divergencias-nos-dados-do-senado.md](divergencias-nos-dados-do-senado.md).
- **Hipóteses testadas e que não explicam:** servidor fora da lista de ativos (a lista completa de servidores, a de efetivos e a de exercício provisório não trazem esse efetivo) e servidor cedido de outro órgão (a lista de cedidos mostra 4 pessoas no gabinete, e as 4 já estão entre os 27 comissionados). Só o Senado pode explicar.
- **Consequência ([D037](decisoes.md#d037-exibição-por-tipo-de-dado-e-freio-de-segurança)):** a equipe é um dado descritivo, então **aparece para os 80 gabinetes que batem** e fica oculta no gabinete sem explicação, que é listado aqui na página de verificações. Se mais de 5% dos gabinetes falharem, ela some para todos (freio de segurança). Quando o Senado explicar ou corrigir, o gabinete volta sozinho na próxima verificação.
- **Ligação senador-gabinete:** é feita pelo nome (81 de 81), com uma regra para os 2 casos em que o nome do gabinete difere do nome parlamentar ("Weverton" e "Nelsinho Trad Filho"). A contagem de pessoas, que vem de outra fonte, é a segunda barreira contra uma ligação errada.

**Primeira medição (11/11/2026), que ficou superada:**

- O resumo oficial soma **1.723 pessoas nos 81 gabinetes** (cerca de 21 por gabinete).
- A lista de servidores inclui o **próprio senador** (vínculo "PARLAMENTAR", 80 registros). Sem ele, soma **1.722**. A diferença de uma pessoa em 81 gabinetes **não foi explicada**.
- Vínculos na lista: 1.585 comissionados, 136 efetivos e 1 requisitado.
- Por gabinete (sem o senador): mínimo 8, mediana 17, máximo 70. O gabinete com 70 **não foi investigado**.
- Só o **número** de pessoas é usado, do resumo oficial ([D015](decisoes.md#d015-gabinete-pelo-resumo-oficial)). **Custo do gabinete:** pesquisado em 12/11/2026, **não existe valor oficial** (a ligação folha × lotação é só por nome e os encargos não são publicados), então fica fora do projeto ([D025](decisoes.md#d025-só-o-comprovado-a-prova-real)).

### 6. CSV contra API (2008)

- As duas fontes têm as **mesmas 2.449 linhas**, e todo `COD_DOCUMENTO` do CSV tem par na API.
- **8 linhas** têm valor diferente, sempre menor na API (por exemplo R$ 11.100,36 no CSV contra R$ 8.000,18). A soma difere em R$ 9.791,93 (cerca de 0,08%).
- Hipótese *não confirmada*: correções feitas depois de 2021. Sem impacto no MVP, que não exibe 2008.

## Pendências de prova

- Moradia: os **3 casos** pendentes de [03/12/2026](#recarga-de-03122026) (a lista de hoje difere do último mês da página mensal, 11/2026). A verificação diária reconfere.
- Salário: os **4 casos** sem explicação de [03/12/2026](#recarga-de-03122026) (3 com folha suplementar com valores e 1 que o portal informa como desligado). Ficam sem salário. Desde 03/12/2026 nenhum deles conta para o freio de 5% ([D058](decisoes.md#d058-freio-do-salário-por-causa-da-falha-e-guarda-antes-de-gravar)).
- Equipe: o **1 gabinete** sem explicação de [03/12/2026](#recarga-de-03122026) (Camilo Santana, o mesmo de 18/11). A equipe dele fica oculta; os outros 80 aparecem.
- Cota de 2008 e 2009: o resumo de 2008 está vazio e o de 2009 é menor que as despesas; só o Senado pode explicar. Ficam ocultos.
- Escritórios de apoio: contagem contra a página de cada senador (hoje fora do MVP).
- Entender: por que o resumo deixa de fora as linhas sem categoria (276 entre 2023 e 2026, só em exercício, em 18/11/2026); o que são os valores negativos, os 56 documentos em formato fora do padrão e as 4 despesas com data no futuro; até que ano a API de recursos (`?ano=`) devolve dados.
- Testemunhas fora do Senado: o **Internet Archive** acusa uma cópia do CSV de 2024 (25/10/2026), mas não consegui ler as cópias (**a testar**). O Portal da Transparência federal e o TSE **não foram verificados** como fonte de conferência.

## Fora do MVP (registrado para não se perder)

**Gastos fora da cota** (resumo do Senado, 2026): seis itens (passagens aéreas por contrato, Correios, diárias de viagens oficiais, outros materiais, impulsionamento em mídias sociais, ressarcimento de passagens) somam cerca de **R$ 8,5 milhões** contra R$ 25,5 milhões dentro da cota no mesmo resumo. Cada item tem página mensal no portal do senador, sem nota fiscal nem fornecedor. Os dados **não dizem** se o dinheiro é reembolsado ao senador ou pago direto pelo Senado. Por isso o bloco saiu do MVP ([D028](decisoes.md#d028-gastos-fora-da-cota-e-moradia-entram-só-provados)).

## Recarga de 23/11/2026

Coleta, limpeza e verificações refeitas do zero em 23/11/2026, cinco dias depois da primeira medição. Os números mudaram, e cada mudança foi investigada. **Nenhuma veio de erro do pipeline**: rodei a equipe de novo e os mesmos quatro casos se repetiram.

- **Quem mudou na lista:** Wellington Dias (código 5016) voltou ao exercício em **19/11/2026** (a lista legislativa registra o início do exercício nessa data), um dia depois da coleta anterior. O suplente dele saiu da lista e, pela D026, do site e do banco. Por isso são **71 titulares e 10 suplentes** (eram 70 e 11) e a cota de 2026 passou de 80 para 79 senadores com valores (72 idênticos e 7 explicados); Wellington Dias não tem despesa em 2026.
- **Equipe: 77 idênticos e 4 sem explicação** (eram 80 e 1). Camilo Santana segue como em 18/11 (1 efetivo a mais no resumo). Os outros três:
  - **Wellington Dias:** "gabinete não encontrado". O resumo oficial dá 19 pessoas, mas nenhuma lista de servidores traz um gabinete com o nome dele (testei a lista de ativos, a completa, a de efetivos, a de comissionados e a de inativos). **Causa provável, não provada:** o exercício começou há dias e a lotação ainda não foi publicada.
  - **Esperidião Amin e Nelsinho Trad Filho:** o resumo traz **1 comissionado a mais** que a lista de servidores (14 contra 13, e 52 contra 51). A **tela do portal confere com o resumo** (14 comissionados e 1 efetivo, e 52 e 2), e a lista de servidores é que difere. Todas as listas de servidores concordam entre si (13 e 51), e ninguém desses gabinetes consta como inativo. Só o Senado pode explicar.
  - **4 de 81 é 4,9%.** O freio de segurança da D037 esconde a equipe de todos acima de 5%, ou seja, a partir de **5 gabinetes**. O resultado de hoje está a um caso do limite.
- **Contato:** o telefone de Wellington Dias não vem (a API traz "-" e a página do portal não traz telefones), pelo mesmo motivo provável. Telefones: 65 idênticos, 15 explicados e 1 sem explicação; endereço, 81; e-mail, 81 (aparece para 79).
- **Moradia:** 78 aparecem (77 idênticos e 1 explicado) e 3 ficam pendentes (eram 4). Seguem o mesmo padrão: a lista de hoje diz que não usam auxílio-moradia e a página mensal, que vai até 10/2026, diz que usaram.
- **Salário:** 79 de 81, com os mesmos 2 suplentes sem explicação (folha de outubro).
- **Cota:** pequenas diferenças entre 18 e 23/11 (por exemplo, 2025 passou de 6 para 5 explicados) acompanham o que o Senado continua publicando e a troca de suplente. 2008 e 2009 seguem com 5 sem explicação cada.
- **Perfil (novo):** 81 de 81 idênticos na foto e no mandato.

## Recarga de 30/11/2026

Coleta, limpeza e verificações refeitas em 30/11/2026 e gravadas no banco na nuvem no mesmo dia, com o OK do mantenedor depois do ensaio. Foram 38.745 despesas de 2025 e 2026. As **causas das diferenças não foram investigadas** desta vez.

- **Quem mudou na lista:** Wellington Dias saiu e Jussara Lima (1º suplente, PI) entrou. São **70 titulares e 11 suplentes**.
- **Cota:** 2026 com 73 idênticos e 7 explicados (80 senadores com valores); 2025 com 67 e 6 (73). Nenhum sem explicação. Em relação a 23/11, entre quem está nas duas listas, 45 senadores têm total maior em 2026 e nenhum menor; os totais de 2025 não mudaram.
- **Equipe: 78 idênticos e 3 sem explicação.** Camilo Santana (o resumo traz 1 efetivo que a lista de servidores não tem), Fabiano Contarato (16 comissionados no resumo contra 14 na lista) e Marcio Bittar (26 contra 25). Esperidião Amin e Nelsinho Trad Filho voltaram a conferir. O número de pessoas mudou em 10 gabinetes (a maior mudança: Izalci Lucas, de 35 para 23). 3 de 81 é 3,7%; o freio da D037 age a partir de 5 gabinetes.
- **Salário (folha de novembro): 77 aparecem e 4 não têm explicação.** Esperidião Amin, Flávio Arns e Sargento Reginauro (há folha suplementar com valores no mês) e Jussara Lima (o portal informa a situação "DESLIGADO", embora o nome esteja na lista em exercício). Leany Lemos e Renzo Braz passaram a aparecer. O salário-base não mudou; entre quem aparecia nas duas cargas, o valor depois dos descontos mudou para 3. **4 de 81 é 4,9%: um quinto caso esconderia o salário de todos.**
- **Moradia de 2026:** 76 aparecem (75 idênticos e 1 explicado) e 5 ficam pendentes: Angelo Coronel, Astronauta Marcos Pontes, Flávio Arns, Hamilton Mourão e Jaques Wagner (a lista de hoje sobre o auxílio-moradia difere do último mês da página mensal, 10/2026). **2025:** 80 idênticos e 1 explicado.
- **Contato:** endereço, 81 idênticos; telefones, 66 idênticos e 15 explicados (aparece para 81); e-mail, 81 idênticos (aparece para 79).
- **Perfil:** 81 de 81 idênticos na foto e no mandato.
- **CPF:** nenhum nos 7.138 nomes de empresa do banco na nuvem nem nas 38.219 linhas com nome do banco local ([D008](decisoes.md#d008-pessoas-físicas-agrupadas-e-cpf-nunca-exibido)).
- **De ponta a ponta:** `ferramentas/conferencia/dados.py` comparou a nuvem, o banco local, os arquivos do site e as despesas brutas (153 totais, 0 diferenças), e `site.py` não achou erros.
- **Imagens das divergências:** refeitas no mesmo dia, às 17h41 ([divergencias-nos-dados-do-senado.md](divergencias-nos-dados-do-senado.md)). Os cinco casos continuam valendo.

## Recarga de 03/12/2026

Coleta, limpeza e verificações refeitas em 03/12/2026 e gravadas no banco na nuvem no mesmo dia, com o OK do mantenedor depois do ensaio. Primeira carga com o freio do salário por causa e a guarda antes de gravar ([D058](decisoes.md#d058-freio-do-salário-por-causa-da-falha-e-guarda-antes-de-gravar)). Foram 38.889 despesas de 2025 e 2026. As **causas das diferenças não foram investigadas**.

- **Quem mudou na lista:** ninguém. Os mesmos 81 de 30/11 (70 titulares e 11 suplentes).
- **Cota:** 2026 com 73 idênticos e 7 explicados; 2025 com 67 e 6. Nenhum sem explicação. A soma da verba provada de 2026 é a mesma no banco local e na nuvem: R$ 27.531.860,25. Linhas sem categoria de 2026: 65, R$ 174.640,78.
- **Equipe: 80 idênticos e 1 sem explicação** (Camilo Santana, o resumo traz 1 efetivo que a lista de servidores não tem). Fabiano Contarato e Marcio Bittar voltaram a conferir.
- **Salário (folha de novembro): 77 aparecem e 4 não têm explicação**, os mesmos de 30/11: Esperidião Amin, Flávio Arns e Sargento Reginauro (folha suplementar com valores) e Jussara Lima (o portal informa "DESLIGADO"). **Pela D058, nenhum dos 4 conta para o freio.**
- **Moradia de 2026:** 78 aparecem (77 idênticos e 1 explicado) e 3 ficam pendentes: Esperidião Amin, Flávio Arns e Sargento Reginauro (a lista de hoje diz que não usam auxílio-moradia e a página mensal, que já vai até 11/2026, diz que usaram). São os mesmos três do salário; **não verifiquei** se há relação. **A causa provável de antes não vale para eles:** em 30/11 a diferença era atribuída à página mensal ir só até outubro, e hoje ela já vai até novembro. A causa **não foi investigada**. **2025:** 80 idênticos e 1 explicado.
- **Contato:** endereço, 81 idênticos; telefones, 66 idênticos e 15 explicados (aparece para 81); e-mail, 81 idênticos (aparece para 79).
- **Perfil:** 81 de 81 idênticos na foto e no mandato.
- **Guarda (D058):** em relação ao que estava no ar (30/11), só a moradia de 2026 perderia senadores: 2 de 81 (Esperidião Amin e Sargento Reginauro, agora pendentes), abaixo do limite de 5%. Os outros dados não perderam ninguém; a equipe ganhou 2 gabinetes. A carga foi gravada, e um segundo ensaio logo depois não achou perda.
- **Imagens das divergências:** refeitas no mesmo dia, às 19h49, e de novo em 04/12/2026, às 12h12, com os mesmos números ([divergencias-nos-dados-do-senado.md](divergencias-nos-dados-do-senado.md)). Os cinco casos continuam valendo; só o caso 4 mudou de números, e o arquivo do Senado bate com o total de 2026 do site.
- **Site gerado de novo no mesmo dia:** exportador (84 arquivos), cópias das fotos (162 arquivos, 3,4 MB) e build (1.005 arquivos).
- **De ponta a ponta, todos com 0 erros:** `dados.py` (nuvem, banco local, arquivos do site e despesas brutas: 153 totais, 0 diferenças; verba de 2025 e 2026 iguais na nuvem e no local), `brutos.py` (9.963 campos, 34 de 34 mutações acusadas; as fotos oficiais não foram baixadas de novo), `site.py` (160 páginas) e `privacidade.py`. `paginas.mjs` só na largura de 1.280 pontos: 154 perfis comparados com os dados, 28 de 28 mutações da tela e 911 de 911 dados estragados de propósito acusados. **Depois, no mesmo dia:** `paginas.mjs` nas sete larguras (1.106 aberturas, 154 perfis, 0 erros e 0 avisos; 28 de 28 mutações da tela e 911 de 911 dados estragados acusados) e `fluxos.mjs` (10.248 verificações em 320, 375 e 1.280 pontos, 0 erros e 3 avisos, todos "o perfil não tem link para Verificações", registrado em [testes.md](testes.md)). O perfil ganhou esse link, e as duas conferências rodaram de novo: `paginas.mjs` com 1.106 aberturas e `fluxos.mjs` com 10.263 verificações, ambos com 0 erros e 0 avisos. **Não rodados:** o Lighthouse e a parte manual.

## Do dado bruto ao site (01/12/2026)

As conferências acima comparam bases do Senado entre si. Esta compara **o que o site mostra com o que o Senado publicou**, sem usar o código do pipeline ([D057](decisoes.md#d057-prova-dos-dados-promessas-escritas-primeiro-e-um-teste-para-cada-uma), [prova.md](prova.md)). Dados de 30/11/2026, 81 senadores, dois anos:

- **Verba, fornecedores, identidade, mandato, foto e contato** (`ferramentas/conferencia/brutos.py`): **10.122 campos conferidos, 0 erros** (9.960 sem baixar as fotos). Inclui cada mês, cada categoria, as 10 maiores empresas de cada ano (CNPJ, nome, quantidade e total), os grupos sem nome, as datas do mandato, o endereço, os telefones e o e-mail.
- **Fotos:** cada cópia do site, recortada na mesma proporção, difere no máximo 0,8 (de 255) da foto oficial do próprio senador, e a oficial mais parecida de outro senador difere 20,4. As 81 fotos oficiais foram baixadas uma por vez, só em memória.
- **Tela** (`tela.mjs`, usado pelo `paginas.mjs`): o perfil dos 154 senador-ano mostra exatamente o que o arquivo de dados diz, sem tolerância nos valores abreviados.
- **O teste sabe falhar:** 39 mutações dos dados e 28 da tela, mais 909 dados estragados de propósito, um em cada perfil, e todos foram acusados.
- **Não coberto:** o salário líquido entre banco e JSON, a página inicial, a comparação, "Verificações" e "Sobre os dados" na tela, a leitura do HTML do portal (o `portal.json` já é a página lida pelo pipeline) e o salário contra o portal (reCAPTCHA, não contornado).


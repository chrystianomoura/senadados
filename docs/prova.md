# A prova dos dados

O contrato do teste que sustenta a frase central do Senadados: **cada dado que aparece no site foi conferido, e dá para repetir a conferência**. Decisão em [D057](decisoes.md#d057-prova-dos-dados-promessas-escritas-primeiro-e-um-teste-para-cada-uma).

**Status:** rascunho de 01/12/2026, com a D057 aceita no mesmo dia. **Parte das promessas já tem teste que passa** (a coluna "Hoje" diz qual e o que falta): a verba, os fornecedores, o cadastro, as fotos e a tela dos 81 senadores foram conferidos de forma independente do pipeline, e o teste sabe falhar. Desde 04/12/2026 existem também o manifesto de cobertura (P01), a conferência no sentido inverso (P04), a leitura do portal (P05) e a repetibilidade (P07). A seção do README só será publicada quando cada frase dela tiver um teste que passa ([princípio 3](../AGENTS.md)); até lá, o texto fica aqui.

## Como este documento funciona

1. **As promessas vêm primeiro.** Cada uma é uma frase que o README poderá afirmar, com um número (P01, P02...).
2. **Cada promessa tem um teste.** O que não puder ser provado sai do texto, em vez de ficar prometido.
3. **O manifesto lista cada dado exibido** (senador × campo × ano) e diz qual conferência o cobre. Um teste vai falhar se um dado exibido não tiver conferência.
4. **A prova vira relatório.** Cada execução gera os números reais (quantos campos, quantas fontes, quantas divergências), com a data. A seção do README só cita esse relatório.

## As promessas

"Hoje" usa três estados: **existe** (já roda, e o código ou o documento que o descreve foi lido), **parcial** e **a construir**.

| # | Promessa (a frase que o README poderá dizer) | Como se prova | Hoje |
|---|---|---|---|
| P01 | Todo número do site vem de um campo oficial do Senado, com a consulta que o reproduz e a data. | O manifesto abaixo: cada dado aponta o campo de origem. Teste: nenhum dado exibido fica sem linha no manifesto. | **Existe desde 04/12/2026** (`ferramentas/conferencia/manifesto.py`): os 70 campos dos arquivos do site, 61 escritos no manifesto, 3 que não são dado exibido (com o motivo) e o resto blocos vazios de quem não tem o dado; 0 erros e 3 de 3 mutações acusadas. A origem oficial de cada campo está no [contrato](contrato-dos-dados.md) e na coluna "Fontes" da tabela |
| P02 | Quando o Senado publica o mesmo número em dois lugares, os dois batem; se não batem e ninguém explica, o número não aparece. | As verificações do pipeline (cota, equipe, moradia, contato, perfil, salário) e a regra [D025](decisoes.md#d025-só-o-comprovado-a-prova-real). | **Existe** ([verificacoes.md](verificacoes.md)) |
| P03 | Do banco à tela, nada se perde nem muda: banco na nuvem, banco local, arquivos do site e página mostram o mesmo valor, **em cada campo**. | `dados.py` (somas, resumos, blocos do perfil) e `paginas.mjs` (números do perfil contra o arquivo de dados). | **Parcial**, medido em 01/12/2026 e melhorado no mesmo dia pelo `brutos.py` (despesas brutas até o JSON do site): [o que os testes conferem hoje](#o-que-os-testes-conferem-hoje-medido-em-01122026). Verba, fornecedores, cadastro, foto e tela estão fechados; o salário líquido entre banco e JSON e a página inicial, "Verificações" e "Sobre os dados" na tela foram fechados em 04/12/2026, e a comparação (montada no navegador) também, no mesmo dia: o `fluxos.mjs` confere cada metade de cada cartão sem tolerância (`comparacao.mjs`) |
| P04 | Não há nada na tela que não esteja nos dados: nenhum número, e-mail, telefone ou nome aparece sem origem. | Conferência no sentido inverso: separar cada número, e-mail, telefone, nome e data do texto de cada página e exigir que cada um seja rastreado a um campo dos arquivos de dados. | **Existe desde 04/12/2026, com limites** (`ferramentas/conferencia/reverso.py`): as 154 páginas de senador, a tabela de "Verificações" e os nomes da página inicial, 0 erros, 11 de 11 mutações acusadas. Não entram "Sobre os dados" e a comparação (montada no navegador); nomes de empresas são conferidos pelo `tela.mjs`, que exige a lista igual à do arquivo; o teste diz que o valor existe no arquivo do senador, e não que está no lugar certo (isso é o `tela.mjs`) |
| P05 | **Para os 81 senadores**, o site mostra o que o portal do Senado mostra para o cidadão, no dia da carga. | Verificador independente que lê o portal e compara o texto exibido, sem recalcular nenhuma regra (veja "Camada do portal"). | **Existe desde 04/12/2026** (`ferramentas/conferencia/portal.py`), para estado, partido, mandato, endereço, telefones, e-mail, verba por categoria, moradia do ano e equipe; o salário fica de fora (reCAPTCHA). **Primeira rodada (04/12/2026, por volta das 10h30, contra os dados de 04/12 da madrugada):** 81 de 81 páginas lidas, 0 mudanças de formato, 617 de 617 mutações acusadas e 3 diferenças, todas no número de pessoas da equipe (Professora Dorinha Seabra, Daniella Ribeiro e Jorge Seif, uma pessoa a mais ou a menos). A API de recursos do Senado, consultada logo depois, já dava os mesmos números do portal: a equipe mudou entre a coleta (00h10) e a leitura. **A conferência só prova algo na mesma foto dos dados**, e por isso roda na rotina diária logo depois da publicação, sem bloqueá-la (D057, decisão 4). As duas primeiras rodadas acharam defeitos do próprio leitor (o rótulo "Site pessoal" grudado no e-mail, "FAX" grudado no telefone, "Renúncia ao benefício" não reconhecida), corrigidos antes deste resultado |
| P06 | O teste sabe falhar: se um dado for alterado de propósito, ele acusa. | Teste de mutação: corromper os dados (um centavo, e-mails trocados, acento perdido, categoria trocada, linha a menos, foto trocada) e exigir que cada caso reprove. | **Existe para a verba, os fornecedores, o cadastro, a foto e a tela:** 39 mutações em `brutos.py` (34 sem baixar fotos) e, no `paginas.mjs`, 28 mutações da tela e 909 dados estragados de propósito em 154 perfis, todos acusados. **Desde 04/12/2026 também:** um centavo no salário líquido (`dados.py`), 13 mutações da página inicial, de "Verificações" e de "Sobre os dados" (`outras.mjs`), 11 no sentido inverso (`reverso.py`) e 3 no manifesto (`manifesto.py`), todas acusadas, e 13 na comparação de dois senadores (`comparacao.mjs`), todas acusadas |
| P07 | A conferência é repetível: com os mesmos dados brutos, o pipeline gera os mesmos arquivos, e cada arquivo bruto tem hash e data registrados. | Rodar a exportação duas vezes e comparar byte a byte; registrar o hash dos brutos no relatório. | **Existe desde 04/12/2026, com um limite** (`ferramentas/conferencia/repetir.py`): os 95 arquivos de `data/raw/` com hash; a limpeza, duas vezes, deu as mesmas 38.889 despesas, iguais ao banco local; a exportação, duas vezes, deu os mesmos 84 arquivos, byte a byte. **Não entram as verificações:** elas baixam as páginas do Senado na hora, e as páginas não são guardadas, então refazê-las depois não usa os mesmos dados. O hash fica em `ferramentas/saida/`, fora do git, e não é publicado |
| P08 | Nenhum CPF e nenhum nome de assessor chega ao site, nem ao histórico do git. | `privacidade.py` e as conferências do exportador. | **Existe** ([testes.md](testes.md)) |
| P09 | O que ficou de fora é contado e explicado na página "Verificações". | A página lê o `verificacoes.json`; um teste compara essa contagem com quem de fato tem e não tem o dado nos arquivos do site. | **Existe desde 04/12/2026** (`ferramentas/conferencia/fora.py`): nas 11 verificações, quem tem o dado soma idênticos + explicados e quem não tem, pendentes + ocultos (só a cota deixa de fora quem não teve despesa no ano); 0 erros e 5 de 5 mutações acusadas. A única exceção é o e-mail de 2 senadores que não têm e-mail nas duas fontes, contado como idêntico. O `outras.mjs` confere que a página mostra o `verificacoes.json` |
| P10 | O limite é dito: o teste prova que o site mostra o que o Senado publica, **não que o Senado esteja certo**. | Texto fixo, já na página "Sobre os dados" e no README ([D027](decisoes.md#d027-como-conferir-os-dados)). | **Existe** |

## O manifesto de dados exibidos

Cada linha é um dado que aparece no site. As colunas dizem **de onde vem**, **o que o pipeline já compara entre fontes do Senado** (P02) e **o que o verificador do portal poderá conferir** (P05). Onde escrevi "não verificado", não olhei a página do portal para saber se o dado existe ali.

| Dado exibido | Campo no arquivo de dados | Fontes do Senado já comparadas pelo pipeline | Conferência com o portal (P05) |
|---|---|---|---|
| Nome, UF, partido, titular ou suplente | `senadores.json`: `nome`, `uf`, `partido`, `tipo` | A lista de exercício (a lista é a regra [D026](decisoes.md#d026-só-senadores-em-exercício)); partido: não verificado se há segunda fonte | Página do senador: não verificado |
| Foto oficial | `quem_e.foto.url`, `quem_e.foto.credito` | Duas listas do Senado ([D045](decisoes.md#d045-foto-e-mandato-do-senador-com-o-endereço-oficial-do-senado-e-verificação-entre-duas-listas)): 81 de 81 | Feito em 01/12/2026 por comparação visual reduzida (`brutos.py --fotos-oficiais`), e não por hash do arquivo, porque o site serve cópias reduzidas em WebP |
| Mandato (anos e datas) | `quem_e.mandato.inicio`, `quem_e.mandato.fim`, `quem_e.mandato.inicio_data`, `quem_e.mandato.fim_data` | Duas listas (D045): 81 de 81 | Não verificado |
| Salário: básica e líquida | `salario.ano`, `salario.mes`, `salario.basica_centavos`, `salario.liquida_centavos` | Cinco provas internas da folha ([D041](decisoes.md#d041-verificação-automática-do-salário-pela-identidade-do-senador)). **Fonte única do valor** | **Inviável pelo portal:** a consulta de remuneração exige reCAPTCHA, e o projeto **não o contorna** (veja [Salário: caminhos legítimos](#salário-caminhos-legítimos)) |
| Cota: total do ano, total de cada mês, total de cada categoria | `cota.anos[].ano`, `cota.anos[].parcial`, `cota.anos[].total_centavos`, `cota.anos[].meses[].mes`, `cota.anos[].meses[].total_centavos`, `cota.anos[].categorias[].nome`, `cota.anos[].categorias[].nome_oficial`, `cota.anos[].categorias[].total_centavos` | Despesas detalhadas × resumo do Senado, por categoria ([D035](decisoes.md#d035-verificação-automática-da-cota-por-categoria-na-mesma-foto-dos-dados)) | Página de transparência do senador (`?ano=`): não verificado se traz o mês a mês |
| Mês de maior uso | `cota.anos[].maior_mes.mes`, `cota.anos[].maior_mes.total_centavos` | É calculado a partir dos meses (D030); não tem fonte própria | Recalcular a partir do que o portal mostra, sem regra nova |
| Maiores fornecedores: CNPJ, nome, quantidade, total; o ano e quantas empresas há no ano | `fornecedores.anos[].empresas[].cnpj`, `fornecedores.anos[].empresas[].nome`, `fornecedores.anos[].empresas[].qtd_despesas`, `fornecedores.anos[].empresas[].total_centavos`, `fornecedores.anos[].ano`, `fornecedores.anos[].total_empresas` | **Lacuna fechada em 01/12/2026** (o Senado não publica um segundo resumo por fornecedor, então a prova é recalcular a partir das despesas brutas): `brutos.py` confere o CNPJ, o nome, a quantidade e o total de cada empresa listada, a ordem e o número de empresas do ano, para os 81 senadores nos dois anos. A independência é de **implementação**, e não de especificação: as regras (CNPJ com dígitos verificadores, grafia mais frequente do nome) foram reescritas a partir da D034, mas quem as escreveu leu o código de classificação do pipeline | Não verificado se o portal lista fornecedores. Não é preciso: a conferência já é feita a partir das despesas brutas (`data/raw/api/ceaps_{ano}.json`), por `brutos.py` |
| Pessoas físicas agrupadas (sem nome) | `fornecedores.anos[].agrupados[].tipo`, `fornecedores.anos[].agrupados[].qtd_despesas`, `fornecedores.anos[].agrupados[].total_centavos`, `fornecedores.anos[].agrupados[].maior_centavos` | **Lacuna fechada em 01/12/2026:** `brutos.py` compara tipo, `qtd_despesas`, `total_centavos` e `maior_centavos` com as despesas brutas, e `tela.mjs` confere o que a página mostra (quantidade e total dos pagamentos a pessoas) | Não aplicável: o portal mostra nomes que o site não mostra (D008) |
| Equipe do gabinete: número de pessoas | `equipe.ano`, `equipe.pessoas` | Resumo × lista de servidores, por vínculo ([D036](decisoes.md#d036-verificação-automática-da-equipe-do-gabinete-por-vínculo)); a tela do portal já foi uma terceira fonte em um caso | Tela do portal: a contagem de pessoas |
| Endereço do gabinete | `contato.endereco` | API × página do senador: 81 idênticos ([D040](decisoes.md#d040-verificação-automática-do-contato-do-gabinete)) | Página do senador |
| Telefones | `contato.telefones[]` | 66 idênticos e 15 explicados (D040) | Página do senador |
| E-mail | `contato.email` | 81 idênticos; 2 senadores sem e-mail nas duas fontes | Página do senador |
| Moradia, mês a mês, por ano | `moradia.anos[].ano`, `moradia.anos[].meses[].mes`, `moradia.anos[].meses[].auxilio_moradia`, `moradia.anos[].meses[].imovel_funcional` | Quatro fontes ([D039](decisoes.md#d039-verificação-automática-da-moradia-mês-a-mês), [D049](decisoes.md#d049-moradia-do-ano-anterior-com-três-fontes)) | Página mensal de benefícios |
| Data dos dados, fonte, anos | `metadados.json`: `data_referencia`, `carregado_em`, `anos`, `senadores`, `fonte`, `versao_contrato` | Gerado pelo exportador | Conferir contra o dia da execução |
| Contagens de "Verificações" | `verificacoes.json`: `resumo[].verificacao`, `resumo[].ano`, `resumo[].identicos`, `resumo[].explicados`, `resumo[].pendentes`, `resumo[].ocultos`, `resumo[].verificado_em`, `motivos[].verificacao`, `motivos[].ano`, `motivos[].situacao`, `motivos[].motivo`, `motivos[].qtd` | Gerado pelas próprias verificações | Reconferir a soma por verificação e por ano |

**Regra do manifesto:** campo novo no [contrato](contrato-dos-dados.md) sem linha aqui reprova o teste. **Desde 04/12/2026 a regra tem teste:** `ferramentas/conferencia/manifesto.py` lê esta tabela e todos os campos de `web/dados/`, campo por campo (um bloco citado inteiro não basta: um campo novo dentro dele também tem de ser escrito aqui), e acusa campo sem linha e linha que aponta para campo que não existe. Na primeira rodada achou três campos exibidos que a tabela não citava (o ano e o número de empresas dos fornecedores e o ano da moradia), acrescentados acima. Três campos não são dados exibidos e ficam de fora, com o motivo no script: `codigo` (só monta o link do portal), `slug` (o endereço da página) e `foto_url` da lista (a mesma foto de `quem_e.foto`).

## A camada do portal (P05)

É o maior pedaço e o que mais exige cuidado. Os princípios, antes do código:

- **O verificador é burro de propósito.** Não importa nada do `pipeline/` e não recalcula regra nenhuma. Lê o texto que o portal exibe e compara com o texto que o site exibe. Se ele reimplementasse as regras do pipeline, os dois errariam juntos.
- **Mesma foto dos dados.** Roda logo depois da carga, no mesmo dia (lição da [D025](decisoes.md#d025-só-o-comprovado-a-prova-real), 18/11/2026). O portal muda todo dia, e um dia de diferença vira falsa divergência.
- **Duas falhas diferentes, dois avisos diferentes.** "O portal mudou de formato" (o leitor não achou o campo) não pode se misturar com "o dado diverge". O primeiro nunca vira um "passou".
- **Evidência guardada.** O HTML baixado de cada página fica salvo com hash e data, fora do git ([D014](decisoes.md#d014-dados-crus-fora-do-git)), para que a conferência possa ser refeita ou contestada.
- **Carga pequena e educada.** Poucas páginas por senador, com o `User-Agent` do projeto (`senadados-pipeline/…`) e intervalo entre os pedidos.
- **Resultado da leitura do `robots.txt` (01/12/2026):**
  - `www25.senado.leg.br` publica `Crawl-delay: 10` e proíbe só alguns caminhos de comissões e matérias; o que o projeto lê não está entre eles.
  - `www12.senado.leg.br` não proíbe nada para `User-agent: *`.
  - `legis.senado.leg.br` e `adm.senado.gov.br` devolveram **403** a um `curl` simples (as APIs que o pipeline usa respondem ao `httpx` dele; **não investiguei** o porquê da diferença).
  - **`www6g.senado.leg.br`, o host das páginas de transparência (contato, moradia, equipe), respondeu ao pedido do `robots.txt` com uma página "Verificando sua conexão", uma prova de esforço do navegador.** O `robots.txt` desse host **não foi lido**: **não verificado**. Para ler, seria preciso resolver o desafio, e **não vou resolvê-lo**. As páginas `/transparencia/sen/{código}/?ano=` abriram normalmente com o `User-Agent` do pipeline.
  - **Cuidado, a investigar:** o pipeline já pede essas páginas com 8 pedidos simultâneos (`workers=8`, em `contato.py`). Se o Senado endurecer a verificação, isso pode ser o gatilho. O verificador do portal deve começar com **1 pedido por vez e pausa de 10 segundos** (o `Crawl-delay` de `www25`), o que dá cerca de 40 minutos para 81 senadores e 3 páginas cada. Isso está registrado na [D057](decisoes.md#d057-prova-dos-dados-promessas-escritas-primeiro-e-um-teste-para-cada-uma).
  - **Se o desafio aparecer para o verificador, ele para e avisa.** Não há tentativa de contornar, nem troca de `User-Agent`, nem de IP.

## O que os testes conferem hoje (medido em 01/12/2026)

Li `ferramentas/conferencia/dados.py`, `paginas.mjs` e `fluxos.mjs` (e o início do `site.py`). "Tela" = o que `paginas.mjs` lê na página do perfil, só na primeira largura. **Desde 01/12/2026 a coluna "JSON × tela" é fechada para quase tudo por `tela.mjs`** (veja abaixo): onde a célula diz "Não" ou "só o número", a medida original ficou registrada, e a lacuna foi fechada.

| Dado | Banco × JSON (`dados.py`) | JSON × tela (`paginas.mjs`, `fluxos.mjs`) | Lacuna |
|---|---|---|---|
| Nome, partido, UF, titular/suplente | Só a quantidade de senadores | **Sim**, no perfil | JSON × tela feito. **Lista do Senado × JSON fechado em 01/12/2026** (`brutos.py`: 324 comparações) |
| Foto | Só se existe (`quem_e` presente ou não) | Só se o endereço da imagem contém o código do senador | **Fechado em 01/12/2026** (`brutos.py`): endereço, crédito, existência e tamanho em pontos das duas cópias de cada senador, e nenhuma cópia repetida. **Conteúdo fechado em 01/12/2026** (com o seu aval para baixar as 81 fotos): cada cópia do site, recortada na mesma proporção, difere no máximo 0,8 (de 255) da foto oficial do próprio senador, e a oficial mais parecida de outro senador difere 20,4, então nenhuma foto está trocada |
| Mandato | **Sim**, as datas de início e fim | **Não**; **fechado em 01/12/2026** (`tela.mjs`: o "2023 a 2031" do cartão) | Os anos exibidos na tela. **Lista do Senado × JSON fechado em 01/12/2026** (`brutos.py`: datas, anos e as duas listas) |
| Salário básica | **Sim** | **Sim** | |
| Salário líquida | **Não** (a consulta traz a coluna, mas não compara); **fechado em 04/12/2026** (`dados.py` compara ano, mês, básica e líquida de cada senador: 77 de 77; um centavo a mais na líquida de um senador foi acusado) | **Sim** | |
| Cota: total do ano | **Sim**, e contra as despesas brutas do Senado | **Sim** (perfil e comparação) | |
| Cota: valor de cada mês | Só a **soma** dos meses | **Não**; **fechado em 01/12/2026** (`tela.mjs`: cada barra do gráfico, o rótulo e o destaque) | JSON × tela. **Despesas brutas × JSON fechado em 01/12/2026** (`brutos.py`: 1.668 meses) |
| Cota: valor de cada categoria | **Não** | **Não** (`fluxos` só confere que a lista não está vazia); **fechado em 01/12/2026** (`tela.mjs`: nome, ordem, valor e percentual de cada categoria) | JSON × tela. **Despesas brutas × JSON fechado em 01/12/2026** (`brutos.py`: 754 categorias) |
| Mês de maior uso | Não | **Sim**, e **fechado em 01/12/2026** no resumo, na guia e no aviso (`tela.mjs`) | |
| Fornecedores | **Não** | Só o **número** de empresas; **fechado em 01/12/2026** (`tela.mjs`: nome, detalhe do CNPJ, valor e percentual de cada linha, e os pagamentos a pessoas) | JSON × tela. **Despesas brutas × JSON fechado em 01/12/2026** (`brutos.py`: 1.456 empresas listadas, com CNPJ, nome, quantidade e total, e 153 blocos de grupos sem nome) |
| Equipe | **Sim** | **Sim** | |
| Endereço, telefones, e-mail | **Não** | E-mail: só se o texto o contém (e em que ano); **endereço e telefones: não**; **fechado em 01/12/2026** (`tela.mjs`: o endereço, cada telefone e o e-mail, na ordem) | JSON × tela. **API e portal × JSON fechado em 01/12/2026** (`brutos.py`, com a regra da D040 reescrita: 243 campos). **Limite:** o `portal.json` já é a página lida pelo pipeline, e não o HTML, então o próprio ato de ler a página não é conferido de forma independente (isso é o P05) |
| Moradia | **Sim**, a quantidade de meses | **Sim**, "usou em N de M meses"; **fechado em 01/12/2026** na guia, no resumo e no período (`tela.mjs`) | O mês exato de cada benefício |
| Metadados, "Verificações", "Sobre os dados" | Parte (anos e quantidade) | **Não**; **fechado em 04/12/2026** (`outras.mjs`, chamado pelo `paginas.mjs`): a tabela de "Verificações" (cada conferência, ano e as quatro contagens), a tabela da verba ano a ano, cada frase de "o que ficou de fora", a data da abertura, e a data e os anos de "Sobre os dados" | |
| Página inicial | Não se aplica | **Fechado em 04/12/2026** (`outras.mjs`): a contagem de senadores e, em cada cartão, nome, partido, estado e o selo de suplente | |

**Dois detalhes que reduzem a força da conferência de hoje:**

- **Valores abreviados: fechado em 01/12/2026.** Os dois scripts antigos aceitavam diferença de até **R$ 500** quando a tela mostrava "R$ 431 mil". O `tela.mjs` não tem tolerância: um valor em milhares tem de ser exatamente o arredondado para milhares do dado (e um valor abaixo de R$ 1.000 aparece por inteiro e bate no centavo). **O que continua sem prova:** o centavo de um total que a tela só mostra em milhares. A tela esconde esse centavo, então quem o prova é o `brutos.py` (despesas brutas × JSON), e não a tela.
- **Só o perfil abria o JSON na tela (até 04/12/2026).** Desde então, a página inicial, "Verificações" e "Sobre os dados" também são comparadas com os dados, campo a campo (`outras.mjs`), e a comparação de dois senadores, cada metade de cada cartão (o número e a linha de baixo), sem tolerância (`comparacao.mjs`, nos fluxos). **Ficam de fora** as frases que comparam os dois ("usou R$ 63 mil a mais") e a pílula da diferença: o número de cada lado, de onde elas saem, é conferido. Como estava: a página inicial, a comparação, "Verificações" e "Sobre os dados" tinham conferências diferentes e mais fracas (a comparação confere salário líquido, verba, equipe e empresas; a "Verificações" e a "Sobre os dados" só são varridas por texto estragado).

## Salário: caminhos legítimos

O desafio de segurança (reCAPTCHA na consulta de remuneração, e a "Verificando sua conexão" em `www6g`) é um **controle de bot do Senado**. O projeto não o contorna ([D041](decisoes.md#d041-verificação-automática-do-salário-pela-identidade-do-senador)). O que se pode fazer:

1. **Ficar com a fonte única e dizer isso.** O salário continua com as cinco provas internas da folha (identidade, matrícula única, folha normal única, conta interna e valores positivos). O README diz que, para o salário, não há segunda opinião do portal.
2. **Amostra feita por uma pessoa.** O mantenedor resolve o desafio no próprio navegador e confere, por exemplo, 10 senadores sorteados pelo script, em dia marcado. Já é o M10 do [testes.md](testes.md), mas com o sorteio e o registro automáticos. A conferência humana vira parte do relatório.
3. **Pedir ao Senado.** Um pedido pelo canal oficial (Lei de Acesso à Informação ou dados abertos) perguntando se a consulta de remuneração tem exportação aberta, ou se o acesso de um conferidor identificado pode ser liberado. É a única forma de ter uma segunda opinião automática sem violar o controle deles. Não sei se terá resposta nem quando.

## O que a prova não promete

- **Não é auditoria.** Se o Senado estiver errado do mesmo jeito em todos os lugares, o teste não percebe ([D027](decisoes.md#d027-como-conferir-os-dados)).
- **Independência parcial.** O portal e as APIs vêm do mesmo sistema do Senado. O que se prova é que o site mostra o que o cidadão vê no portal, e não que o portal esteja certo.
- **Salário.** A leitura do portal é inviável (reCAPTCHA, que o projeto não contorna). O salário continua com as cinco provas internas, e isso fica escrito, com a conferência por amostra humana como complemento.
- **Cobertura total não é ausência de erro.** "Cada dado exibido tem conferência registrada" é verificável. "Não existe erro" não é, e o README não deve dizê-lo.

## Rascunho da seção do README

**Não copiar para o README ainda.** Cada frase leva o número da promessa que a sustenta; as lacunas em colchetes saem do relatório gerado, e a frase só entra quando o teste passa. Sem os números de promessa e os colchetes preenchidos, é este o texto:

> ## Por que dá para confiar nos dados
>
> O Senadados não pede que você confie: ele mostra o que conferiu e deixa de fora o que não conseguiu conferir.
>
> **1. Nada entra sem origem.** Cada número tem um campo oficial do Senado de onde nasce, uma consulta que o reproduz e uma data. [P01]
>
> **2. O Senado precisa concordar com ele mesmo.** Quando o Senado publica o mesmo número em dois lugares, comparamos. Se batem, o número aparece. Se diferem e a diferença tem explicação, aparece com ela. Se diferem e ninguém explica, **não aparece**. Em [DATA], isso deixou [N] casos de fora, listados em "Verificações". [P02, P09]
>
> **3. Nada se perde no caminho.** Conferimos, campo a campo, que o banco, os arquivos e a página mostram o mesmo valor: [N] campos, [N] senadores, nenhuma diferença. [P03]
>
> **4. Nada aparece sem estar nos dados.** O teste lê o texto de cada página e exige que cada número, e-mail, telefone e nome tenha origem nos dados. [P04]
>
> **5. Conferimos com o portal, para os 81 senadores.** Um segundo programa, que não usa o código do projeto, lê o portal do Senado no mesmo dia da carga e compara com o site. Resultado em [DATA]: [N] campos conferidos, [N] diferenças. [P05]
>
> **6. O teste sabe falhar.** Estragamos os dados de propósito, de [N] jeitos, e o teste acusou todos. [P06]
>
> **7. Você pode refazer.** Com os mesmos dados brutos, o projeto gera os mesmos arquivos, byte a byte. Os dados brutos de cada dia têm hash e data registrados. [P07]
>
> **8. O que esta conferência não é.** É prova de que o site mostra o que o Senado publica, e não de que o Senado esteja certo. Não é uma auditoria. [Salário: se não houver segunda opinião do portal, dizer aqui.] [P10]
>
> O relatório completo da última execução está em [LINK].

## Ordem de construção

1. **Este documento** e a [D057](decisoes.md#d057-prova-dos-dados-promessas-escritas-primeiro-e-um-teste-para-cada-uma) (feito e aceita).
2. Rodar o teste que já existe ([testes.md](testes.md)) e ler os avisos, antes de construir qualquer coisa nova. **Feito em parte, em 01/12/2026:** `paginas.mjs` nas sete larguras (1.106 aberturas; achou 1 defeito de layout, corrigido em outro pull request), a comparação a 320 pontos do `fluxos.mjs` e o `brutos.py`. **Falta** o `testar.sh` inteiro (a etapa `dados` precisa do `.env`) e a parte manual.
3. Manifesto de cobertura (P01) e conferência no sentido inverso (P04). Não dependem do portal.
4. Mutação (P06) e determinismo (P07). **A mutação está feita** onde há conferência independente (veja P06); **a repetibilidade (P07) falta.**
5. **Fechar as lacunas da tabela acima.** **Feito em 01/12/2026:** fornecedores, categorias e meses, a partir dos brutos (`ferramentas/conferencia/brutos.py`). **Feito também, no mesmo dia:** identidade, mandato, foto (com o conteúdo, contra as 81 fotos oficiais) e contato (10.122 campos, 0 erros, 39 de 39 mutações acusadas). **Feito também, na tela:** `tela.mjs` confere tudo o que o perfil mostra, sem tolerância, em 154 perfis (0 erros, 28 mutações e 909 dados estragados de propósito, todos acusados). ~~**Faltam:** o salário líquido entre banco e JSON, a página inicial, a comparação, "Verificações" e "Sobre os dados" na tela, e a leitura da página do portal (P05).~~ **Feitos em 04/12/2026**, todos (a leitura do portal não bloqueia a publicação).
6. A camada do portal (P05), **que não bloqueia a publicação** (D057, decisão 4), campo a campo, dos mais simples (e-mail, telefone, endereço, mandato) aos mais difíceis (cota e equipe), com 1 pedido por vez e pausa de 10 segundos. O `robots.txt` de `www6g` continua **não lido**.
7. Gerar o relatório e só então passar a seção para o README. **O gerador existe desde 04/12/2026** (`ferramentas/conferencia/relatorio.py`, chamado no fim do `testar.sh`): junta as saídas de cada conferência em `ferramentas/saida/relatorio-da-prova.md`, com a data. **Publicado desde 04/12/2026** em [`data/relatorio-da-prova.md`](../data/relatorio-da-prova.md), gravado pela rotina diária a cada dia publicado ([D061](decisoes.md#d061-relatório-da-prova-publicado-em-data-pela-rotina-diária)), e citado no README.

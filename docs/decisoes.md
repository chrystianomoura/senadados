# Registro de decisões

Cada decisão do projeto, com o motivo. Se uma decisão mudar, **não apague a antiga**: marque-a como substituída e escreva a nova. Assim o histórico mostra o raciocínio completo.

**Formato:** contexto, decisão, por quê, alternativas descartadas, status.
**Status:** `aceita` (vale) ou `provisória` (depende de dados que ainda não medimos).

Data das decisões iniciais: 11/11/2026. As atualizações trazem a própria data.

---

## Índice

| # | Decisão | Situação em 31/12/2026 |
|---|---|---|
| D001 | Python para pipeline, análise e API | Vale |
| D002 | PostgreSQL no Neon como banco | Vale |
| D003 | Site em Next.js estático no Cloudflare Pages | Vale |
| D004 | FastAPI no Render; o site não depende dela | Vale para uma versão futura: a API não foi feita na versão 1 (limites gratuitos a reconfirmar se for feita) |
| D005 | API como fonte principal, CSV para conferência | Vale |
| D006 | Modelo de anomalias | Adiada para a versão 2 (veja D030) |
| D007 | Equipe do gabinete só em números | Vale |
| D008 | Pessoas físicas agrupadas e CPF nunca exibido | Vale |
| D009 | Citação da fonte em toda página | Vale (por número, veja D025) |
| D010 | Linguagem neutra | Vale |
| D011 | Idioma | Vale |
| D012 | Commits padronizados e sem autoria de IA | Vale |
| D013 | Repositório público | Vale |
| D014 | Dados crus fora do git | Vale |
| D015 | Gabinete pelo resumo oficial | Vale (prova por gabinete antes de exibir) |
| D016 | Salário ligado pelo nome completo, com validação mensal | Vale (só ligação inequívoca) |
| D017 | Custo de gabinete como estimativa agregada | **Substituída por D025** |
| D018 | Partido do ano pela filiação mais recente | Fora do MVP (escopo D026) |
| D019 | Atuação parlamentar na versão 2 | Vale |
| D020 | O MVP não depende do modelo | Vale |
| D021 | Comparação lado a lado entra no MVP | Vale |
| D022 | Ranking nacional com contexto de estado e região | **Substituída pela D051** (não há ranking) |
| D023 | Critério para aprovar o modelo | Não se aplica ao MVP |
| D024 | Sem camada jurídica | Vale |
| D025 | Só o comprovado (a prova real) | Vale |
| D026 | Só senadores em exercício | Vale (o histórico desde 2008 foi alterado pela D048) |
| D027 | Como conferir os dados | Vale |
| D028 | Gastos fora da cota e moradia | Moradia vale; gastos fora da cota saíram do MVP |
| D029 | Identidade visual | Vale |
| D030 | Destaque do maior mês no lugar do alerta | Vale |
| D031 | Onde fica o gabinete: contato | Vale (revista em 12/11/2026) |
| D032 | Organização do repositório e dos documentos | Vale |
| D033 | Coleta local que só grava quem está em exercício | Vale |
| D034 | Limpeza com validação, em SQLite local, sem nome nem documento de pessoa física | Vale |
| D035 | Verificação automática da cota por categoria, na mesma foto dos dados | Vale (hoje só para o ano atual e o anterior, D048) |
| D036 | Verificação automática da equipe do gabinete, por vínculo | Vale (a consequência foi substituída pela D037) |
| D037 | Exibição por tipo de dado e freio de segurança | Vale (no salário, o freio conta só os prováveis defeitos, D058) |
| D038 | Documento público de divergências, com prova em imagem | Vale |
| D039 | Verificação automática da moradia, mês a mês | Vale |
| D040 | Verificação automática do contato do gabinete | Vale |
| D041 | Verificação automática do salário pela identidade do senador | Vale (altera a ligação da D016) |
| D042 | Banco no Neon: só dados agregados, dois esquemas e carga repetível | Vale (o resumo virou tabela, ver D043) |
| D043 | Migrações em SQL puro, driver psycopg e carga que ensaia antes de gravar | Vale (aplicada na produção em 19/11/2026) |
| D044 | Site antes da API, com dados em arquivos JSON gerados do esquema público | Aceita (contrato dos JSON na versão 2 desde 23/11/2026) |
| D045 | Foto e mandato do senador, com o endereço oficial do Senado e verificação entre duas listas | Aceita (implementada em 23/11/2026) |
| D046 | Site em Next.js 16 com exportação estática, fontes hospedadas e testes com Vitest | Aceita |
| D047 | Cópias reduzidas das fotos oficiais, com Pillow | Aceita (implementada em 23/11/2026) |
| D048 | Só o ano atual e o anterior, com troca de ano na página do senador | Aceita (implementada em 23/11/2026; altera a D026) |
| D049 | Moradia do ano anterior, com três fontes | Aceita (implementada em 23/11/2026; completa a D048 e a D039) |
| D050 | Comparação de dois senadores, lado a lado | Aceita (implementada em 24/11/2026; detalha a D021) |
| D051 | Sem ranking entre os senadores | Aceita (substitui a D022) |
| D052 | Página "Sobre os dados": frases do Senado onde existem | Aceita (implementada em 30/11/2026) |
| D053 | Sem canal para reportar erro nem registro de correções | Aceita (30/11/2026) |
| D054 | Rodapé com a autoria e os perfis do mantenedor | Aceita (implementada em 30/11/2026) |
| D055 | Seta de voltar no perfil e na comparação | Aceita (implementada em 30/11/2026; altera a D050; desde 03/12 também em "Sobre os dados" e "Verificações", e trocar de ano não conta mais como página) |
| D056 | Teste completo antes de publicar | Aceita (preparado em 30/11/2026; parte automática rodada inteira em 03 e 04/12/2026, com 0 erros; da parte manual, só o M10) |
| D057 | Prova dos dados: promessas escritas primeiro e um teste para cada uma | Aceita e concluída (04/12/2026: P01 a P10 com teste que passa e sabe falhar; a seção foi para o README) |
| D058 | Freio do salário por causa da falha e guarda antes de gravar | Aceita (03/12/2026; implementada e rodada na carga do mesmo dia) |
| D059 | Atualização diária no GitHub Actions, com registro no git | Aceita (03/12/2026; ligada em 04/12/2026; agendada em UTC desde o mesmo dia) |
| D060 | Licença MIT para o código e CC BY 4.0 para os textos | Aceita (04/12/2026) |
| D061 | Relatório da prova publicado em `data/`, pela rotina diária | Aceita (04/12/2026) |
| D062 | Cartão de compartilhamento, com uma imagem só para o site | Aceita (04/12/2026; opção creme, escolhida numa página de teste) |
| D063 | Escopo do dia pela concordância das duas listas oficiais | Aceita (09/12/2026; do mantenedor, depois de ensaio e de rodada integrada numa cópia do banco) |
| D064 | Falha de um senador na cota e na equipe: retentativa mais paciente agora, isolamento adiado | Aceita em parte (09/12/2026; retentativa feita, isolamento adiado com gatilho) |
| D065 | Folha suplementar de 13º e diárias não esconde o salário | Aceita (28/12/2026; do mantenedor) |
| D066 | Despertador da rotina diária na Cloudflare | Aceita (28/12/2026; do mantenedor). Horário mudado para 3h43 em 29/12/2026 |
| D067 | A virada do ano e a troca de legislatura | Aceita (31/12/2026; do mantenedor). Falta planejar a troca de fevereiro de 2027 |
| D068 | Link de subsídios na virada do ano | Aceita (01/01/2027; do mantenedor) |

---

## D001: Python para pipeline, análise e API

- **Contexto:** o projeto tem quatro frentes (dados, ML, API e site) e nenhum orçamento.
- **Decisão:** usar Python (Pandas, Pandera, scikit-learn, FastAPI) em tudo, exceto o site.
- **Por quê:** a mesma linguagem cobre limpeza, modelo e API. Os arquivos são pequenos, então a lentidão do Python não pesa.
- **Descartado:** Excel/Power BI (não mostram código), R (fraco para API), JavaScript para dados (ecossistema menor).
- **Status:** aceita.

## D002: PostgreSQL no Neon como banco

- **Contexto:** a API publicada não tem disco permanente, e o dado atualiza todo dia.
- **Decisão:** PostgreSQL hospedado no plano gratuito do Neon.
- **Por quê:** gratuito e, segundo a página da própria empresa, não cobra excesso: ao estourar o limite as gravações falham. Sem orçamento, isso evita surpresa de fatura.
- **Descartado:** SQLite, por só atualizar a cada nova publicação.
- **Tamanho medido:** os 398.624 registros de 2008 a 2026 ocupam cerca de 126 MB em SQLite com dois índices, então devem caber nos 1 GB do Neon. *No PostgreSQL pode ser maior; não foi medido.*
- **Riscos:** limite de 1 GB por projeto e 100 horas de computação por mês.
- **Plano B:** arquivos Parquet ou SQLite versionados, também de custo zero.
- **Status:** aceita.
- **Atualização (18/11/2026):** o banco local da D034 (SQLite) ocupa **34 MB** com os 154.298 registros dos senadores em exercício e todas as tabelas de verificação, bem abaixo dos números estimados acima, que contavam todos os ex-senadores. O Neon entra na etapa 3 da ordem de construção.
- **Atualização (19/11/2026):** só os dados **agregados** vão para o Neon, então o que será gravado lá é bem menor do que as estimativas acima (as 154.298 despesas linha a linha ficam no SQLite local). Detalhes na [D042](#d042-banco-no-neon-só-dados-agregados-dois-esquemas-e-carga-repetível).

## D003: Site em Next.js estático no Cloudflare Pages

- **Contexto:** o site precisa de endereço por senador, bom desempenho no celular e aparência cuidada, para qualquer cidadão.
- **Decisão:** Next.js (React, TypeScript) exportado como páginas prontas, hospedado no Cloudflare Pages.
- **Por quê:** os dados mudam uma vez por dia; páginas prontas são rápidas e baratas. O Cloudflare Pages tem plano gratuito sem restrição a uso não comercial.
- **Descartado:** Streamlit (limita endereço por senador e design) e Vercel (plano gratuito só para uso pessoal e não comercial).
- **Atualização (03/12/2026): publicado** em `https://senadados.pages.dev`, a pedido do mantenedor, na conta dele, com o site gerado da `main` (dados de 03/12/2026). **Como:** envio direto da pasta `web/out` pelo `wrangler pages deploy`, a ferramenta da Cloudflare, rodada pelo `npx` e sem entrar no projeto como dependência. **Por quê:** os arquivos de dados (`web/dados/`) e as cópias das fotos (`web/public/fotos/`) ficam fora do git, então um build ligado ao GitHub geraria o site sem dados. **Pages clássico:** o `wrangler` 4.171 tentou criar o projeto na "nova versão do Pages", que agora faz parte dos Workers, e falhou sem criar nada; o projeto foi criado no Pages clássico (`--force`), como esta decisão manda, para manter o endereço `<nome>.pages.dev`. **Conferido no site publicado:** as páginas respondem, um endereço inexistente devolve 404 e os cabeçalhos de segurança chegam; `paginas.mjs`, `fluxos.mjs` e o Lighthouse rodaram contra ele ([testes.md](testes.md#8-site-publicado-03122026)). **Falta:** a atualização diária ainda é à mão: gerar o site e rodar o mesmo `wrangler pages deploy`.
- **Status:** aceita.
- **Atualização (30/11/2026), antes de publicar:** a documentação oficial passou a recomendar os **Workers** (arquivos estáticos) para sites novos. O mantenedor **manteve o Pages**. **Por quê:** o endereço do Pages leva o nome do projeto (`<nome>.pages.dev`), enquanto o dos Workers levaria também o nome da conta, que é de outra marca; e não foi encontrada data para o fim do Pages. Limites do plano gratuito lidos nesse dia nas páginas oficiais: 20.000 arquivos por site, 25 MiB por arquivo, 100 regras no `_headers`, 500 builds por mês, e visitas a páginas prontas gratuitas e sem limite. Em 30/11, o site gerado tinha 995 arquivos, o maior com menos de 0,3 MiB. **Descartado:** Workers com arquivos estáticos (também gratuito; fica como caminho de migração se o Pages for descontinuado).
- **Atualização (03/12/2026), no dia da publicação:** limites do plano gratuito **relidos nas páginas oficiais** (`developers.cloudflare.com/pages/platform/limits/`, revisada em 28/11/2026, e `/pages/functions/pricing/`, revisada em 03/12/2026), sem mudança: 20.000 arquivos por site, 25 MiB por arquivo, 100 regras no `_headers` (até 2.000 caracteres por linha), 500 builds por mês (um por vez, até 20 minutos), e visitas a páginas prontas **gratuitas e sem limite** (só as Functions, que o site não usa, contam na cota diária). Novos: cada publicação fica guardada por 30 dias, e as 100 mais recentes e a que está no ar ficam sempre; numa conta nova, a Cloudflare limita a criação de projetos nas primeiras 48 horas. O site de 03/12 tem 1.004 arquivos, o maior com 0,29 MiB, e o `_headers` tem 2 regras, com a linha mais longa de 281 caracteres. **Não verificado:** se a página de planos pede cartão para o plano gratuito.
- **Atualização (31/12/2026):** a publicação deixou de ser à mão: a rotina diária gera e publica o site desde 04/12/2026 ([D059](#d059-atualização-diária-no-github-actions-com-registro-no-git)).

## D004: FastAPI no Render, e o site não depende dela

- **Contexto:** hospedagem gratuita de API quase sempre "dorme" quando parada. Pesquisado em 11/11/2026 em fontes secundárias: o Render dorme após 15 minutos e leva de 30 a 60 segundos para acordar.
- **Decisão:** publicar a FastAPI no plano gratuito do Render como API pública, mas o site lê arquivos JSON gerados pelo pipeline, nunca a API.
- **Por quê:** se a API dormir, o cidadão não percebe.
- **Descartado:** Fly.io e Railway (sem plano gratuito de verdade).
- **Status:** aceita. *Limites do plano gratuito a reconfirmar nas páginas oficiais.*
- **Atualização (19/11/2026):** os limites do plano gratuito da Render foram lidos na página oficial (que não traz data): **750 horas de instância por mês por workspace**, divididas entre os serviços grátis; quando acabam, a Render suspende todos os serviços grátis do workspace até o mês seguinte; o serviço dorme após 15 minutos sem tráfego e leva cerca de 1 minuto para acordar. A mesma página diz que o plano grátis **não é para aplicações em produção**. A API do senadados ficará na Render, em Ohio, conforme a [D042](#d042-banco-no-neon-só-dados-agregados-dois-esquemas-e-carga-repetível). A [D044](#d044-site-antes-da-api-com-dados-em-arquivos-json-gerados-do-esquema-público) confirma que o site vem antes da API e lê arquivos, não a API.

## D005: API como fonte principal, CSV para conferência

- **Contexto:** a amostra mostrou que o CSV de 2008 está congelado desde agosto de 2021 e que a API tem 8 valores diferentes em 2.449 linhas (sempre menores). A API também traz o código do senador.
- **Decisão:** o pipeline lê a API; o CSV serve para comparar e detectar divergências.
- **Por quê:** a API parece refletir correções posteriores e tem uma chave estável por senador (nomes podem se repetir ou mudar).
- **Reforço (API completa):** a API entrega o CPF de pessoa física **mascarado**, enquanto o CSV o traz completo. Usar a API significa que o pipeline nunca recebe o CPF inteiro.
- **Risco:** o motivo exato da diferença de valores não foi confirmado.
- **Status:** aceita.
- **Atualização (11/11/2026):** a API segue como fonte principal. A página de transparência de cada senador e sua exportação passam a ser canais de conferência (veja D027).

## D006: Modelo de anomalias

- **Contexto:** medimos o `detalhamento` nos 19 anos. Está vazio até 2010, chega a mais de 80% entre 2013 e 2018 e cai para cerca de 35 a 40% nos anos recentes, que são os que mais interessam ao cidadão.
- **Decisão:** começar com Isolation Forest, que compara cada mês com o histórico do próprio senador, usando valor, categoria e fornecedor, e dá o motivo do alerta. A classificação de texto fica como complemento possível para 2013 em diante, não como base.
- **Por quê:** não depende de texto e é fácil de explicar. Como a descrição vem diminuindo, um modelo apoiado nela perderia força justamente nos dados mais atuais.
- **Ainda não testado:** a qualidade do modelo não foi avaliada, e não há "resposta certa" para checar. Antes de mostrar alertas ao público, é preciso definir como validar (por exemplo, revisar à mão uma amostra de alertas).
- **Status:** aceita como ponto de partida; revisar após os primeiros testes.
- **Atualização (12/11/2026):** o modelo saiu do MVP e fica para a versão 2, se ainda fizer sentido (veja D030). O alerta do MVP é só o destaque do maior mês.

## D007: Equipe do gabinete só em números

- **Contexto:** a lista de servidores é pública e inclui nomes.
- **Decisão:** mostrar apenas quantidades e custos agregados, nunca nomes de assessores.
- **Por quê:** são pessoas comuns, não os agentes políticos que o projeto fiscaliza. Reduz risco com a LGPD.
- **Status:** aceita.
- **Atualização (31/12/2026):** o site mostra só **quantidades** de pessoas. Os custos agregados saíram com a [D025](#d025-só-o-comprovado-a-prova-real).

## D008: Pessoas físicas agrupadas e CPF nunca exibido

- **Contexto:** a coluna `CNPJ_CPF` traz CPFs completos de pessoas físicas que receberam reembolsos (por exemplo, aluguel pago a uma pessoa). Mostrar o nome permitiria, em tese, notar fornecedores com o mesmo sobrenome do senador, mas expõe pessoas comuns e pode gerar pedidos de remoção com base na LGPD.
- **Decisão (MVP):**
  - O site nunca mostra CPF, em nenhuma tela. Dados crus ficam fora do git.
  - Pessoas físicas **não aparecem com nome**. Entram agrupadas como "Pessoas físicas", com a quantidade de pagamentos, o total e o maior valor individual. Empresas (CNPJ) aparecem com nome.
  - Pessoa física e empresa são distinguidas pelo tamanho do número (CPF tem 11 dígitos; CNPJ tem 14).
  - Cada despesa aponta para a fonte oficial, para quem quiser conferir os detalhes no Senado (*a existência de uma página por documento ainda não foi verificada*).
  - O projeto **não terá** detector público de sobrenome igual ao do senador: gera falsos positivos (sobrenomes comuns) e sugere acusação, contra a regra de linguagem neutra (D010). Se for investigado, será como pesquisa à parte, e só se publica com prova externa.
- **Por quê:** a decisão é assimétrica. Esconder o nome agora pode ser desfeito depois; publicar não, porque o nome pode ser copiado, indexado e arquivado. O custo é perder transparência sobre pagamentos a pessoas físicas, atenuado pela indicação da fonte oficial. Pelos dados completos, esse custo é pequeno: pessoas físicas são de 1,3% a 3,1% dos registros e cerca de 3,5% do valor nos anos recentes.
- **Alternativa descartada por ora:** mostrar o nome e ocultar só o CPF. Mais transparência, mais risco de exposição.
- **Gatilho de revisão:** reavaliar depois de consulta a alguém com conhecimento jurídico em LGPD. Se o nome passar a ser exibido, entram as proteções: nunca CPF; páginas com nome de pessoa física sem indexação por buscadores (`noindex`) e sem busca por nome; canal de contato e procedimento escrito de remoção; base legal documentada (dado já público, finalidade de controle social).
- **Observação:** esta decisão não é aconselhamento jurídico. As afirmações sobre a LGPD não foram conferidas neste projeto.
- **Status:** aceita para o MVP, sujeita à revisão acima.
- **Atualização (11/11/2026):** o mantenedor decidiu **não tratar a LGPD como pendência**, por serem dados públicos publicados pelo Senado, e dispensou a consulta jurídica. As proteções continuam, porque custam pouco e protegem terceiros que não são políticos (fornecedores pessoas físicas e assessores): CPF nunca aparece, pessoas físicas ficam agrupadas e sem nome, e a equipe aparece só em número. Isto não é aconselhamento jurídico, e "dado público" não é isenção automática; o risco foi aceito pelo mantenedor.
- **Atualização (30/11/2026): CPF dentro do nome de empresa.** O Senado publica empresas de uma pessoa só com o CPF no fim do nome ("NOME DA PESSOA" seguido de 11 números). Esse número **aparecia na lista de empresas** do site (ainda não publicado): nos dados de 23/11, 9 CPFs diferentes, em 14 linhas de 8 senadores; no banco local, 31 nomes distintos, todos com os dígitos verificadores de um CPF. A trava da exportação só reconhecia CPF com pontos e traço. **Decisão do mantenedor:** tirar só o número; o nome continua na lista, porque o registro é de uma empresa (CNPJ), e os valores e a contagem não mudam. Feito em três pontos: a **limpeza** tira o número do nome (e o esquema dos dados limpos recusa um nome que o tenha); a **exportação** tira de novo, porque o banco na nuvem pode ter nomes carregados antes; e a exportação **falha** se qualquer texto tiver CPF, com ou sem pontuação. Dentro de um nome, qualquer sequência de 11 dígitos sai; nos demais textos, sem pontuação só conta a que passa nos dígitos verificadores, para não confundir com telefone. **Descartado:** agrupar essas empresas com as pessoas físicas (mudaria a lista e a contagem desses senadores). **Os bancos:** em 30/11/2026, nova coleta, limpeza, verificações e carga; conferido depois que não há CPF nos 7.138 nomes de empresa do banco na nuvem nem no banco local.

## D009: Citação da fonte em toda página

- **Contexto:** os termos exigem, no máximo, citar a proveniência. Não há formato definido nem licença nomeada.
- **Decisão:** cada página mostra a fonte ("Senado Federal, dados abertos"), o endereço e a data de atualização, e o rodapé repete isso.
- **Por quê:** cumpre a única exigência documentada e dá transparência ao cidadão.
- **Status:** aceita.
- **Atualização (11/11/2026):** a citação agora vale por número: cada valor mostra "De onde vem este número", com o endereço do dado no Senado e a data (veja D025).
- **Atualização (20/11/2026):** o rodapé foi removido da home e do perfil, a pedido do mantenedor ([D046](#d046-site-em-nextjs-16-com-exportação-estática-fontes-hospedadas-e-testes-com-vitest)). A fonte e a data continuam em cada "De onde vem este número", dentro de cada guia do perfil. A home não mostra números do Senado além da contagem de senadores. A foto tem o crédito na dica que aparece ao passar o mouse.

## D010: Linguagem neutra

- **Decisão:** usar "fora do padrão", "acima da média dele", "incomum"; nunca "suspeito", "irregular" ou "fraude".
- **Por quê:** o modelo aponta o incomum, não o ilegal. Um gasto alto pode ser legítimo, e o projeto trata de pessoas reais.
- **Status:** aceita.

## D011: Idioma

- **Decisão:** documentação, commits e textos para o usuário em português do Brasil. Código em inglês, com termos do domínio do Senado em português (`senador`, `ceaps`).
- **Por quê:** o público é brasileiro, e o vocabulário do Senado não tem tradução fiel.
- **Status:** aceita (convenção inicial, pode mudar).

## D012: Commits padronizados e sem autoria de IA

- **Decisão:** commits no formato `tipo(escopo): descrição`, com o corpo explicando o porquê, e nenhuma linha atribuindo autoria a ferramentas de IA.
- **Por quê:** o histórico deve ser legível como diário do projeto, e os commits são do mantenedor. Detalhes no [AGENTS.md](../AGENTS.md).
- **Status:** aceita.

## D013: Repositório público

- **Contexto:** o plano gratuito do GitHub Actions vale para repositórios públicos, e o projeto é de portfólio.
- **Decisão:** repositório público, com dados crus e segredos fora do git.
- **Por quê:** viabiliza a atualização automática sem custo e mostra o trabalho.
- **Status:** aceita.

## D014: Dados crus fora do git

- **Decisão:** `data/raw/` fica no `.gitignore`. O repositório guarda o código que gera os dados, não os dados.
- **Por quê:** evita publicar CPFs de pessoas físicas, mantém o repositório leve e deixa claro que a fonte é o Senado.
- **Status:** aceita.

## D015: Gabinete pelo resumo oficial

- **Contexto:** há duas fontes para o tamanho do gabinete. O resumo oficial soma 1.723 pessoas. A lista de servidores inclui o próprio senador entre os lotados no gabinete (80 registros); sem ele, soma 1.722.
- **Decisão:** o site usa o número do resumo oficial e cita a data. A lista de servidores só serve para conferência e para agregados de custo, nunca para exibir nomes (D007).
- **Por quê:** é o número que o próprio Senado apresenta por senador, e a ligação não depende de casar nomes.
- **Status:** aceita. A diferença de uma pessoa entre os dois números está praticamente explicada.
- **Atualização (11/11/2026):** a diferença de uma pessoa no total foi explicada (a lista de servidores inclui o próprio senador), mas D025 exige a prova por gabinete antes de exibir. Casos que não baterem ficam ocultos.

## D016: Salário ligado pelo nome completo, com validação mensal

- **Contexto:** a folha de pagamento não usa o código do parlamentar. Pelo nome completo, 78 dos 81 senadores foram encontrados, sem repetições. O salário básico é de R$ 46.366,19 para 77 deles e diferente para um.
- **Decisão:** ligar pelo nome completo (normalizado, sem acento) e, a cada atualização, registrar quem ficou sem correspondência em vez de ignorar em silêncio. Mostrar o salário de cada senador como ele aparece na folha, sem supor que seja igual para todos.
- **Por quê:** o número exibido precisa ser o real, e erros de ligação devem ficar visíveis.
- **Status:** aceita.
- **Atualização (11/11/2026):** por D025, o salário só aparece quando a ligação for inequívoca (nome completo único na folha). Os 3 suplentes sem correspondência e o titular com valor diferente ficam sem salário até serem provados.

## D017: Custo de gabinete como estimativa agregada

- **Contexto:** é possível estimar o custo mensal da equipe ligando a lista de servidores à folha. A ligação só funciona por nome, e o resultado cobre 96,9% dos servidores e só algumas parcelas da remuneração.
- **Decisão:** exibir o custo do gabinete como **valor aproximado**, agregado por gabinete, com a explicação do que está e do que não está incluído. Nunca exibir remuneração individual de assessores (D007).
- **Por quê:** o número ajuda o cidadão a entender o peso da equipe, mas apresentá-lo como exato seria enganoso.
- **Status:** aceita; revisar a metodologia antes de publicar.
- **Atualização (11/11/2026):** **substituída por D025.** Não haverá estimativas: o custo do gabinete sai do projeto, porque só se mostra o que se comprova.

## D018: Partido do ano pela filiação mais recente

- **Contexto:** o perfil com partido e UF só existe para quem está em exercício. Para os demais, é possível reconstruir o partido a partir das datas de filiação e a UF a partir dos mandatos (cobertura de 97,8% e 100% dos pares senador-ano).
- **Decisão:** o partido de um senador em um ano é a filiação mais recente até 1º de julho daquele ano; os casos sem filiação ficam como "não informado".
- **Por quê:** regra simples, reproduzível e documentada. A escolha do dia 1º de julho é arbitrária, e quem trocou de partido no meio do ano pode aparecer com o partido "errado" em parte do ano.
- **Status:** aceita; validar com casos conhecidos de troca de partido.
- **Atualização (11/11/2026):** o escopo caiu para os senadores em exercício (D026). Partido e UF ao longo do tempo valem só para eles; a reconstrução para ex-senadores deixa de ser necessária.

## D019: Atuação parlamentar na versão 2

- **Contexto:** votações, autorias, relatorias, discursos e apartes existem e são volumosos (estimativa de cerca de 300 MB em JSON para os 81 senadores). O significado de vários códigos de voto não foi verificado, e os discursos vêm só dos últimos 30 dias por padrão.
- **Decisão:** deixar a atuação para a versão 2 e guardar no banco apenas resumos (contagens e participação), nunca o JSON cru.
- **Por quê:** o MVP já cobre quem é, quanto ganha, quanto gasta, para onde vai e quem trabalha com o senador. Calcular presença com códigos que não entendemos geraria números errados sobre pessoas reais.
- **Status:** aceita.

## D020: O MVP não depende do modelo

- **Contexto:** a qualidade do modelo de anomalias ainda não foi testada, e não existe uma "resposta certa" para conferir os alertas.
- **Decisão:** o bloco "Fora do padrão" do MVP funciona com o modelo ou com um plano B de regra simples e explicável (mês acima de um limite de desvios do próprio histórico). O modelo só entra se passar na validação manual de uma amostra de alertas, cuja meta mínima é definida antes do teste.
- **Por quê:** evita publicar alertas sobre pessoas reais sem saber se fazem sentido, e impede que o projeto fique parado esperando o modelo.
- **Status:** aceita.
- **Atualização (12/11/2026):** o plano B virou o plano único do MVP, na forma mais simples possível: destaque do maior mês (D030).

## D021: Comparação lado a lado entra no MVP

- **Contexto:** o mantenedor quer que o cidadão possa colocar dois senadores lado a lado.
- **Decisão:** a tela de comparação faz parte do MVP: salário, cota usada, tamanho e custo estimado do gabinete e gasto por categoria. Duas séries, com cores validadas para daltonismo e contraste nos modos claro e escuro, e legenda sempre presente.
- **Por quê:** responde direto à pergunta mais natural do cidadão ("e o outro senador, gasta mais?"). Com só duas séries, o gráfico continua legível.
- **Cuidado:** se os senadores forem de estados diferentes, aparece o aviso de que a cota varia por estado.
- **Status:** aceita.
- **Atualização (18/11/2026):** a comparação **não traz custo estimado do gabinete**: a D025 aboliu estimativas. Ela traz salário, verba usada, equipe e gasto por categoria, cada um só para quem foi provado (D037); se um dos dois senadores não tiver um dado, a comparação mostra "sem dado" naquela linha.

## D022: Ranking nacional com contexto de estado e região

- **Contexto:** a cota varia por estado, então comparar totais sem contexto pode ser injusto. Ordenar só dentro do mesmo estado resolveria o problema, mas cada estado tem três senadores, e um ranking de três não ajuda ninguém.
- **Decisão:** o ranking é nacional por padrão, mostra o estado de cada senador, permite filtrar por estado, região e partido e exibe sempre o aviso sobre a cota. A normalização pelo limite de cada estado (percentual do limite usado) fica como melhoria futura.
- **Por quê:** é a opção mais honesta com o que sabemos hoje. O percentual do limite seria o número mais justo, mas a tabela oficial de limites por estado **não foi encontrada** e não vamos supor valores.
- **Status:** aceita; revisar quando a tabela for localizada.
- **Atualização (11/11/2026):** o aviso "a verba varia por estado" foi retirado, porque é uma afirmação sobre regra (D024). A justiça da comparação passa a ser mostrada com dados do próprio grupo, e o ranking só compara os senadores em exercício (D026).
- **Substituída em 30/11/2026** pela [D051](#d051-sem-ranking-entre-os-senadores): o site não terá ranking.

## D023: Critério para aprovar o modelo

- **Contexto:** o modelo de anomalias não tem "resposta certa" para conferência, e a decisão de publicar alertas sobre pessoas reais precisa de um critério fixado antes do teste.
- **Decisão (proposta do assistente, a confirmar pelo mantenedor):**
  1. Revisar **50 alertas** do modelo, sorteados com espalhamento por anos e senadores, e **25 meses sem alerta** sorteados.
  2. A avaliação é **às cegas**: o revisor vê o gráfico do mês contra o histórico do próprio senador, sem saber se o modelo o marcou.
  3. A pergunta é só "este mês é incomum para este senador?", e nunca "é irregular?".
  4. **Aprovado** se pelo menos **70%** dos alertas (35 de 50) forem considerados incomuns **e** o modelo não for pior que o plano B (regra simples) na mesma amostra.
  5. O modelo deve marcar poucos meses (meta em torno de 5% dos meses), senão vira ruído; a taxa será ajustada antes da revisão.
  6. Se ficar entre 60% e 70%, ampliar a amostra para 100 antes de decidir.
- **Por quê:** com 50 alertas, 70% de acerto tem margem de erro de mais ou menos 13 pontos, então é um teste grosseiro, mas já separa um modelo útil de um inútil. Incluir meses sem alerta evita aprovar um modelo que apenas marca muito. Comparar com o plano B impede que se pague complexidade sem ganho.
- **Observação:** os números (50, 25, 70%, 5%) são julgamentos, não resultados de pesquisa.
- **Status:** proposta aceita pelo mantenedor? **Pendente de confirmação.**
- **Atualização (12/11/2026):** **não se aplica ao MVP.** O critério só valerá se o modelo voltar na versão 2.

## D024: Sem camada jurídica

- **Contexto:** tentamos registrar a base legal de cada número (limite da cota por estado, salário, gabinete, escritório, moradia). A pesquisa mostrou que a tabela de 2026 por estado não foi localizada, que as fontes divergem sobre a norma do salário e que há um projeto de 2026 que pode mudar as regras de moradia. Cada lei e cada estado pedem uma interpretação.
- **Decisão:** o Senadados **mostra valores e ajuda a interpretá-los**: o que o número é, de onde vem, como se compara. **Não afirma se algo está dentro ou fora da lei**, não exibe limites legais nem "quanto pode". Cada pessoa pesquisa a legislação por conta própria, e o site indica onde começar (o portal oficial do Senado).
- **Por quê:** o projeto é forte no que o Senado publica como dado. Interpretar a lei exige uma responsabilidade que o projeto não tem, e um erro jurídico sobre pessoas reais seria o pior tipo de erro. Também reduz a manutenção.
- **O que sai:** as linhas "quem tem direito" e "quanto pode", a caixa "Ver o que diz a lei", a barra de percentual do limite e as etiquetas "a confirmar". O arquivo `docs/regras-legais.md` **não será criado**.
- **O que entra:** "O que é" nas palavras do próprio Senado, "De onde vem este número" e "Como pesquisar mais".
- **Status:** aceita.

## D025: Só o comprovado (a prova real)

- **Decisão:** todo número exibido precisa ter (1) um campo oficial de origem, (2) uma consulta documentada que o reproduza, (3) um teste automático e (4) uma data. Quando houver duas ou mais fontes do Senado para o mesmo número, elas devem concordar.
  - **Idêntico:** mostra.
  - **Divergência explicada e documentada:** mostra, com a explicação visível.
  - **Divergência inexplicada:** **não mostra** ("dado em verificação").
  - **Fonte única:** mostra com a etiqueta "fonte única: Senado", depois de checagens internas (as partes somam o total, sem duplicados, sem valores impossíveis).
  - **Sem estimativas:** nada que dependa de inferência não comprovada.
  - **Falha fechada:** se uma checagem quebrar num dia, o número fica oculto e o motivo vai para o relatório de verificações.
  - **Página pública "Verificações"** com as checagens e as divergências encontradas, agregadas e sem nomes.
- **O que a prova real prova:** que as bases do Senado concordam entre si e de onde o número nasce. **Não é uma auditoria**: se todas estiverem erradas do mesmo jeito, não percebemos. O site diz isso.
- **Evidência inicial:**
  - Cota de 2026: das despesas detalhadas contra o resumo de cada senador, **72 de 79 batem no centavo**. As 7 diferenças são exatamente linhas sem categoria (60 linhas, R$ 164.450,50), que a API inclui e o resumo não.
  - Moradia: resumo e lista pareciam divergir em 12 senadores. O resumo bate com a página mensal do Senado nos 12; 9 são explicados pelo período diferente (a lista cobre só o mês de emissão) e 3 seguem pendentes.
- **Substitui:** D017 (estimativa de custo do gabinete).
- **Status:** aceita.
- **Atualização (12/11/2026):** **na tela não há selos nem avisos.** Saem as etiquetas "comprovado" e "fonte única" e a caixa "dado em verificação": o que não se comprova **simplesmente não aparece**, e a lista do que está pendente fica só na página "Verificações". Em cada número, "De onde vem este número" segue um molde fixo, em linguagem simples, com três partes: **onde o Senado publica**, **como chegamos neste número** e **atualizado em**, com o link para o portal do Senado.
- **Atualização (12/11/2026):** **regra de grupo, "tudo ou nada".** Uma informação que vale para todos os senadores só aparece se todos os senadores em exercício a tiverem e se os dados baterem para todos. Se um só falhar, ninguém a recebe. Assim o site nunca mostra um dado para uns senadores e esconde de outros.
- **Atualização (12/11/2026):** **exceção à regra de tudo ou nada: dados de contato.** Telefone e e-mail aparecem para quem os tem; quem não tem, simplesmente não mostra, porque é uma informação de contato e não uma comparação entre senadores.
- **Atualização (18/11/2026):** **a conferência só vale se as duas bases forem baixadas no mesmo dia.** Ao refazer a cota de 2026 com os dados do mesmo dia, o resultado passou de "72 de 79 idênticos" para **74 de 81 idênticos e 7 explicados, nenhuma divergência sem explicação**. A diferença veio de o Senado ter atualizado os dados e de o número de linhas sem categoria da primeira medição incluir ex-senadores (agora: 59 linhas e R$ 162.260,84 entre os senadores em exercício). Detalhes em [verificacoes.md](verificacoes.md). A verificação automática do pipeline deve baixar tudo junto e registrar a data. (A contagem foi refeita depois pelo código ([D035](#d035-verificação-automática-da-cota-por-categoria-na-mesma-foto-dos-dados)): **73 idênticos e 7 explicados, entre os 80 senadores com valores**; Jorge Kajuru, sem valores nos dois lados, não entra na conta.)

## D026: Só senadores em exercício

- **Contexto:** são 81 em exercício (70 titulares e 11 suplentes), com 39% dos registros e 47% do valor do histórico. Quase todas as fontes ricas (resumo, benefícios, folha, escritórios, equipe) existem só para eles. Aposentados, pensionistas e ex-senadores antigos são pouco procurados. **54 dos 81 mandatos terminam em 2027.**
- **Decisão:**
  - O escopo é o conjunto de senadores em exercício, definido todo dia pela **lista oficial do Senado**. Os suplentes em exercício entram (confirmado pelo mantenedor em 12/11/2026). Quem tiver poucos meses de dados no período aparece com "poucos meses de dados" e fica fora das comparações.
  - **Entra** quando aparece na lista (a página mostra "sem dados ainda" até haver dados).
  - **Sai do site e da API** quando deixa a lista, inclusive quem terminar o mandato em 2027. **Não há arquivo.**
  - O histórico de cada senador em exercício **desde 2008** é mantido, porque pertence à pessoa.
  - **Aposentados, pensionistas e ex-senadores ficam fora.**
  - **Regra de agregado:** nenhum total, mediana ou ranking diz "do Senado" fora desse grupo. Toda comparação diz "entre os senadores em exercício em [data]".
- **Por quê:** concentra o projeto onde os dados são mais ricos e conferíveis, e reduz a base em 61% (de 398.624 para 153.901 registros).
- **Dados de quem sai são apagados** (decidido em 11/11/2026): no dia em que o senador deixa a lista, saem do banco de dados, dos arquivos brutos locais, do site e da API. O repositório nunca guarda dados crus (D014), então não há o que apagar no histórico do git.
- **Consequência:** a virada de fevereiro de 2027 pode retirar até 54 páginas de uma vez. Os totais e rankings são recalculados só com quem continua em exercício.
- **Status:** aceita.
- **Atualização (23/11/2026):** o histórico de cada senador desde 2008 **deixou de ser mantido**: o projeto processa só o ano atual e o anterior ([D048](#d048-só-o-ano-atual-e-o-anterior-com-troca-de-ano-na-página-do-senador)). O resto da decisão (só quem está em exercício, e apagar quem sai) continua valendo.

## D027: Como conferir os dados

- **Canais oficiais do Senado, testados em 11/11/2026, sem chave:** API de despesas da cota e CSV; API de recursos por senador com `?ano=` (2023, 2025 e 2026 testados); página de transparência de cada senador e sua exportação em CSV e JSON; página mensal de benefícios; relatório de moradia do mês.
- **Limite:** todos vêm do mesmo sistema (o Sistema Cotas, da Secretaria de Finanças, Orçamento e Contabilidade). Provam a consistência e a origem, não a independência.
- **Fora do Senado:** o Internet Archive acusa uma cópia do CSV de 2024, mas não consegui listar nem ler as cópias (**a testar**). O TSE serviria só para identidade (versão 3). O Portal da Transparência do Governo Federal não mostrou sinal de cobrir a cota por senador (*não verificado*).
- **Status:** aceita; testes pendentes.
- **Atualização (31/12/2026):** os testes pendentes viraram as verificações automáticas (D035 em diante) e a leitura do portal (P05, [D057](#d057-prova-dos-dados-promessas-escritas-primeiro-e-um-teste-para-cada-uma)). A cópia no Internet Archive não foi testada.

## D028: Gastos fora da cota e moradia entram, só provados

- **Gastos fora da cota:** o resumo do Senado traz seis itens "não inclusos nas cotas" (diárias de viagens oficiais, ressarcimento de passagens, material de consumo, Correios, impulsionamento em mídias sociais e passagens aéreas pela ATC 2/2023). Em 2026 somam cerca de R$ 8,5 milhões nos 81 senadores. Entram com a etiqueta de **fonte única**, e o histórico vem de `?ano=` (profundidade a confirmar).
- **Moradia:** aparece **mês a mês**, como o próprio Senado mostra. A lista de benefícios cobre só o mês de emissão e o resumo cobre o ano, por isso as duas pareciam divergir. Só entram os casos provados; os 3 pendentes ficam sem informação.
- **Status:** aceita.
- **Atualização (12/11/2026):** os gastos fora da cota entram sem selo de "fonte única"; "De onde vem este número" explica em palavras simples que o Senado informa só o total do ano de cada item e que o valor é copiado sem alteração.
- **Correção (12/11/2026):** cada item fora da cota tem uma página própria com o valor **mês a mês** no portal do Senado, sem nota fiscal nem fornecedor. O texto da tela passa a dizer, com precisão: "estes valores não fazem parte da verba (cota); o Senado os lista à parte; nos dados que usamos, não consta se o dinheiro é reembolsado ao senador ou pago direto pelo Senado".
- **Atualização (12/11/2026):** **os gastos fora da cota saem do MVP.** O bloco confundia o cidadão e não há como afirmar, com os dados do Senado, se o dinheiro é reembolso ao senador ou pagamento direto. Fica só a moradia. Os achados continuam registrados em `docs/fontes-de-dados.md`, e o assunto pode voltar se houver uma explicação precisa.
- **Atualização (18/11/2026):** a moradia ganhou verificação automática com quatro fontes, e os casos pendentes passaram de 3 para 4 (a defasagem entre a lista de novembro e a página mensal, que vai até outubro). Ver [D039](#d039-verificação-automática-da-moradia-mês-a-mês).

## D029: Identidade visual

- **Logo:** o nome **senadados** em minúsculas, em Bricolage Grotesque extra-bold, com o "o" desenhado como um anel de gráfico de rosca **todo verde (#c8f53a), sem contorno**. Em fundo claro as letras são pretas; em fundo escuro, brancas; em fundo verde, o anel é preto.
- **Favicon:** o anel verde sobre quadrado preto de cantos arredondados. Arquivos em `design/assets/`: `favicon.svg` e PNG de 32, 180 e 512 px (o `.ico` não foi gerado). A folha da marca está em `design/identidade.html`.
- **Perfil do senador:** estrutura de perguntas que abrem (opção 3), lateral fixa com os dados do senador (opção 4) e barras com percentual (opção 1). **Sem numeração** nas perguntas e **sem "Abrir todas"**.
- **Comparação com os outros senadores:** **três faixas** ("usam menos", "faixa do meio", "usam mais").
- **Fontes:** Fraunces nos títulos e Hanken Grotesk no texto. O verde-limão é o realce.
- **Cuidados:** o anel verde fica discreto em fundo claro, e a logo é um conceito: a versão final pede um designer.
- **Status:** aceita.
- **Atualização (30/11/2026, a pedido do mantenedor): o site ganhou todos os ícones.** O ensaio do [teste](testes.md) mostrou que o site não tinha nenhum. Em `web/public/` ficam o ícone da aba (`favicon.ico` com 16, 32 e 48 pontos, e `icon.svg`), o da tela de início do iPhone (`apple-touch-icon.png`, 180), os do Android (192 e 512, comuns e recortáveis) e o `manifest.webmanifest`. São gerados de `design/assets/favicon.svg` por `ferramentas/marca/gerar_icones.mjs`, no Chrome já instalado. Nos ícones que o aparelho recorta, o fundo vai até a borda e o anel é menor (70% da largura no iPhone, 62% no Android), para não ser cortado. O manifest usa `display: browser`: o atalho abre no navegador, com o voltar e a barra de endereço. **Descartado:** o modo de aplicativo (`standalone`), que esconderia esses controles.
- **Atualização (12/11/2026):** a explicação "De onde vem este número" foi padronizada (onde o Senado publica, como chegamos, atualizado em). Os valores acima de cada barra do gráfico mensal ganharam a unidade ("29 mil") e uma legenda ("R$ 29 mil = R$ 29.000"). O escritório de apoio sai da tela do perfil, porque não se comprova.
- **Atualização (12/11/2026):** a coluna da esquerda ganhou a seção **Contato** (gabinete, telefone e e-mail, só para quem tem). A pergunta do gabinete voltou a ser só a equipe. **Quebras de linha:** em vez de exceções por elemento, há uma regra geral: dinheiro ("R$ 33.800,00"), telefone, data e palavras com hífen (como "auxílio-moradia") nunca se separam; e-mail só quebra no "@"; frases curtas ganham quebra equilibrada. Cada fato do cartão do salário fica na sua própria linha. O resumo de 2026 passa a ter **seis cartões**; o sexto está **a definir**.
- **Atualização (12/11/2026):** a coluna da esquerda voltou ao básico (cargo, mandato, salário, verba, equipe), sem a seção Contato. O **sexto cartão do resumo é "Posição entre os senadores"** ("Faixa do meio", "Usam menos" ou "Usam mais"), e o cartão da verba ficou só com o valor e a média mensal. Ordem dos cartões: salário, verba, posição, maior mês, equipe e moradia.
- **Atualização (12/11/2026):** o bloco de categorias usa **nomes curtos** derivados dos oficiais (por exemplo, "Locomoção, hospedagem e alimentação", em vez de "…combustíveis e lubrificantes"), sem tentar listar tudo o que cada categoria inclui. A tabela de equivalência está em `docs/fontes-de-dados.md`, e o nome completo fica na página do senador no Senado. A resposta fechada do bloco passou a mostrar o nome da maior categoria ("Locomoção: 33%"), e não mais "Viagens".

- **Atualização (19/11/2026):** as fontes passam a ser **hospedadas no próprio site**, e não mais carregadas do Google Fonts ([D046](#d046-site-em-nextjs-16-com-exportação-estática-fontes-hospedadas-e-testes-com-vitest)).

## D030: Destaque do maior mês no lugar do alerta "fora do padrão"

- **Contexto:** o alerta do MVP seria uma regra simples ("o mês passou de X vezes a média") ou um modelo de computador. Os dois pedem um limite escolhido por nós, e a expressão "fora do padrão" pode soar como acusação. O modelo ainda precisaria de validação (D023).
- **Decisão:** não há alerta. O gráfico mês a mês da verba **destaca o mês de maior valor** ("Maior mês: março, R$ 43 mil"). É só um fato, que qualquer pessoa confere no próprio gráfico. O modelo de anomalias (Isolation Forest) sai do MVP e fica para a versão 2, opcional.
- **Por quê:** combina com "só o comprovado" (D025) e com "sem julgamento" (D024): não há limite arbitrário nem palavra que sugira culpa. Também tira do MVP o trabalho de validar um modelo, e o endpoint de alertas.
- **Custo:** o destaque aparece todo mês, mesmo quando não há nada de estranho. Quem quiser investigar o que o pico significa faz isso por conta própria.
- **Substitui:** o alerta "fora do padrão" do escopo e a necessidade da D023 no MVP.
- **Status:** aceita.

## D031: Onde fica o gabinete (endereço) entra; telefone, e-mail e escritório de apoio ficam fora

- **Contexto:** para substituir o bloco dos gastos fora da cota, o mantenedor pediu "onde encontrar o senador", com a regra de que **só entra se todos tiverem o dado**.
- **Prova real nos 81 senadores em exercício** (API do Senado contra a página de cada senador no portal de transparência):
  - **Endereço do gabinete:** bate nos **81**.
  - **Telefone:** 66 iguais; em **15, a página traz números a mais** que a API. A API nunca lista mais de 2 números e a página lista até 4, o que sugere que a API corta em 2 (não confirmado pelo Senado).
  - **E-mail:** **sem divergência** (a diferença inicial era uma quebra de linha no fim do texto). Mas **2 suplentes não têm e-mail** em nenhuma das fontes.
  - **Escritório de apoio:** 74 de 75 batem entre duas bases, 2 senadores divergem e 3 escritórios não têm endereço.
- **Decisão:** entra **só o endereço do gabinete**, dentro do bloco "Gabinete: onde fica e quantas pessoas?". Telefone, e-mail e escritório de apoio **não aparecem para ninguém**, pela regra de tudo ou nada.
- **Pode mudar:** o **telefone** poderia entrar se a página do portal for tratada como referência (ela traz os números completos, e todos os 81 têm telefone), copiando o texto exatamente como o Senado publica. Fica registrado como alternativa, aguardando decisão do mantenedor. O **e-mail** só entraria se todos tivessem, e 2 suplentes não têm.
- **Status:** aceita.
- **Atualização (12/11/2026):** **decisão revista pelo mantenedor.** Entram o endereço do gabinete, o **telefone** (copiado da página do portal, que traz os números completos, exatamente como o Senado publica) e o **e-mail**. Para quem não tem um deles (2 suplentes sem e-mail), o campo **não aparece**: contato é uma exceção à regra de tudo ou nada. Os contatos ficam **na coluna da esquerda**, junto dos outros dados do senador. O **escritório de apoio** continua fora.
- **Atualização (12/11/2026):** os contatos **voltaram para a pergunta do gabinete** (a coluna da esquerda ficou apertada). A pergunta passou a se chamar "Gabinete: onde fica, contato e equipe", com **Onde fica**, **Como falar** e **Equipe**. **Telefones:** o Senado escreve vários números de forma abreviada ("3303-6187 / 6188 / 6183"). O site mostra **cada número completo, um por linha** ("(61) 3303-6187", "(61) 3303-6188", "(61) 3303-6183"). A regra de expansão é mecânica (o início do primeiro número vale para os seguintes) e foi conferida contra a API nos 81 senadores: reproduz exatamente os números da API em todos os casos. O número de fax que aparece em alguns casos **não é exibido**.

## D032: Organização do repositório e dos documentos

- **Contexto:** antes do primeiro código, o repositório tinha um documento de fontes com mais de 300 linhas misturando fontes, resultados de conferências e achados que saíram do escopo, e a pasta de design tinha várias páginas de exploração.
- **Decisão:** (1) `docs/fontes-de-dados.md` descreve **só as fontes** (o que existe, formato, qualidade, termos); (2) `docs/verificacoes.md` guarda **os resultados das conferências** e as pendências de prova; (3) `docs/README.md` é o índice; (4) cada pasta tem um `README.md` curto dizendo o que é; (5) a pasta `design/` guarda só o protótipo final e a folha da marca, e as páginas de exploração foram apagadas (o histórico git e as decisões D021, D029 e D030 registram o que foi escolhido); (6) dados de quem saiu do mandato e as amostras parciais foram apagados de `data/raw/`.
- **Por quê:** quem pegar o projeto precisa achar cada coisa em um lugar só, e achados fora do escopo viram ruído. Apagar o que não vale mais segue D026.
- **Alternativas descartadas:** manter as páginas de exploração "por histórico" (o git não as tem ainda, mas as decisões já registram o raciocínio); um único documento grande (difícil de manter coerente).
- **Status:** aceita.
- **Exceção (04/12/2026):** a pasta `.github/` não tem `README.md` próprio. O GitHub mostra um `README.md` de `.github/` no lugar do README da raiz, na página do repositório, e isso escondeu o README principal de 03 a 04/12/2026. A explicação da rotina fica em `.github/workflows/README.md`.
- **Atualização (31/12/2026, do mantenedor):** o item (4) passa a valer para as **pastas principais**. Uma subpasta é explicada no `README.md` da pasta de cima quando o nome não basta. **Por quê:** nomes como `src` e `tests` se explicam sozinhos, e um README a mais é outro texto para manter em dia. **Descartado:** criar um README em cada subpasta.

## D033: Coleta local que só grava quem está em exercício

- **Contexto:** a ordem de construção começa pelo pipeline de despesas. A API de despesas devolve também ex-senadores (em 2024, 16 dos 88 senadores da despesa não estão na lista de quem está em exercício), e a D026 manda que os dados de quem saiu não fiquem guardados. Os arquivos baixados à mão em 11/11 trazem esses ex-senadores, apesar do que a D032 registrou.
- **Decisão (18/11/2026):**
  - O código fica em `pipeline/`, em Python com uv, httpx, pytest e ruff. Pandas e Pandera entram na etapa de validação e limpeza, não antes.
  - A coleta baixa a lista dos senadores em exercício e as despesas de cada ano pela API, e **grava só as despesas de quem está na lista**. O que a API devolve é gravado sem alteração.
  - A coleta **não sobrescreve** arquivo existente, a menos que se peça, e **para com erro** se o Senado devolver um formato inesperado ou uma lista vazia (falhar fechado).
  - Por enquanto os dados ficam **só em arquivos locais** (`data/raw/`). O banco no Neon fica para a etapa do banco; o formato local dos dados limpos (Parquet ou SQLite) será escolhido na etapa de limpeza.
- **Por quê:** o arquivo local não exige conta nem rede para testar, e é o Plano B já previsto na D002. Filtrar ao gravar cumpre a D026 sem depender de apagar depois. Não sobrescrever evita perder dados sem querer.
- **Descartado:** começar já no Neon (obriga a criar conta e conexão antes de existir algo funcionando).
- **Consequência:** a coleta traz mais linhas do que os arquivos antigos filtrados (2026: 16.033 contra 15.636), porque o Senado continuou publicando entre 11/11 e 18/11. Essa diferença vem da atualização da fonte, e não foi investigada linha a linha.
- **Executado em 18/11/2026:** os 19 arquivos de despesas foram baixados de novo e substituíram os antigos: 154.298 registros, nenhum de fora da lista, 80 senadores com despesa (a documentação de 11/11 falava em 79 de 81; o 80º é Leany Lemos, que ganhou a primeira despesa depois de 11/11; só Jorge Kajuru segue sem despesa).
- **Status:** aceita.

## D034: Limpeza com validação, em SQLite local, sem nome nem documento de pessoa física

- **Contexto:** a coleta (D033) grava o que o Senado devolve. Antes de qualquer número aparecer, os dados precisam ser validados e limpos, com cada regra provada por teste. Medi os dados reais de 18/11/2026 (154.298 despesas) para escrever as regras.
- **Decisão (18/11/2026):**
  - **Validação com Pandera em dois momentos:** o que o Senado entrega (colunas exatas, tipos, `id` único, mês de 1 a 12, valor com no máximo 2 casas) e o que o pipeline produz. Coluna nova ou faltando, `id` repetido ou valor impossível **quebram a execução e nada é gravado**.
  - **Categoria vazia vira "Sem categoria".** Categoria nova do Senado passa, com o nome oficial.
  - **Valor em centavos inteiros**, para as somas baterem no centavo sem erro de arredondamento.
  - **Fornecedor classificado pelo documento:** `empresa` (CNPJ no formato certo e com dígitos verificadores válidos), `pessoa_fisica` (CPF mascarado ou com 11 dígitos), `sem_documento` (o Senado não informou; só 2008 e 2009) e `outro` (qualquer outro formato, mantido como veio).
  - **Pessoa física não leva nome nem documento** para os dados limpos (D008, aplicada já na limpeza). Os brutos seguem em `data/raw/`, fora do git.
  - **Documento fora do padrão não é corrigido.** Testei a hipótese de CNPJ que perdeu zeros à esquerda: completando com zeros, só 2 dos 54 casos de 12 ou 13 dígitos têm dígitos verificadores válidos, então a hipótese não se sustenta e nada é inferido (D025). Ficam como `outro`.
  - **Data fora do intervalo de 1º/1/2008 até o dia da coleta (ou malformada) some, e a linha é marcada** (`data_fora_do_esperado`), sem tentar adivinhar a data certa. A linha **continua na soma**. Em 18/11/2026 são 34 linhas: anos como 0023, 0201, 0204 e 1201, datas antigas como 1965 a 2006 e 4 datas futuras.
  - **Descrição, número do documento e nome do senador da despesa não seguem** para os dados limpos: o MVP não os usa (o nome vem da lista de senadores), e o bruto continua disponível pelo `id`.
  - **Formato local: SQLite** (`data/limpo/senadados.sqlite`, fora do git), gravado de forma atômica: se qualquer validação falhar, o banco anterior fica intacto.
- **Por quê:** SQLite já vem com o Python (sem dependência nova), aceita as consultas SQL das verificações e tem o mesmo desenho que as tabelas do Neon depois. Parquet exigiria uma biblioteca grande sem ganho para 154 mil linhas. Tirar nome e documento de pessoa física na origem é mais seguro do que confiar em esconder depois.
- **Descartado:** Parquet (dependência a mais); corrigir documentos por suposição (viola D025); apagar as linhas de data ruim (a despesa existe e entra no total, só a data não se sustenta).
- **Resultado em 18/11/2026:** 154.298 despesas limpas (nenhuma perdida), soma de R$ 213.008.569,15 igual à dos arquivos brutos, 276 sem categoria, 34 datas fora do esperado, 56 documentos fora do padrão. A cota de 2026 conferida contra o resumo do mesmo dia deu **74 idênticos, 7 explicados e 0 sem explicação**; essa conferência foi feita por um roteiro avulso, e **a verificação automática ainda não existe**. A conferência feita pelo código está em [D035](#d035-verificação-automática-da-cota-por-categoria-na-mesma-foto-dos-dados): 73 idênticos e 7 explicados, entre os 80 senadores com valores.
- **Trava de coerência da coleta (18/11/2026):** a limpeza recusa dados em que as despesas de algum ano são mais antigas que a lista de senadores usada para filtrá-las, ou sem data de coleta. Sem isso, atualizar só um ano deixaria um senador novo sem o histórico dos outros anos, e ninguém perceberia. A correção é recoletar todos os anos.
- **Status:** aceita.

## D035: Verificação automática da cota por categoria, na mesma foto dos dados

- **Contexto:** a D025 manda provar cada número comparando bases do Senado. A cota de 2026 tinha sido conferida por um roteiro avulso, e a lição de 18/11/2026 mostrou que bases de dias diferentes geram divergências falsas.
- **Decisão (18/11/2026):**
  - A verificação virou código (`pipeline/`, `python -m senadados_pipeline.verificacao`). Para cada senador e ano, compara as despesas **por categoria** com o resumo oficial (`recursos-utilizados`), e não só o total. As 7 categorias do resumo têm uma tabela fixa de equivalência com os nomes oficiais das despesas.
  - Resultados: **`identico`** (todas as categorias batem no centavo), **`explicado`** (batem, e só faltam as linhas sem categoria, que o resumo não conta) e **`sem_explicacao`** (qualquer outra diferença, categoria desconhecida ou resumo que não soma o próprio total). Esta última **oculta o número** (falhar fechado) e registra o motivo.
  - **Mesma foto dos dados:** a coleta registra a data e a hora de cada download em `data/raw/coleta.json`. A verificação **se recusa a rodar** se a lista de senadores, as despesas do ano ou o banco limpo não forem de hoje. O resumo é baixado no momento da verificação.
  - O resultado fica no banco limpo (`verificacao_cota`, por senador e ano, e `verificacoes`, o resumo por ano), para a página "Verificações" ler depois.
  - Pares senador-ano sem valor nos dois lados não entram na contagem.
- **Resultado em 18/11/2026 (2008 a 2026, 1.539 consultas de resumo, cerca de 3 minutos):**
  - **2010 a 2026: nenhuma divergência sem explicação.** Em 2026, 73 idênticos e 7 explicados.
  - **2008 e 2009: 5 senadores sem explicação em cada ano.** O resumo de 2008 vem vazio, e o de 2009 é menor que as despesas. **O motivo não foi confirmado**; só o Senado pode explicar. Pela D025, a cota desses anos **não aparece** e o histórico da cota começa em 2010.
- **Por quê:** comparar por categoria é mais forte do que comparar o total (categorias trocadas com o mesmo total seriam percebidas), e o site mostra o valor por categoria. A trava de "mesma foto" impede a falha que cometi no começo da investigação.
- **Limites:** prova consistência entre bases do mesmo sistema do Senado, não é auditoria (D027). Só cobre a cota; gabinete, salário, moradia e contato ainda não têm verificação automática. O resumo de 2008 e 2009 pode ser limitado do lado do Senado, e isso **não foi confirmado**.
- **Status:** aceita.
- **Atualização (23/11/2026):** os resultados de 2010 a 2024 e o caso de 2008 e 2009 são **registro histórico** de 18/11/2026; a verificação roda hoje só para o ano atual e o anterior ([D048](#d048-só-o-ano-atual-e-o-anterior-com-troca-de-ano-na-página-do-senador)).

## D036: Verificação automática da equipe do gabinete, por vínculo

- **Contexto:** a D015 manda mostrar só o **número** de pessoas do gabinete, do resumo oficial, e a D025 exige prova antes de exibir. Em 11/11 o resumo somava 1.723 pessoas e a lista de servidores 1.722, e a diferença de uma pessoa não estava explicada.
- **Decisão (18/11/2026):**
  - A verificação virou código (`python -m senadados_pipeline.equipe`). Para cada senador, compara o total e a quebra por vínculo (comissionado, efetivo, requisitado) do resumo oficial com a lista de servidores ativos lotados no gabinete, **sem contar o próprio senador** (vínculo "parlamentar", que consta na lista).
  - **Nomes de servidores nunca são guardados** (D007): a lista é contada por gabinete e vínculo na hora do download, e só as contagens vão para o disco.
  - Resultados: `identico` ou `sem_explicacao`. Não existe "explicado", porque não há diferença conhecida entre as duas fontes.
  - **A ligação senador-gabinete é pelo nome**, porque a lista de servidores não traz o código do parlamentar. Regra: nome igual (sem acento e sem caixa) e, só quando houver uma única possibilidade, um nome inteiro dentro do outro em palavras (`Nelsinho Trad` e `Nelsinho Trad Filho`). Quem não se liga fica sem explicação. A contagem de pessoas é a segunda barreira contra uma ligação errada.
  - Mesma regra da cota: só roda com a lista de senadores e o banco limpo do mesmo dia, e o resultado vai para o banco limpo (`verificacao_equipe`, e uma linha `equipe` em `verificacoes`).
- **Resultado em 18/11/2026:** 81 gabinetes, **80 idênticos** (total e cada vínculo) e **1 sem explicação**: no gabinete de Camilo Santana o resumo traz 1 efetivo que a lista de ativos não tem (28 contra 27 pessoas). Testei e descartei duas hipóteses: servidor fora da lista de ativos (as listas completa, de efetivos e de exercício provisório não o trazem) e servidor cedido de outro órgão (os 4 cedidos do gabinete já estão entre os comissionados). Só o Senado pode explicar.
- **Consequência (substituída pela [D037](decisoes.md#d037-exibição-por-tipo-de-dado-e-freio-de-segurança)):** pela regra de tudo ou nada (D025), a equipe
- **Dados locais:** `data/raw/folha/servidores_ativos.json` (de 11/11) trazia nomes de servidores. O pipeline novo não o usava, e ele foi **apagado em 18/11/2026**, a pedido do mantenedor, junto com as cópias temporárias que continham nomes.
- **Limites:** prova consistência entre bases do mesmo sistema do Senado, não é auditoria (D027). A ligação por nome é frágil se um nome mudar, e nesse caso o gabinete cai em "sem explicação" em vez de receber um número errado.
- **Status:** aceita.

## D037: Exibição por tipo de dado e freio de segurança

- **Contexto:** a regra "tudo ou nada" (D025) foi escrita para a comparação entre senadores: se um senador faltasse num ranking, a posição de todos ficaria distorcida. Ao verificar a equipe do gabinete (D036), 80 de 81 gabinetes bateram nas duas bases do Senado e 1 não, e a regra escondia a equipe dos 81 por causa de 1.
- **Decisão (18/11/2026):** os dados passam a ter **duas classes**.
  1. **Dado que compara senadores** (ranking, posição entre os senadores, mediana): segue **tudo ou nada**. Só aparece se todos em exercício o tiverem e baterem.
  2. **Dado descritivo de cada senador** (contato, equipe do gabinete): aparece **para quem foi provado**, e fica oculto para quem não foi, sem aviso no perfil. O gabinete oculto é listado na página "Verificações".
  - **Freio de segurança:** se mais de **5%** dos senadores falharem num dado descritivo, ele some para todos. Uma falha isolada é uma discrepância da fonte; muitas juntas indicam problema na nossa ligação ou mudança na API do Senado. O 5% é um julgamento, e não um número pesquisado. Com 81 senadores, até 4 falhas ainda permitem exibir.
  - **Ao criar um dado novo, classificá-lo** numa das duas classes e registrar qual.
- **Por quê:** a equipe é uma contagem descritiva e não entra em ranking, então esconder 80 números provados por causa de 1 só empobrece o site sem proteger ninguém. O que fere a credibilidade é mostrar um número que não se prova, e isso continua proibido. Mostrar o que bate e listar o que foi escondido passa mais rigor do que esconder tudo. O contato (D031) já abria esse precedente.
- **Resultado em 18/11/2026:** a equipe aparece para os 80 gabinetes idênticos e fica oculta no de Camilo Santana (1 efetivo a mais no resumo, sem explicação). A verificação diária mostra o gabinete de volta sozinha quando o Senado explicar ou corrigir.
- **Implementação:** a coluna `exibir` da tabela `verificacao_equipe` no banco limpo. Quem ler o banco (a API e o site) usa `exibir`, e **trata a ausência da tabela como "não verificado"**.
- **Altera:** a consequência da D036 e o texto da regra de tudo ou nada na D025 (que continua valendo para dados que comparam).
- **Status:** aceita.
- **Atualização (03/12/2026):** no **salário**, o freio passou a contar só as falhas que podem ser defeito nosso ou mudança do Senado; e a carga ganhou uma guarda contra quedas em relação ao que está no ar. Ver a [D058](#d058-freio-do-salário-por-causa-da-falha-e-guarda-antes-de-gravar).
- **Atualização (19/11/2026):** "o gabinete oculto é listado na página Verificações" passa a valer **em contagem**: a página mostra quantos ficaram ocultos em cada verificação, com um motivo de uma lista fechada. **Nomes de senadores só aparecem na seção de divergências**, onde há prova em imagem ([D038](#d038-documento-público-de-divergências-com-prova-em-imagem)), o que concilia esta decisão com o `escopo.md` §4.5. Ver [D042](#d042-banco-no-neon-só-dados-agregados-dois-esquemas-e-carga-repetível).

## D038: Documento público de divergências, com prova em imagem

- **Contexto:** a verificação (D035 e D036) achou diferenças entre publicações do próprio Senado. A primeira ideia era enviar um pedido de esclarecimento ao Senado. O mantenedor preferiu **mostrar as diferenças publicamente**, sem prometer buscar respostas.
- **Decisão (18/11/2026):** o projeto passa a ter o documento `docs/divergencias-nos-dados-do-senado.md`, que vira a seção "Onde os dados do Senado não batem entre si" do site. Regras:
  - **Só entra o que tem print.** Cada caso mostra uma captura da tela ou do relatório do próprio Senado (recortada, **sem a foto do senador**), ou, para arquivos de dados, uma tabela feita pelo Senadados com linhas copiadas sem alteração e **etiquetada como montagem do Senadados**. Contagens sobre todos os senadores são declaradas como feitas pelo Senadados.
  - **Texto neutro e fácil de entender:** não diz qual número está certo, não diz o motivo, não acusa ninguém e **não diz que o projeto vai atrás de respostas**.
  - **Cada caso traz o passo a passo para conferir** e a data e hora da captura.
  - **Os nomes dos senadores aparecem**, porque a diferença está na publicação por senador e o print mostra o nome. Isso altera a linha do `escopo.md` §4.5 que dizia "sem nomes" para a página de verificações como um todo; a regra vale para a página agregada, e não para esta seção.
  - **Dados de servidores:** nenhuma imagem mostra nome de servidor. O arquivo local `servidores_ativos.json`, que tinha nomes, foi apagado.
- **Casos publicados em 18/11/2026:** (1) tela de um gabinete com 27 pessoas contra 28 na exportação da mesma página; (2) o rótulo "Gabinete" com totais diferentes (a tela inclui estagiários e terceirizados, a exportação não); (3) cota de 2008 e 2009 de cinco senadores, em que a tela mostra menos que o arquivo de despesas; (4) linhas sem categoria que a tela não conta; (5) notas com data de ano 0204 e 0202.
- **Achados novos que a captura trouxe:**
  - A **tela do portal e a exportação da mesma página divergem** no bloco de pessoal de um gabinete. Isso reforça que o resumo da API (D015) e a tela não são a mesma coisa, e a tela está de acordo com a lista de servidores.
  - O **número "equipe" depende da definição.** O Senadados usa o do resumo (comissionados, efetivos e requisitados) e **deve dizer o que ele inclui**, para o cidadão que comparar com a tela (que soma estagiários e terceirizados) não achar um dos dois errado.
- **Cuidados:** os prints são fotos de 18/11/2026 e podem deixar de refletir a tela se o Senado atualizar os dados (de fato, a divergência do item 1 foi vista também na API às 16h46, e pode ser corrigida a qualquer momento). Os recortes não mostram foto de senador. A responsabilidade por manter o documento correto é do projeto: se o Senado corrigir um caso, ele deve ser atualizado ou retirado.
- **Status:** aceita.
- **Atualização (23/11/2026):** as 11 imagens foram **refeitas** com a captura de 23/11/2026 (telas e exportações do Senado fotografadas num Chrome sem janela, e as tabelas "montagem do Senadados" refeitas dos arquivos oficiais baixados no dia). Os mesmos cinco casos continuam valendo; mudaram só números de Hamilton Mourão (o total na tela passou a R$ 448.186,05 e o do arquivo, a R$ 483.186,05, com a mesma diferença de R$ 35.000,00) e as horas. As **contagens sobre todos os gabinetes** (80 de 81 e 79 de 81) são de 18/11/2026 e **não foram refeitas**; o texto diz isso. A página "Verificações" do site mostra o dia da captura e avisa que, se o Senado atualizar os dados, o que está lá pode deixar de valer. Os prints não se atualizam sozinhos: quando o Senado mudar um caso, as imagens precisam ser refeitas à mão.
- **Atualização (30/11/2026):** as imagens foram **refeitas** de novo, às 17h41, com as mesmas ferramentas. Os cinco casos continuam valendo. Mudaram os números de dois: no caso 2, a tela passou a mostrar 24 pessoas e a exportação, 19 (eram 22 e 17); no caso 4, o total da tela passou a R$ 449.042,12 e o do arquivo, a R$ 484.042,12, com a mesma diferença de R$ 35.000,00. As contagens sobre todos os gabinetes continuam sendo as de 18/11/2026.
- **Atualização (03/12/2026), antes de publicar:** as imagens foram **refeitas** de novo, às 19h49, com as mesmas ferramentas, para a publicação sair com prints do mesmo dia dos dados. Os cinco casos continuam valendo. Mudou só o caso 4: o total da tela passou a R$ 462.386,11 e o do arquivo, a R$ 497.386,11, com a mesma diferença de R$ 35.000,00 (10 linhas sem categoria); o arquivo bate com o total de 2026 do site, carregado no mesmo dia. Os casos 1 e 2 têm os mesmos números (27 e 28; 24 e 19), e os casos 3 e 5, as mesmas somas e as mesmas 4 datas. As contagens sobre todos os gabinetes continuam sendo as de 18/11/2026.
- **Atualização (04/12/2026), no encerramento da versão 1:** as imagens foram **refeitas** de novo, às 12h12, com as mesmas ferramentas. Os cinco casos continuam valendo, **com os mesmos números de 03/12** (27 e 28 pessoas; 24 e 19; os totais de 2008 e 2009; R$ 462.386,11 e R$ 497.386,11 no caso 4; 4 datas impossíveis), conferidos à mão contra as imagens e, nos casos 3 e 4, contra os arquivos baixados no dia.
- **Atualização (31/12/2026), à tarde:** as imagens foram **refeitas**, com as mesmas ferramentas (telas e exportações entre 16h e 16h03, arquivos às 16h21). Os cinco casos continuam valendo. Mudou só o caso 1: a tela passou a mostrar 22 pessoas e a exportação, 23 (eram 28 e 29), com a mesma pessoa efetiva de diferença. O servidor de arquivos do Senado recusou várias conexões, e os quatro arquivos foram baixados um a um, com retentativas.

## D039: Verificação automática da moradia, mês a mês

- **Contexto:** a D028 manda mostrar o uso de auxílio-moradia e de imóvel funcional **mês a mês**, só para quem foi provado. Em 12/11 havia 3 casos pendentes, em que o resumo anual e a lista do mês pareciam divergir.
- **Decisão (18/11/2026):** a verificação virou código (`python -m senadados_pipeline.moradia`). Para cada senador compara **quatro fontes** do Senado, baixadas na hora: (1) o resumo anual da API, (2) o resumo da tela do portal ("Utilizou (em 10 meses)", "Não utilizou" ou "Renúncia ao benefício"), (3) a **página mensal** do portal, a única com o uso mês a mês, e (4) a **lista do mês**, da API, que diz quem usa agora.
  - **`identico`:** as quatro concordam (sim ou não, número de meses e último mês).
  - **`explicado`:** a tela diz "renúncia ao benefício" onde a API diz "não utilizou". Quem renuncia não usa.
  - **`pendente`:** as três primeiras concordam, mas a lista de hoje difere do **último mês** da página mensal. São períodos diferentes, e isso **não está provado** como causa. O benefício daquele senador some até a página mensal alcançar o mês da lista.
  - **`sem_explicacao`:** qualquer outra diferença, página fora do formato ou falha de coleta do senador.
  - **Exibição (D037):** moradia é dado descritivo, aparece para `identico` e `explicado`. **Só `sem_explicacao` conta para o freio de segurança de 5%**: o `pendente` tem causa provável conhecida (defasagem entre períodos) e esconde só o próprio senador. Sem isso, a virada normal de mês poderia derrubar a moradia de todos.
  - O número funcional do senador, necessário para abrir a página mensal, é lido do link do portal e **não é guardado**.
  - O resultado vai para `verificacao_moradia` e o uso mês a mês para `moradia_meses` (usar só quem tem `exibir = 1`).
- **Resultado em 18/11/2026:** 81 senadores, **76 idênticos, 1 explicado, 4 pendentes e 0 sem explicação**, e a moradia aparece para **77**. Os 4 pendentes usaram auxílio-moradia até outubro e a lista de hoje diz que não usam. Em 12/11 eram 3 pendentes. Foram 12 senadores com auxílio-moradia e 63 com imóvel funcional, e 6 sem link para a página mensal (não usaram nenhum dos dois).
- **Por quê:** o uso mês a mês só existe na página mensal do portal, então ele precisa ser confrontado com as outras três fontes antes de aparecer. Separar `pendente` de `sem_explicacao` evita tratar uma defasagem esperada como falha do dado.
- **Limites:** (1) a página mensal é lida do **HTML do portal**, que não é uma API e pode mudar; se mudar, o senador cai em `sem_explicacao` e não recebe número errado. (2) O pendente se resolve sozinho quando a página mensal incluir novembro (a verificação diária reconfere). (3) Prova consistência entre bases do Senado, não é auditoria (D027). (4) A verificação não diz onde o imóvel fica nem afirma nada sobre o direito ao benefício (D024).
- **Status:** aceita.

## D040: Verificação automática do contato do gabinete

- **Contexto:** a D031 decidiu mostrar o endereço do gabinete, os telefones (copiados da página do portal, que traz os números completos) e o e-mail, para quem os tem. As conferências de 12/11 eram manuais.
- **Decisão (18/11/2026):** a verificação virou código (`python -m senadados_pipeline.contato`). Compara, **campo a campo**, a API de dados abertos (a lista de senadores que a coleta gravou) com a seção "Dados pessoais" da página de cada senador, baixada na hora.
  - **Endereço:** igual ignorando caixa alta e espaços repetidos. O valor mostrado é o da página.
  - **Telefones:** a página abrevia vários números ("(61) 3303-6187 / 6188 / 6183"). A regra é mecânica: o início do primeiro número vale para os seguintes que trouxerem só os 4 últimos dígitos. `identico` se os conjuntos de números são iguais; **`explicado`** se a página traz números a mais e **todos os da API estão nela**; `sem_explicacao` se a API tem número que a página não tem ou o formato é inesperado. O fax não é usado.
  - **E-mail:** igual ignorando caixa. "-" e vazio são "sem e-mail", e se **nenhuma** das fontes traz e-mail o campo é `identico` e simplesmente não aparece (D025, exceção do contato).
  - **Exibição (D037):** contato é dado descritivo. **Cada campo** aparece para quem foi provado e tem o **próprio freio de segurança de 5%**. Só o valor provado vai para a tabela `contato`; o campo não provado fica **vazio** (falhar fechado). O resultado de cada campo fica em `verificacao_contato`.
  - **Só três campos são lidos da página.** Nome civil, data de nascimento e o restante não são lidos nem guardados.
- **Resultado em 18/11/2026:** endereço **81 idênticos**; telefones **66 idênticos e 15 explicados**; e-mail **81 idênticos**, dos quais 2 sem e-mail nas duas fontes. Nenhum sem explicação. O contato aparece para 81 (endereço e telefones) e 79 (e-mail). É o mesmo resultado da conferência manual de 12/11.
- **Falhar fechado, visto na prática:** a primeira execução usou o endereço da página sem o parâmetro do ano, o portal respondeu com um redirecionamento, e os 81 senadores caíram em `sem_explicacao`, sem nenhum contato exibido. Depois da correção, passou. A regra fez o que devia: sem dado provado, nada aparece.
- **Por quê:** o contato do gabinete é o dado mais útil para o cidadão e o mais simples de provar. Verificar campo a campo evita que um telefone divergente esconda o endereço, e o freio por campo evita que um problema numa só fonte derrube os outros.
- **Limites:** (1) a página do portal é HTML, não uma API, e pode mudar; se mudar, o campo cai em `sem_explicacao`. (2) O motivo de a API listar menos telefones **não foi confirmado**. (3) Prova consistência entre bases do Senado, não é auditoria (D027). (4) O escritório de apoio continua fora (D031).
- **Status:** aceita.

## D041: Verificação automática do salário pela identidade do senador

- **Contexto:** a D016 liga a folha de pagamento ao senador pelo **nome completo da lista legislativa**, e a D025 só aceita o que se comprova. A folha **não traz o código do parlamentar** e é a **única fonte do valor**. Em 12/11, 3 suplentes não tinham correspondência e um titular tinha valor diferente.
- **Decisão (18/11/2026):** a verificação virou código (`python -m senadados_pipeline.salario`) e **muda a chave de ligação**. Em vez do nome da lista legislativa, usa o **nome civil da página de identificação do próprio senador**, alcançada pelo link "Subsídios do Senador" da página dele no portal (ou seja, pelo código do senador). Cada senador passa por **cinco provas**:
  1. **Identidade:** a página de identificação diz vínculo "parlamentar", situação "ativo" e a mesma UF que o senador tem.
  2. **Uma única matrícula** com esse nome na folha do mês. Nenhuma ou mais de uma impede a ligação, e **as linhas nem são guardadas** quando há mais de uma (podem ser de outra pessoa).
  3. **Uma única folha normal** no mês. Folhas suplementares só são aceitas se estiverem **zeradas**. **Mudou em 28/12/2026:** também são aceitas as que só trazem 13º, diárias e descontos ([D065](#d065-folha-suplementar-de-13º-e-diárias-não-esconde-o-salário)).
  4. **Conta interna:** a remuneração líquida é a soma dos 11 componentes. Conferido em **todas as 10.480 linhas normais** de outubro de 2026.
  5. **Remuneração básica e líquida positivas.**
- **Exibição (D037):** dado descritivo, aparece para quem passou, com o freio de segurança de 5%. O que se mostra é a **remuneração básica e a líquida do mês**. ~~O site deve dizer que a básica não é o total antes dos descontos.~~ **Corrigido em 20/11/2026 ([D046](#d046-site-em-nextjs-16-com-exportação-estática-fontes-hospedadas-e-testes-com-vitest)):** olhando a folha de outubro, a básica é o valor antes dos descontos (previdência e imposto de renda) para quase todos, e só em poucos casos a folha traz outros valores (auxílios, gratificação natalina). O site diz isso.
- **Dados de servidores (D007):** a folha do mês é baixada na hora, **só as linhas dos senadores são guardadas**, e os nomes dos demais servidores são descartados na hora. O arquivo local `data/raw/folha/remuneracao_2026_09.json`, de 11/11, tinha os nomes e a remuneração de todos os servidores. O pipeline novo não o usava, e ele foi **apagado em 18/11/2026**, a pedido do mantenedor, junto com a cópia temporária da folha de outubro.
- **A consulta de remuneração do portal de servidores exige reCAPTCHA.** O pipeline **não tenta contorná-lo** e lê só a identificação, que o portal mostra sem desafio. A consequência é que o valor continua com **fonte única**, provada por consistência interna e identidade, e não por uma segunda fonte.
- **Resultado em 18/11/2026 (folha de outubro, a de novembro ainda não existe):** **79 de 81 passam**, todos com remuneração básica de **R$ 46.366,19**, e o salário aparece para 79. **2 sem explicação**, ambos suplentes que assumiram em outubro: um tem **duas matrículas com o mesmo nome** (R$ 6.686,29 e R$ 38.887,77), e o outro tem **folha suplementar com valores** (R$ 46.366,19 em vantagens indenizatórias, além da normal de R$ 47.911,73). O suplente que antes não tinha correspondência agora é ligado.
- **Por quê:** ligar pela identidade que o próprio portal atribui ao código do senador é mais forte do que ligar por um nome vindo de outra lista, e resolve o caso do nome escrito de dois jeitos. As provas internas e a recusa de ligação ambígua substituem a segunda fonte que o reCAPTCHA impede.
- **Limites:** (1) fonte única do valor. (2) A identificação vem do HTML do portal, que pode mudar; se mudar, o senador cai em `sem_explicacao`. (3) Suplentes que assumem no meio do mês têm folhas parciais e ficam ocultos até a folha completa. (4) Prova consistência e identidade, não é auditoria (D027). (5) O site não diz se o valor está dentro ou fora de qualquer regra (D024).
- **Altera:** a ligação da D016 (nome completo da lista legislativa).
- **Status:** aceita.
- **Atualização (03/12/2026):** os dois pontos que a correção abaixo deixou em aberto foram decididos na [D058](#d058-freio-do-salário-por-causa-da-falha-e-guarda-antes-de-gravar) (freio por causa e guarda antes de gravar).
- **Correção (01/12/2026): o mês da folha é o mais recente que tem folha normal.** Até aqui o pipeline escolhia o mês mais recente com **qualquer** linha. Em 01/12/2026 a API já trazia a folha de 12/2026 (10.191 linhas, **todas suplementares**, a do 13º), sem a normal. Um ensaio sem gravar, com as funções do pipeline, mostrou o efeito: **0 de 81** passavam (80 por "0 folhas normais no mês" e 1 por "desligado"), e o salário sumiria do site para todos pelo freio da [D037](#d037-exibição-por-tipo-de-dado-e-freio-de-segurança). Com a folha de 11/2026 o resultado é o de 30/11: **77 de 81**. Agora `fetch_folha` só aceita um mês que tenha ao menos uma linha de folha normal (até 3 meses para trás, como antes), e recusa a coleta se nenhum tiver. **Não resolve:** o freio de 5% ainda conta falhas legítimas (folha suplementar com valores, duas matrículas, desligado) junto com defeitos nossos, e nada avisa quando o salário some de muitos senadores de uma vez. Os dois pontos ficam para decisões à parte, antes da atualização diária.

## D042: Banco no Neon, só dados agregados, dois esquemas e carga repetível

- **Contexto:** a etapa 3 da ordem de construção é o banco na nuvem, de onde a API (D004) vai ler. O banco local (SQLite, D034) tem 154.298 despesas linha a linha e 34 MB. Os endpoints do escopo (§7) pedem totais por mês e por categoria, maiores fornecedores por ano, ranking, contato, equipe, moradia, salário e o relatório de verificações. **Nenhum precisa da nota fiscal linha a linha.**
- **Decidido pelo mantenedor em 19/11/2026:**
  1. **Só dados agregados vão para o Neon.** Em 18/11/2026, **antes de aplicar a regra de exibição**, são 25.902 linhas de despesa por senador, ano, mês e categoria (25.526 de 2010 em diante e 376 de 2008 e 2009, anos em que a cota não aparece, D035) e 30.992 de fornecedores (empresas) por senador e ano, de 2009 em diante (30.594 de 2010 em diante e 398 de 2009). O que for para o `publico` será menor que isso, porque só segue o que passou nas verificações. Pessoas físicas continuam agrupadas e sem nome (D008). As 154.298 despesas linha a linha **ficam só no SQLite local**.
  2. **A carga será testada numa branch do Neon com validade**, e não num Postgres local (não há Postgres instalado na máquina de desenvolvimento). A branch herda as senhas do projeto, então leva `expires_at` de 1 dia e é apagada ao terminar.
  3. **Documentar antes de criar:** o projeto no Neon só foi criado depois da revisão deste desenho pelo mantenedor (cumprido: criado em 19/11/2026, depois da aprovação abaixo).
  4. **Esquemas e papéis aprovados como propostos** (detalhes abaixo): `publico` e `interno`, e os papéis dono, `sd_carga` e `sd_leitura`.
  5. **A página "Verificações" mostra contagens, e nomes só onde há prova em imagem.** Para cada verificação, quantos dados passaram e quantos ficaram ocultos, com um motivo de uma lista fechada. **Nomes de senadores só na seção de divergências** (D038). Isso concilia a D037 ("o gabinete oculto é listado") com o `escopo.md` §4.5 ("agregada e sem nomes"). Por quê: esconder um nome agora pode ser desfeito e publicar não (a mesma lógica da D008), e uma lista de senadores sem dado provado pode ser lida como acusação, contra a D010. Custo: quem quiser saber por que um senador específico está sem um dado só encontra a explicação geral; nomes podem ser acrescentados depois, se for decidido.
  6. **Região e API.** O banco fica em `aws-us-east-2` (Ohio). A API será publicada na Render, também em Ohio, depois do site ([D044](#d044-site-antes-da-api-com-dados-em-arquivos-json-gerados-do-esquema-público); antes, na etapa 5, hoje na 8) ([D004](#d004-fastapi-no-render-e-o-site-não-depende-dela)).
- **Desenho aceito pelo mantenedor em 19/11/2026** (implementado e aplicado: ver a D043):
  - **Dois esquemas.** `publico` guarda só o que passou nas verificações (`exibir = 1`); a API e o site leem só ele, e a ausência de um dado significa "não verificado". `interno` guarda o detalhe das verificações (`resultado` e `detalhe`); o resumo da página "Verificações" sai de tabelas do `publico` calculadas na carga ([D043](#d043-migrações-em-sql-puro-driver-psycopg-e-carga-que-ensaia-antes-de-gravar); a redação original previa uma view). Os dados descritivos pequenos (contato, equipe, moradia mês a mês e salário) seguem para o `publico` só para quem tem `exibir = 1`. Conferi **todos** os valores de `detalhe` de 18/11/2026 (9 padrões de texto, nas cinco tabelas de verificação): trazem categorias, valores e contagens, **sem nome de senador nem de outra pessoa**. O texto de `detalhe` é gerado pelo código; se algum dia ele passar a incluir nomes, esta conferência precisa ser refeita antes de a carga o levar para a nuvem.
  - **Página "Verificações"** (decidido no item 5): a view pública traz contagens por verificação e ano, com motivo de lista fechada e sem nomes. **A conferir na implementação:** a tabela `verificacoes` não guarda os `pendente` da moradia (só `verificacao_moradia` os tem), então a contagem de pendentes precisa ser calculada na carga.
  - **Três papéis de banco**, de menor privilégio: o dono (só migrações), `sd_carga` (escreve; usado pela rotina diária) e `sd_leitura` (`SELECT` só no `publico`; usado pela API). Cada papel recebe só o que a sua tarefa precisa, e tabelas novas não herdam permissão.
  - **Carga repetível numa transação:** apaga e recarrega as tabelas, então quem saiu da lista some sozinho (D026). Recusa carregar se as verificações não forem da mesma foto dos dados (D035).
  - **Projeto** `senadados`, **criado na Neon em 19/11/2026** na organização que já existia: plano gratuito, PostgreSQL 18, região `aws-us-east-2`, branch `production`. Esquemas, papéis e dados aplicados em 19/11/2026 (ver a D043). A conexão (senha) fica só em variável de ambiente, nunca no repositório (`.env` está no `.gitignore`).
  - **Dados que comparam senadores** (posição, ranking): a regra de tudo ou nada (D037) vale na carga; onde calcular (no pipeline ou numa view) **fica para a implementação**.
- **Limites do plano gratuito**, conferidos em 19/11/2026 na página oficial de planos da Neon (atualizada em 12/11/2026): 1 GB de armazenamento por projeto, 100 horas de computação por mês por projeto, 10 branches por projeto, até 100 projetos por conta, o banco "dorme" após 5 minutos parado, e 6 horas de histórico para recuperação. O projeto foi criado em 19/11/2026 pelo plano gratuito sem que a operação pedisse cartão; **se há cartão cadastrado na conta, não conferi**. Os ~57 mil registros agregados devem caber com folga, **mas o tamanho no PostgreSQL não foi medido**.
- **Por quê:** levar só o que as telas usam reduz o tamanho, a carga e a superfície de dados pessoais, e mantém o que o cidadão vê reproduzível a partir do pipeline. Separar `publico` e `interno` faz "só o comprovado" (D025) valer também na leitura: quem consulta o banco não alcança um dado não provado.
- **Descartado:** levar as despesas linha a linha (ocuparia mais, sem tela que as use; **pode voltar** se um dia a D008 mudar); testar num Postgres local (exigiria instalar algo e a versão poderia diferir da Neon); criar o projeto antes de revisar o desenho.
- **Custo:** com só agregados não dá para mostrar a nota individual sem recarregar o banco com outra carga.
- **Status:** aceita (19/11/2026). Aplicada na produção no mesmo dia, depois do ensaio numa branch; a atualização diária automática ainda não existe.
- **Atualização (19/11/2026):** a migração 003 acrescenta `publico.moradia_verificada` (quem teve a moradia provada, mesmo sem mês de uso). `moradia_meses` só tem linha de quem usou algum benefício, e sem a nova tabela "não usou" e "não provado" não se distinguiam. Foi descoberto ao escrever o exportador dos dados do site ([D044](#d044-site-antes-da-api-com-dados-em-arquivos-json-gerados-do-esquema-público)). Ensaiada numa branch e **aplicada na produção em 19/11/2026**, com o OK do mantenedor: `sd_leitura` lê as 77 linhas e é negado em escrever, e `sd_carga` é negado em `UPDATE`; nenhum mês de moradia ficou sem prova; o exportador rodou contra a produção e gerou os mesmos 84 arquivos do ensaio, exceto a hora da carga.
- **Atualização (31/12/2026):** a atualização diária automática existe desde 04/12/2026 ([D059](#d059-atualização-diária-no-github-actions-com-registro-no-git)).

## D043: Migrações em SQL puro, driver psycopg e carga que ensaia antes de gravar

- **Contexto:** a D042 aprovou os esquemas, os papéis e a carga repetível. Faltava decidir como aplicar as migrações e como carregar os dados.
- **Decisão (19/11/2026):**
  - **Migrações em arquivos SQL** numerados, em `pipeline/migracoes/`, aplicados em ordem por `python -m senadados_pipeline.migrar`, cada execução numa só transação. **Por padrão é um ensaio** (tudo é desfeito no fim); só `--apply` grava. As versões aplicadas ficam em `interno.migracoes`. Usa o dono do banco (`DATABASE_URL`). Migração já aplicada nunca é editada.
  - **Driver: psycopg 3** (`psycopg[binary]`, instalado a 3.3.9), a única dependência nova. A conexão vem sempre de variável de ambiente, e os registros do comando mostram só o endereço do servidor, **nunca a senha**.
  - **A carga** (`python -m senadados_pipeline.carga`) lê o SQLite limpo **só para leitura**, escolhe o que passou nas verificações, agrega, e numa transação apaga (`TRUNCATE`) e regrava as 17 tabelas (18 desde a migração 003, que a D042 registra), conferindo a contagem de cada uma antes de confirmar. Também é ensaio por padrão. Usa o papel `sd_carga` (`DATABASE_URL_CARGA`). **Recusa carregar** se faltar alguma das 7 verificações ou se alguma não for do dia da coleta (D035).
  - **O resumo da página "Verificações" é gravado como tabelas calculadas na carga** (`verificacoes_resumo` e `verificacoes_motivos`), **e não como views**. Isto altera a redação da D042 ("uma view do `publico`"). Por quê: a regra fica em Python, com teste, e os motivos saem de uma **lista fechada** no código (`MOTIVOS`), nunca do texto livre do banco, que fica no esquema `interno`.
  - **Fornecedores seguem a regra de exibição da cota do senador-ano**, porque saem das mesmas despesas (D025). Hoje isso esconde 2009, pois os 5 senadores com despesa naquele ano não passam na cota. O `escopo.md` §4.2 dizia "a partir de 2009"; vale a prova.
  - **Nome do fornecedor:** a grafia mais frequente do CNPJ, e no empate a primeira em ordem alfabética. Em 18/11/2026, 2.373 CNPJs aparecem com mais de uma grafia.
  - **Os papéis** são criados por `python -m senadados_pipeline.papeis`, **antes das migrações**: cria `sd_carga` e `sd_leitura` por SQL (o que os deixa fora do grupo de administração da Neon), gera as senhas, grava as URLs no `.env` **sem imprimir** e não troca a senha de um papel que já existe. A `002` só concede permissões e se recusa a rodar sem os papéis.
- **Resultado da seleção sobre o banco local de 18/11/2026** (nada foi enviado): 81 senadores, 25.526 linhas de despesa mensal (2010 em diante), 30.594 de fornecedor (empresas), 279 de fornecedores agrupados (sem nome), 81 de contato, 80 de equipe, 686 meses de moradia, 79 de salário, 25 resumos e 5 motivos. São 40 testes novos, **310 no total**, e o lint passa.
- **Ensaio ponta a ponta em 19/11/2026**, numa branch com validade (`ensaio-ponta-a-ponta`), com o executor, a carga e logins reais:
  - Papéis criados pelo comando; migrações 001 e 002 aplicadas pelo executor (ensaio, gravação e uma repetição, que não achou nada pendente); carga em ensaio, gravada e repetida, sempre com as mesmas contagens. O driver aceitou cada arquivo de migração numa só chamada.
  - **Permissões, testadas conectando como cada papel:** `sd_leitura` lê o `publico` (79 salários) e é **negado** em ler o `interno`, inserir, apagar, truncar e criar tabela. `sd_carga` é negado em `UPDATE`, em ler `interno.migracoes`, em criar ou apagar tabela e em criar papel.
  - **Integridade:** em 610 pares senador-ano, a soma de `despesas_mensais` bate com a da verificação da cota; nada de 2008 e 2009 em despesas nem em fornecedores; a soma das despesas provadas é a mesma no SQLite e na nuvem (R$ 211.550.675,21). O banco inteiro ocupa **20 MB** no PostgreSQL, bem abaixo do 1 GB do plano gratuito.
- **Aplicada na produção em 19/11/2026**, com o OK do mantenedor. Antes de mexer, conferi que o alvo era o endpoint da produção (o mesmo que a Neon informa) e que estava vazio (nenhum esquema do projeto, nenhum papel `sd_`). Os mesmos comandos do ensaio rodaram, cada um primeiro em ensaio: papéis, migrações 001 e 002 e carga, com as mesmas 17 tabelas e contagens do ensaio. As conferências repetidas na produção deram o mesmo resultado: permissões de `sd_leitura` e `sd_carga` como esperado, soma das despesas igual à do SQLite (R$ 211.550.675,21), nada de 2008 e 2009, banco com 20 MB.
- **Ainda não feito:** a **atualização diária automática** (GitHub Actions, que guardaria as URLs como segredos do repositório) e a API, que vai ler com o papel `sd_leitura`.
- **Descartado:** ORM e Alembic (complexidade sem ganho para 2 migrações); asyncpg (não há necessidade de assincronia); views para o resumo (menos testáveis).
- **Status:** aceita e aplicada. Falta a atualização diária automática.
- **Atualização (31/12/2026):** a atualização diária automática existe desde 04/12/2026 ([D059](#d059-atualização-diária-no-github-actions-com-registro-no-git)).

## D044: Site antes da API, com dados em arquivos JSON gerados do esquema público

- **Contexto:** a ordem de construção do `escopo.md` §13 punha a API (etapa 5) antes do site (etapa 6). Mas a D004 já diz que o site **não depende da API**: ele lê arquivos gerados pelo pipeline. O banco da Neon está no ar desde 19/11/2026 ([D042](#d042-banco-no-neon-só-dados-agregados-dois-esquemas-e-carga-repetível), [D043](#d043-migrações-em-sql-puro-driver-psycopg-e-carga-que-ensaia-antes-de-gravar)). O público principal é o cidadão, que usa o site; a API serve a jornalistas e pesquisadores (`escopo.md` §2).
- **Decisão (19/11/2026, do mantenedor):**
  1. **O site vem antes da API.** A ordem passa a ser: contrato dos dados e exportador, site, destaque do maior mês, automação diária e, só depois, a API. A API continua no escopo do MVP, mas sem data.
  2. **Os dados do site são arquivos JSON gerados pelo pipeline a partir do esquema `publico`**, lendo com o papel `sd_leitura` (`DATABASE_URL_LEITURA`). Assim o site, e depois a API, leem a mesma fronteira pública (só o provado; ausência = "não verificado").
  3. **Um arquivo por senador**, mais a lista de senadores, as verificações e os metadados. Em arquivos pequenos o celular baixa só o que usa. **Os nomes e os campos exatos** estão em rascunho em [contrato-dos-dados.md](contrato-dos-dados.md), a partir do que o protótipo `design/perfil-do-senador.html` precisa.
  4. **Os JSON não vão para o git**, como os dados brutos (D014) e os limpos (`data/limpo/`, ignorado): são gerados na hora do build, com as URLs de conexão em variáveis de ambiente.
  5. **O site é Next.js com TypeScript, exportado como páginas estáticas, no Cloudflare Pages** (D003 mantida), na pasta `web/`, com a identidade da D029.
- **Primeira fatia:** o contrato e um exportador em Python, com testes, começando pela lista de senadores e **um** perfil real; depois o esqueleto do site com a página de perfil lendo esse JSON.
- **Por quê:** o site é o que o cidadão vê, e fazê-lo primeiro não gasta as horas grátis de hospedagem da API (D004). Gerar os JSON do `publico` força o site a respeitar a regra "só o comprovado" e exercita o caminho que a API usaria depois. Um contrato de dados definido antes da tela evita refazer a tela.
- **Descartado:** gerar os JSON do SQLite local (dependeria de arquivos que só existem numa máquina e não exercitaria a fronteira pública); um único arquivo grande (pesado no celular); fazer a API primeiro (sem público imediato).
- **Não verificado:** os limites atuais do Cloudflare Pages e do GitHub Actions, que precisam ser reconfirmados nas páginas oficiais antes de publicar (AGENTS.md, seção 7). Na máquina de desenvolvimento há Node 24 e npm 11 (conferido em 19/11/2026).
- **Altera:** a ordem de construção do `escopo.md` §13.
- **Status:** aceita quanto à ordem e à direção. O contrato dos JSON está em [contrato-dos-dados.md](contrato-dos-dados.md) e já foi implementado pelo exportador (19/11/2026); a primeira tela do site o confirma.

## D045: Foto e mandato do senador, com o endereço oficial do Senado e verificação entre duas listas

- **Contexto:** o perfil do senador mostra "Mandato" e a foto oficial (`escopo.md` §4.2), mas o pipeline ainda não coleta nenhum dos dois. Os dois estão na lista de senadores em exercício da API legislativa (`lista/atual`): o endereço da foto (`UrlFotoParlamentar`) e as datas do mandato.
- **Medido em 19/11/2026** (a lista legislativa baixada à mão em 11/11 e pedidos só de cabeçalho feitos nesse dia; **nenhuma imagem foi baixada**):
  - os 81 senadores têm endereço de foto, no padrão `…/fotos-oficiais/senador{código}.jpg`, com os mesmos 81 códigos da lista administrativa;
  - o endereço da API é `http://` e redireciona para `https://legis.senado.leg.br/senadores/fotos-oficiais/{código}`; nos 81 a resposta final é 200 com tipo `image/jpeg`;
  - os arquivos têm de 78 KB a 1,4 MB, média de 280 KB e soma de 22 MB;
  - as duas listas concordam em UF (81 de 81), partido (81 de 81) e anos do mandato (81 de 81), e em nome em 80 de 81 (a exceção é "Nelsinho Trad" contra "NELSINHO TRAD FILHO", o caso que a [D036](#d036-verificação-automática-da-equipe-do-gabinete-por-vínculo) já trata com a regra de nome inteiro dentro do outro).
- **Decisão (19/11/2026, do mantenedor): opção A.**
  1. **O site carrega a foto do endereço oficial do Senado, com o crédito "Foto oficial publicada pelo Senado Federal"**, sem copiar nem hospedar as imagens. É o que o `escopo.md` §12 já previa. O crédito diz só o que se prova: que a foto é a que o Senado publica para aquele parlamentar, e não que "esta é a foto de fulano".
  2. **A foto só aparece na página do perfil.** A lista de senadores usa as iniciais: as 81 fotos somam 22 MB e não há controle do tamanho de uma imagem que não é nossa.
  3. **O mandato** mostra o ano em que começa e o ano em que termina, tirados das datas da lista legislativa; as datas completas vão no JSON.
  4. **Verificação nova, "perfil"**, no mesmo dia da coleta (D035): a lista legislativa deve ter os mesmos códigos da administrativa; nome (pela regra da D036), UF, partido e anos do mandato devem ser iguais nas duas listas; e o endereço da foto, já com o redirecionamento resolvido e em `https`, deve responder 200 com `image/jpeg` no dia da carga. O endereço guardado é o final.
  5. **Exibição (D037):** é dado descritivo. Foto e mandato aparecem para quem foi provado, cada um com o seu freio de segurança de 5%. Falhou, o campo some, sem aviso no perfil, e a página "Verificações" conta o caso.
  6. **A política de conteúdo do site** (CSP) passa a liberar `https://legis.senado.leg.br` em `img-src`.
  7. **Checagem opcional, ainda não aprovada:** pedir só os primeiros bytes de cada foto, para confirmar que é um JPEG de tamanho razoável e não uma imagem substituta (o menor dos 81 arquivos tem 78 KB). Pelo `AGENTS.md`, baixar arquivos pede o aval do mantenedor; sem ele, vale só a conferência de cabeçalho do item 4.
- **Quando:** depois da primeira fatia do site, que sai sem foto e sem mandato. A implementação será um módulo novo do pipeline, a migração 003 (`publico.perfil`) e a carga, com testes; o JSON do perfil ganha o bloco `quem_e` ([contrato dos dados](contrato-dos-dados.md)).
- **Por quê:** carregar do endereço oficial não copia conteúdo de autoria do Senado e mantém a foto atualizada. A verificação segue a regra "só o comprovado" (D025): duas publicações do Senado precisam concordar sobre quem é a pessoa.
- **Limites:** a verificação prova **consistência** entre listas do Senado, e não que a foto é mesmo da pessoa. A ligação entre o código e a foto é a que o próprio Senado publica. Os riscos que sobram são uma foto desatualizada, uma imagem substituta ou um erro do Senado: os dois primeiros são cobertos pelas checagens acima, e o canal para reportar erros do `escopo.md` §4.5 cobre o resto. A foto depende do servidor do Senado: se ele sair do ar, a imagem some até voltar. Nada garante que o endereço oficial continue o mesmo; por isso a verificação roda a cada carga.
- **Descartado em 19/11/2026:** copiar as fotos e reduzi-las para uns 200 px (opção B). **Retomado e feito em 23/11/2026**, pela [D047](decisoes.md#d047-cópias-reduzidas-das-fotos-oficiais-com-pillow).
- **Também descartado (19/11/2026):** confirmar a identidade pelo CPF ou comparando rostos com outra base, como a do TSE. O pipeline não tem o CPF dos senadores (a D005 mantém o CPF fora do pipeline), o arquivo da foto não carrega CPF, e comparar rostos é reconhecimento facial sobre dados biométricos de pessoas reais: sensível pela LGPD, sujeito a erro e dependente de uma fonte fora do Senado, que só entra com aprovação (AGENTS.md, seção 6).
- **Status:** aceita.
- **Implementação (23/11/2026), com três decisões do mantenedor:**
  1. **A lista da home mostra a foto** ("tem que mostrar a foto"). **Altera o item 2 da decisão acima**, que a limitava ao perfil: a lista passa a carregar a foto de quem foi provado, e mostra as iniciais para quem não foi ou quando a imagem não carrega. O custo é o peso: as 81 fotos somam 22 MB, mas o navegador só baixa as que aparecem na tela (`loading="lazy"`).
  2. **A migração 004 foi autorizada para a produção**, depois do ensaio numa branch da Neon (como as anteriores).
  3. **A checagem dos primeiros bytes de cada foto foi aprovada** (item 7 acima, que estava pendente de aval). O pipeline baixa só os **primeiros 1.024 bytes** de cada uma (pedido com `Range`) e não guarda imagem nenhuma.
  - **O que o código faz** (`python -m senadados_pipeline.perfil`, [pipeline/README.md](../pipeline/README.md)): baixa a lista legislativa na hora e, para cada senador, exige identidade igual nas duas listas (código, nome pela regra de "um nome inteiro dentro do outro", UF e partido) antes de provar o mandato e a foto. O **mandato** vale se o ano de início e o de fim são iguais nas duas listas (início da primeira legislatura, fim da última que a lista traz). A **foto** vale se o endereço final está em `https://legis.senado.leg.br`, termina no código do senador, responde 200 ou 206 com `image/jpeg`, começa com os bytes de um JPEG e tem pelo menos 10 mil bytes. **O 10 mil é um julgamento:** a menor foto medida tem 78 KB.
  - **Exibição:** dado descritivo (D037), cada campo com o seu freio de 5%. Só o valor provado vai para `publico.perfil`; o resultado fica em `interno.verificacao_perfil`. Um código que só a lista legislativa traz é avisado na saída e não bloqueia nada (a redação original pedia códigos iguais nas duas listas); um que só a administrativa traz fica sem explicação.
  - **No JSON:** `quem_e.mandato` traz os anos (`inicio`, `fim`) e as datas completas (`inicio_data`, `fim_data`), e `foto_url` vai na lista só para quem foi provado ([contrato](contrato-dos-dados.md)). O perfil passou a mostrar a linha "Mandato" no cartão.
  - **Resultado em 23/11/2026** (coleta e verificações do dia, banco da produção): **81 de 81 idênticos na foto e 81 de 81 no mandato**; as duas listas concordaram em código, nome, UF e partido nos 81. Ensaio numa branch da Neon (`ensaio-perfil-20261123`) e depois a produção: migração 004, carga (81 linhas em `publico.perfil` e 162 em `interno.verificacao_perfil`) e o exportador (84 arquivos, com `foto_url` nos 81). Permissões conferidas conectando como cada papel: `sd_leitura` lê `publico.perfil` e é negado em `interno.verificacao_perfil`, em inserir e em apagar; `sd_carga` é negado em `UPDATE` e em criar tabela.
  - **Política de conteúdo (item 6), feita em 23/11/2026:** `web/public/_headers` (o Cloudflare Pages o lê) traz a CSP, que libera só o próprio endereço e, em `img-src`, `https://legis.senado.leg.br`. `script-src` e `style-src` levam `'unsafe-inline'`, porque o Next.js escreve o script de início e os estilos dentro do HTML. **Testada** servindo `out/` com o cabeçalho e abrindo no navegador do app: a foto do Senado carrega (480 por 600), as fontes hospedadas carregam, nenhuma violação aparece, e uma imagem de outro endereço é bloqueada por `img-src`. **Não testada** no Cloudflare Pages de verdade (a publicação não foi feita).
  - **Peso das fotos (medido em 23/11/2026):** 81 arquivos JPEG de 480 por 600, 23,2 MB no total, média de 287 KB, mediana de 253 KB, quatro com mais de 1,2 MB. A lista mostra cada uma com 84 pontos de largura e o mosaico da home baixa 12 de uma vez. O Senado as serve com `cache-control: max-age=600`, não aceita parâmetro de tamanho e não entrega WebP. Opções: **(a) sem copiar:** `preconnect` ao endereço do Senado, menos fotos no mosaico em tela pequena ou com economia de dados, e reservar o espaço da imagem; **(b) copiar e reduzir** as fotos (uns 15 KB cada em WebP), que resolve o peso; **(c) redimensionar na hora no Cloudflare**, que exige conferir os limites do plano gratuito (não verificado). Escolhida a (b), na D047.
  - **Escolhida a opção (b)** pelo mantenedor em 23/11/2026: ver a [D047](#d047-cópias-reduzidas-das-fotos-oficiais-com-pillow).
- **Prévia (20/11/2026):** o mantenedor viu as fotos no perfil e na lista dos 81 senadores, com o endereço oficial preenchido **só nos arquivos locais de teste** (a verificação "perfil" ainda não existe, e o exportador apaga esse preenchimento na próxima execução). As imagens têm 480 por 600 pontos, na proporção 4 por 5, e cabem na caixa do perfil sem corte. A página mostra as iniciais no lugar de uma foto que não carrega. **Em aberto, decisão do mantenedor:** a lista de senadores mostra a foto (como na prévia) ou só as iniciais (como decidido acima, por causa do peso: 22 MB para as 81, mesmo carregando só as que aparecem na tela).
- **Atualização (31/12/2026):** o canal para reportar erros citado nos limites não foi feito ([D053](#d053-sem-canal-para-reportar-erro-nem-registro-de-correções)).

## D046: Site em Next.js 16 com exportação estática, fontes hospedadas e testes com Vitest

- **Contexto:** a [D003](#d003-site-em-nextjs-estático-no-cloudflare-pages) escolheu Next.js estático no Cloudflare Pages, a [D044](#d044-site-antes-da-api-com-dados-em-arquivos-json-gerados-do-esquema-público) pôs o site antes da API, com dados em JSON, e a [D029](#d029-identidade-visual) carregava as fontes do Google Fonts. Faltava decidir as versões, como o site lê os dados e o que fazer com as fontes.
- **Decisão (19/11/2026; o mantenedor aprovou as fontes hospedadas e a instalação das dependências):**
  1. **Next.js 16.4.6, React 19.3.1 e TypeScript 5.9**, com `output: "export"` e `trailingSlash`: `next build` gera as páginas prontas em `web/out/`, sem servidor. A versão 7.0.2 do TypeScript existe e **não foi testada** com o Next.js; usei a 5.9 por prudência. Todos os componentes rodam no build, exceto um pequeno componente de cliente que abre a pergunta quando se toca num cartão do resumo.
  2. **Os JSON são lidos na hora do build** (`web/dados/`, gerados pelo exportador e fora do git). Sem eles, o build para com uma mensagem que diz o que rodar.
  3. **As fontes ficam no próprio site** (pacotes `@fontsource-variable` de Fraunces, Hanken Grotesk e Bricolage Grotesque), e não mais no Google Fonts. **Altera a D029.** Conferido no navegador: a página só faz pedidos ao próprio endereço, nenhum ao Google.
  4. **Testes: Vitest** para as funções de formatação (12 testes), mais `tsc --noEmit` e o próprio build. Não há teste automatizado de tela nesta fatia.
  5. **`agentRules: false`:** o `next dev` escreve sozinho um `AGENTS.md` em `web/` com regras para agentes de código. Desliguei, porque as regras do projeto estão no `AGENTS.md` da raiz e um segundo arquivo, gerado por uma dependência, só confunde.
  6. **Primeira fatia:** o perfil do senador e uma lista provisória só para navegar. Ficam de fora foto e mandato (D045), posição entre os senadores, ranking, comparação, busca e a página "Verificações".
  7. **O perfil segue o protótipo** (`design/perfil-do-senador.html`) com os dados reais, em texto neutro quanto a gênero ("Quanto ganha?", "Usa moradia do Senado?"), porque o banco não tem o sexo do senador. O texto do salário seguiu a [D041](#d041-verificação-automática-do-salário-pela-identidade-do-senador) até 20/11/2026; depois foi corrigido (veja a atualização dessa data).
- **Conferido em 19/11/2026:** o build gera 84 páginas (os 81 perfis, a lista e a de erro), 14 MB no total, contando as fontes; as dependências instaladas são 62 pacotes e o `npm install` não acusou vulnerabilidade. No navegador, o perfil completo de um senador e o de outro com poucos blocos abrem sem erro de console e sem rolagem lateral em 375 px; tocar num cartão do resumo abre a pergunta; nenhum texto mostra `NaN`, `undefined` ou `null`.
- **Não verificado:** Safari e Firefox, leitor de tela, contraste medido e desempenho. A publicação no Cloudflare Pages (cabeçalhos de segurança e política de conteúdo) ainda não foi feita, e os limites do Cloudflare Pages seguem por reconfirmar.
- **Por quê:** páginas prontas são rápidas e baratas e não dependem de servidor nem da API ([D004](#d004-fastapi-no-render-e-o-site-não-depende-dela)). Hospedar as fontes evita que cada visita entregue o endereço do visitante ao Google, no mesmo espírito da D008.
- **Descartado:** `create-next-app` interativo (os arquivos foram escritos à mão, para entrarem só os necessários); ESLint e outras ferramentas nesta fatia (menos dependências); carregar as fontes do Google Fonts.
- **Altera:** a D029, no que diz respeito às fontes.
- **Status:** aceita.
- **Atualização (20/11/2026):** a home passou a ter a busca por nome (sem exigir acento) e os filtros por estado e partido, e os cartões da lista têm todos a mesma altura. O site já sabe mostrar a foto e o crédito quando o JSON os trouxer (`quem_e.foto` no perfil e `foto_url` na lista); sem eles, mostra as iniciais. Mais 6 testes (18 no total).
- **Atualização (20/11/2026, a pedido do mantenedor):** os cartões da lista passaram a ter a foto em retrato (proporção 4 por 5, 84 pontos de largura) e **selos** de partido (verde, com fundo da cor da marca), UF (escuro) e "suplente" (tracejado), em vez de texto cinza. Os selos **não usam cor por partido**, para não sugerir um lado (D010). A foto do perfil subiu de 200 para 260 pontos de largura. Medi que as imagens do Senado variam de 480 para 1.152 pontos de largura nos arquivos maiores (até 1,4 MB), o que pesa na decisão sobre a foto na lista (D045).
- **Atualização (20/11/2026, a pedido do mantenedor):** revisão visual e de textos do site.
  - **Home:** a abertura virou o nome "senadados", a frase "O que o Senado publica sobre cada senador, de forma simples", seis pílulas do que se encontra e um mosaico de 12 retratos oficiais **sorteados no navegador a cada visita** (o servidor manda só os quadros vazios, para o HTML bater). Vem depois "Como funciona", a busca e a lista. Saíram os três números do bloco antigo (81, conferências e data). O selo "81 senadores em exercício" passou a mostrar "N de 81" ao filtrar. "S/Partido" aparece como "Sem Partido" só na tela (`nomePartido`); o valor do filtro continua o do Senado.
  - **Cabeçalho:** só a marca, fixa no topo (62 px, linha suave). Com a página rolada, um clique nele (inclusive na marca) sobe suavemente, em qualquer página. Já no topo, na página do senador, a marca leva à home. Na home o clique na marca **nunca navega** (navegar para "/" estando em "/" refazia a página e sorteava outras fotos). A rolagem suave global saiu: ela deixava a página do senador cortada ao vir da home e fazia a volta passar pelo topo. A suavidade ficou só no clique do cabeçalho e nos "Entender".
  - **Perfil:** foto, nome, partido, UF e os quatro dados formam um cartão só, fixo na coluna da esquerda (não se move em nenhuma posição da rolagem: o espaço do fim da página fica na coluna da direita e o topo do cartão coincide com o ponto em que ele gruda). No celular e no tablet o cartão é o mesmo, sem ser fixo (no tablet, com no máximo 420 pontos de largura). O resumo ganhou o título "Resumo de 2026" num bloco verde (centralizado no celular), sem a pílula do período e sem "toque num cartão". Os avisos e o cartão da equipe dentro das guias são brancos com borda, para não ficarem verdes sobre o verde da linha "Quanto". Todas as guias começam fechadas. Entrou o cartão "Quem vendeu ou prestou serviço" (contagem de empresas do ano, sem nomes), o que completa a grade do resumo. O crédito da foto sai do texto e fica na dica ao passar o mouse.
  - **Textos em linguagem simples**, sem mudar nenhum número: "remuneração básica" virou **"salário-base"** (o texto explica que é a parte principal e que não é o total antes dos descontos, como a [D041](#d041-verificação-automática-do-salário-pela-identidade-do-senador) pede), "líquido" virou "depois dos descontos", "Maior mês" virou "Mês de maior uso", "Quem recebeu o dinheiro?" virou **"Quem vendeu ou prestou serviço?"** (o reembolso vai ao senador; a nota mostra quem recebeu dele), "Gabinete: onde fica, contato e equipe" virou "endereço, contato e equipe". O texto sobre pessoas físicas trocou "porque essas pessoas não são políticas" por "para proteger a privacidade delas" (D008). Datas e meses não se partem no fim da linha. Com **um mês só** de verba, o cartão e o aviso de "maior mês" não aparecem, porque o "maior" de um mês só não diz nada.
  - **Rodapé removido** da home e do perfil. Ele trazia a fonte, a data e a frase de que a conferência entre bases **não é auditoria** e de que o site não julga a legalidade. Cada guia mantém "De onde vem este número" (fonte e data), mas a frase sobre auditoria e legalidade **deixou de aparecer em qualquer lugar da home e do perfil**, apesar de o `AGENTS.md` pedir que o site a diga. **Pendente:** a página "Sobre os dados" (prevista no escopo) deve recebê-la. **Atualização (23/11/2026):** a frase da auditoria voltou na página "Verificações" ([escopo §4.5](escopo.md)); a "Sobre os dados" deve repeti-la.
  - **Descartado depois de estudado:** o "senadômetro" (total do que o Senado gasta). A planilha de execução orçamentária mostra um total pago (R$ 5,28 bilhões em 2024), mas cerca de 83% é pessoal e aposentadorias, o salário do ano não está provado mês a mês e a D026 proíbe totais "do Senado"; o mantenedor decidiu não fazer. Também descartado o destaque do "senador que mais usou a verba" no ano e no mês: o do ano é provável (empate técnico de R$ 2.343,69), o do mês tem fonte única.
  - **Salário (corrige o texto da [D041](#d041-verificação-automática-do-salário-pela-identidade-do-senador)):** a folha de outubro foi conferida de novo (baixada só para isso, sem guardar nomes). Em 75 das 80 linhas com R$ 46.366,19 o líquido é o salário-base menos previdência e imposto de renda; 3 linhas trazem "auxílios" e 5 "gratificação natalina", e os outros campos estavam zerados. Por isso o texto deixou de dizer que a remuneração básica "não é o total antes dos descontos" e passou a dizer que o salário-base é o valor antes dos descontos, que os descontos são previdência e imposto de renda e que em alguns meses a folha traz outros valores. O pipeline continua guardando só o salário-base e o valor depois dos descontos.
  - **Média e período da verba:** a média por mês agora divide pelos meses do período (do primeiro ao último com nota), inclusive os vazios; antes dividia só pelos meses com nota e ficava maior para 5 senadores com meses sem nota. Quando as notas terminam bem antes da última atualização (Efraim Filho e Ana Paula Lobato, até julho), a guia diz que não há nota reembolsada depois daquele mês, o que é verdade porque o total do ano bate com o resumo do Senado (D035).
  - **Pílulas da abertura:** passaram a espelhar as seis guias do perfil, na mesma ordem ("Quanto ganha", "Quanto usou da verba", "Em que usou a verba", "Quem vendeu ou prestou serviço", "Equipe e contato do gabinete", "Se usa moradia do Senado").
  - **Varredura (20/11/2026):** removidos o `.eyebrow`, a classe `com-foto`, a leitura das verificações (`verificacoes()` e seus tipos, que nenhuma tela usa ainda; o arquivo `verificacoes.json` continua sendo gerado, para a futura página "Verificações"), regras de CSS repetidas (`.grade a`, o mosaico no celular, `.av` e `.ficha .av`) e a cópia do desenho do nome em dois lugares (agora `NomeMarca`). `tsc` com `noUnusedLocals`, 21 testes, `ruff` e 340 testes de Python passam, e o build estático gera as 84 páginas.
  - **Testes:** 21 (mais `usoCurto`, `mesAno` e `periodoAno`). **Não verificado:** Safari e Firefox; o piscar das fotos ao rolar (troquei a decodificação para síncrona, sem confirmar a causa).
- **Atualização (30/11/2026, a pedido do mantenedor): os retratos da abertura levam ao perfil.** Cada foto do mosaico é um link; com o mouse ela sobe um pouco e mostra o nome, os leitores de tela anunciam "Ver o perfil de [nome]", e abaixo do mosaico há a frase "Toque numa foto para ver o perfil" ("Clique" em aparelhos com mouse). **Altera**, na atualização de 20/11/2026, o "a cada visita": quem volta de um perfil vê **os mesmos retratos**; o sorteio novo acontece numa nova visita ou ao recarregar a página. **Por quê:** as fotos já pareciam clicáveis e são um atalho para o perfil; sem guardar o sorteio, a pessoa perderia ao voltar os rostos que estava vendo. O sorteio continua sem favorecer ninguém (D010). **Descartado:** o nome escrito sobre cada foto (no celular elas são pequenas e o mosaico ficaria poluído). **Custo aceito:** são 12 paradas a mais para quem navega pelo teclado antes da busca.
- **Atualização (30/11/2026, a pedido do mantenedor): nada fica marcado depois do toque, em todo o site.** O destaque que o celular pinta sobre o elemento tocado foi desligado, e as cores de "mouse em cima" só valem em aparelhos com mouse, para não ficarem presas depois do toque. O contorno para quem navega pelo teclado continua.
- **Atualização (30/11/2026): o cartão do senador cabe inteiro na tela.** No computador, o cartão fixo passava do fim da janela (em 777 pontos de altura, a linha "Gabinete" ficava escondida, sem como rolar até ela). **Causa:** a altura da foto vinha de uma conta com um valor fixo para o resto do cartão (420 pontos), e o cartão ganhou linhas depois disso. **Agora** o nome e os dados ocupam o que precisam e a foto cede o espaço que faltar; em janelas de menos de 680 pontos de altura o cartão deixa de ser fixo e rola com a página. No celular e no tablet nada muda. Conferido nas 154 páginas de perfil, em sete tamanhos de janela. **Altera** o "não se move em nenhuma posição da rolagem" de 20/11/2026 só para as janelas baixas.
- **Atualização (30/11/2026, a pedido do mantenedor):** no cartão do senador, o nome e os selos de partido e estado ficam **centralizados**, com o mesmo espaço entre a foto e a primeira linha dos dados. O selo do **partido** passou a ser igual ao do estado, com borda escura e sem fundo verde. **Por quê:** há partidos que não têm nada a ver com o verde. O nome do senador no cartão ganhou um **sublinhado**.
- **Atualização (30/11/2026, a pedido do mantenedor):** na lista da página inicial, o selo do **partido** passou a ser igual ao do estado (fundo escuro e letras brancas), como no cartão do senador, em que os dois também são iguais. Nenhum selo de partido usa mais o verde da marca; "suplente" continua tracejado. **Altera** o selo verde de 20/11/2026.
- **Atualização (03/12/2026, a pedido do mantenedor):** na lista da página inicial e no cartão do perfil, o selo do **partido** fica **preto com letras brancas** e o do **estado**, **branco com letras e borda pretas**. Antes, na lista os dois eram pretos e, no cartão, os dois eram brancos. **Por quê:** duas caixas pretas lado a lado pesavam na lista, e os dois lugares passam a usar o mesmo par. "Suplente" continua tracejado, com letras cinza, o que o separa do selo branco do estado.
- **Atualização (30/11/2026): empresas com o mesmo nome.** Nas listas de empresas (perfil e comparação), cada linha é identificada pelo **CNPJ**; quando o mesmo nome se repete na lista, aparece embaixo dele "Registro (CNPJ) terminado em ...", e o texto "De onde vem este número" diz que cada CNPJ conta como uma empresa. **Por quê:** o código identificava a linha pelo nome, o que gerava erro no navegador, e a pessoa podia achar que a linha estava repetida. Em 30/11/2026, nos dados de 23/11, eram 5 casos entre 1.435 linhas de empresas, em 4 senadores, todos com a mesma raiz de CNPJ. Os números não mudam.
- **Atualização (30/11/2026, a pedido do mantenedor):** a abertura da página inicial deixava de caber em telas de até 340 pontos (saía cortada à direita); agora encolhe, e os itens compridos quebram em duas linhas. O **"De onde vem este número"** ganhou área de toque maior (de 22 para 34 pontos de altura), com o mesmo desenho.
- **Atualização (04/12/2026): as fontes passam pelo `next/font`.** Os arquivos continuam os mesmos dos pacotes do Fontsource (só o subconjunto latino, que cobre o português e todos os nomes dos dados), mas agora são carregados pelo `next/font/local`, que vem com o Next.js: ele pede as fontes logo no começo da página e cria uma fonte reserva com as mesmas medidas. Antes, o texto aparecia com a fonte do sistema e mudava de largura quando a fonte chegava, e isso movia o conteúdo ("Verificações" e "Sobre os dados" tiravam 90 em desempenho no site publicado). Nenhum pacote novo; continua sem pedido a outro endereço.
- **Atualização (31/12/2026):** a página "Sobre os dados" traz a frase da auditoria desde 30/11/2026; a pendência acima está resolvida.

## D047: Cópias reduzidas das fotos oficiais, com Pillow

- **Contexto:** a [D045](#d045-foto-e-mandato-do-senador-com-o-endereço-oficial-do-senado-e-verificação-entre-duas-listas) carregava a foto direto do endereço do Senado. Medido em 23/11/2026: 81 JPEG de 480 por 600, 23,2 MB no total, 287 KB em média e quatro com mais de 1,2 MB, mostrados na maior parte com uns 170 pontos de largura. O Senado as serve com `cache-control: max-age=600`, não aceita parâmetro de tamanho e não entrega WebP. A home baixava 12 fotos de uma vez e a lista, as que aparecem na tela: pesado em celular.
- **Decisão (23/11/2026, do mantenedor, opção (b) da D045):** um passo novo do pipeline, `python -m senadados_pipeline.fotos`, baixa a foto de cada senador **cuja foto foi provada hoje** pela verificação do perfil e grava duas cópias em WebP, sem metadado: `{código}-p.webp` (240 por 300, lista e mosaico) e `{código}-g.webp` (480 por 600, cartão do perfil), cortadas na proporção 4 por 5, com qualidade 78. Ficam em `web/public/fotos/`, **fora do git** (como `web/dados/`), e a pasta inteira é refeita a cada execução, então a foto de quem saiu da lista some (D026). O passo só apaga e refaz uma pasta chamada `fotos`.
- **No site:** a imagem vem da cópia do próprio site; se ela faltar, o site usa o endereço oficial do Senado; se este falhar, ou se não houver foto provada, mostra as iniciais. O crédito segue sendo "Foto oficial publicada pelo Senado Federal". `public/_headers` dá uma semana de cache às cópias.
- **Tecnologia nova: Pillow** (13.0.0), o único acréscimo. Sem custo. Era preciso um redimensionador, e o WebP vem pronto nele.
- **Resultado medido em 23/11/2026:** as 81 fotos viraram 162 arquivos que somam **3,4 MB** (contra 23 MB): a cópia pequena tem 10 KB em média (17 KB no máximo) e a grande, 32 KB (54 KB no máximo). No navegador, a home carregou 26 imagens, todas do próprio site, com **251 KB** no total (antes, só as 12 do mosaico passavam de 3 MB), e o cartão do Alan Rick passou de 241 KB para 27 KB. Conferido também o caminho de reserva: com uma cópia apagada, o perfil carregou a foto do Senado.
- **Reserva:** se uma cópia faltar, o site usa o endereço oficial da foto; apagar `web/public/fotos/` devolve o site a esse comportamento.
- **Por quê:** é a única opção que resolve o peso sem depender de um serviço de terceiros e sem custo, e a de reserva mantém o site funcionando se a cópia faltar.
- **Descartado:** só `preconnect` e menos fotos no mosaico (ajuda, mas não reduz o peso de cada foto); redimensionar na hora no Cloudflare (os limites do plano gratuito não foram verificados).
- **Pendente:** rodar este passo faz parte do build do site; ele ainda não está na rotina diária (que não existe).
- **Status:** aceita.
- **Atualização (31/12/2026):** o passo das fotos faz parte da rotina diária desde 04/12/2026 ([D059](#d059-atualização-diária-no-github-actions-com-registro-no-git)).

## D048: Só o ano atual e o anterior, com troca de ano na página do senador

- **Contexto:** o site só mostrava o último ano com dados ("Resumo de 2026"), mas o pipeline coletava, limpava e verificava as despesas de 2008 a 2026 em toda execução: 19 arquivos, 154 mil despesas, 1.539 consultas de resumo por verificação (uns 3 minutos) e 25 mil linhas de despesa mensal no banco. Os anos antigos não apareciam em tela nenhuma.
- **Decisão (23/11/2026, do mantenedor):**
  1. **O projeto processa só o ano atual e o anterior** (`anos_do_projeto()`, em `config.py`). A coleta, a limpeza e as verificações usam esses dois anos por padrão (`--anos` continua aceitando outro intervalo). A limpeza ignora arquivos de outros anos, mesmo que existam em `data/raw/`.
  2. **A página do senador abre num ano e deixa trocar para o outro.** O botão "Ver os dados de 2025 →" muda a página inteira para o ano escolhido. O endereço do ano que abre é o do senador (`/senador/{endereço}/`); o outro ano leva o ano no endereço (`/senador/{endereço}/2025/`), o que permite compartilhar o link de um ano.
  3. **Qual ano abre (regra de dois anos):** o atual, quando a verba dele já tem **pelo menos dois meses** (com um mês só, o "mês de maior uso" e a média não dizem nada, D030); senão o anterior, se houver. Se o atual for o único, abre o atual. Um ano só é oferecido se a verba dele foi provada (D035), ou se é o ano dos dados e há algo provado "de agora".
  4. **O que muda com o ano:** a verba (total, mês a mês, categorias, mês de maior uso), os fornecedores e, desde a D049, a moradia. **Salário, equipe e contato valem para um instante** (a folha do último mês, a lista de servidores e a página mensal de hoje) e **só aparecem no ano dos dados**: o Senadados não tem como provar essas coisas para o ano anterior, então, pela D025, elas simplesmente não aparecem quando se escolhe 2025.
- **Por quê:** o histórico antigo custava tempo e manutenção e não chegava ao cidadão. Dois anos bastam para a regra do início de cada ano: em janeiro, o ano novo ainda não tem despesa, e o perfil continua mostrando o último ano completo. Sai também o problema da cota de 2008 e 2009, que o Senado não explica.
- **O que se perde:** qualquer gráfico de tendência de vários anos, a "versão 2" do README ("histórico desde 2008") e a frase "de 2010 a 2026 tudo bate", que fica só como registro histórico em [verificacoes.md](verificacoes.md). **É reversível:** o Senado mantém os arquivos antigos, e `--anos` recoleta qualquer intervalo.
- **Altera:** a D026 (o histórico de cada senador desde 2008 deixa de ser mantido) e o resultado da D035 (2010 a 2026 viram registro histórico).
- **Atualização (30/11/2026):** ao trocar de ano, **a tela continua no mesmo lugar**, com o resumo na mesma altura, em vez de voltar ao topo. **Por quê:** no celular o resumo fica depois da foto, e voltar ao topo obrigava a pessoa a rolar tudo de novo.
- **Fora de escopo nesta decisão:** salário, equipe e moradia do ano anterior. **A moradia foi feita logo depois, na [D049](#d049-moradia-do-ano-anterior-com-três-fontes); salário e equipe seguem de fora.** Teriam de ser provados à parte (a folha de cada mês e, no caso da equipe, uma lista de servidores da época). **Não verificado:** se a API do Senado guarda a lista de servidores de 2025 e se o resumo de 2025 traz a moradia mês a mês; não testei.
- **Atualização (03/12/2026, a pedido do mantenedor):** trocar de ano **não soma uma página ao histórico**: o outro ano substitui a página, e a seta e o voltar do navegador saem do perfil com um toque. O endereço continua mudando com o ano. Detalhes e motivo na [D055](#d055-seta-de-voltar-no-perfil-e-na-comparação).
- **Atualização (31/12/2026):** a página que abre mostra salário, equipe e contato atuais mesmo quando é a do ano anterior ([D067](#d067-a-virada-do-ano-e-a-troca-de-legislatura)).
- **Status:** aceita.

## D049: Moradia do ano anterior, com três fontes

- **Contexto:** a D048 deixou de fora, no ano anterior, tudo o que é "foto de hoje". Em 23/11/2026 pesquisei, só em leitura, o que dava para provar de 2025 ([D048](decisoes.md#d048-só-o-ano-atual-e-o-anterior-com-troca-de-ano-na-página-do-senador)). A **moradia** foi a única que passou: o resumo da API, o resumo da tela do portal e a página mensal de benefícios existem por ano. O que não existe para 2025 é a quarta fonte da [D039](#d039-verificação-automática-da-moradia-mês-a-mês), a lista do mês, que só diz quem usa o benefício **hoje**.
- **Decisão (23/11/2026):** o passo `moradia` confere **dois anos**: o atual, com as quatro fontes (como antes), e o anterior, com as **três** que existem para ele (`compare_moradia(..., usar_lista=False)`). Os resultados são `identico` ou `explicado` (a tela diz "renúncia" onde a API diz "não utilizou") ou `sem_explicacao`; **não há `pendente` no ano anterior**, porque ele nasce da comparação com a lista de hoje. Cada ano tem o seu freio de 5% (D037). A coleta do ano anterior grava `data/raw/moradia/uso_{ano}.json`, sem a lista.
- **No JSON (contrato, versão 2):** `moradia` deixou de ser `{ano, meses}` e passou a `{ "anos": [{ano, meses}] }`, um bloco por ano provado, do mais antigo ao mais recente. A carga já aceitava vários anos (as tabelas têm a coluna `ano`) e não mudou. **Quebra o site:** `versao_contrato` sobe para 2.
- **No site:** a moradia aparece na visão de 2025 (cartão, chips e a guia), e o texto "de onde vem este número" diz "três publicações" em 2025 e "quatro" em 2026. Só quem tem a verba de 2025 provada tem a página de 2025 (D048), então quem não era senador naquele ano não aparece como "não usou".
- **Resultado em 23/11/2026:** 2025: **80 idênticos e 1 explicado, e a moradia aparece para 81**; 72 senadores usaram algum benefício. 2026: 77 idênticos, 1 explicado e 3 pendentes (como antes). Ensaio da carga na produção: `moradia_verificada` 78 → 159 linhas, `moradia_meses` 1.559.
- **Limite:** com três fontes em vez de quatro, a prova do ano anterior é um pouco mais fraca: não há como saber se a página mensal estava atrasada em relação ao fim do ano. As três fontes vêm do mesmo sistema do Senado (D027). **Não verificado:** se o Senado corrige a página mensal de 2025 depois; o pipeline reconfere todo dia.
- **Não entram:** o salário de 2025 (em nenhum mês de 2025 as cinco provas da D041 passam: de 8 a 35 senadores por mês têm folha suplementar com valores, contra 2 em outubro de 2026) e a equipe de 2025 (a conferência do resumo contra a tela dá 67 iguais, 6 diferentes e 8 sem dado, e 6 de 73 passa do freio de 5%; também **não verificado** a que data de 2025 o resumo se refere).
- **Status:** aceita.

## D050: Comparação de dois senadores, lado a lado

- **Contexto:** a [D021](#d021-comparação-lado-a-lado-entra-no-mvp) pôs a comparação de dois senadores no MVP, e o público do Senadados é quem "não entende nada" de dados. Em 24/11/2026 montei seis formas de mostrar a mesma comparação (lado a lado, só frases, barras pareadas, a diferença em destaque, uma pergunta por vez, e régua com os meses) numa tela de teste, e o mantenedor escolheu a **lado a lado**.
- **Decisão (24/11/2026, do mantenedor):**
  1. **A tela é `/comparar/`**, com os dois senadores escolhidos por busca de nome. O endereço guarda a escolha (`?a=alan-rick&b=ana-paula-lobato`), para o link da comparação poder ser copiado e compartilhado; como o site é estático, a escolha é lida no navegador, e não há uma página por par (seriam 6.480). O perfil ganhou o botão "Comparar com outro senador →".
  2. **Uma barra fixa abaixo do cabeçalho** mostra sempre os dois senadores (foto e nome) e o botão de trocá-los de lugar, para que no celular nunca se perca quem é quem.
  3. **Seis cartões, um por guia do perfil**, na mesma ordem: salário, verba, em que usou, quem vendeu ou prestou serviço, gabinete e moradia. O contato fica de fora, porque endereço e telefone não se comparam. Cada cartão traz os dois valores, uma barra pareada na mesma escala (onde há um número comparável), a diferença, quem tem o maior número e uma frase pronta. A verba traz ainda o gráfico mês a mês dos dois e o mês de maior uso de cada um; "em que usou" traz todas as categorias, cada uma com as duas barras; "quem vendeu" traz as três empresas que mais receberam de cada um; a moradia traz os dois benefícios de cada um.
  4. **Só o ano dos dados**, igual para os dois. Dado que não vale para o ano (salário e gabinete só existem no ano dos dados, [D048](#d048-só-o-ano-atual-e-o-anterior-com-troca-de-ano-na-página-do-senador)) fica sem valor.
  5. **Só o comprovado (D025):** o que um dos dois não tem vira "Sem dado", e a frase diz de quem é a falta. Nada é estimado nem preenchido.
  6. **Sem julgamento (D010, D024):** a frase diz "a mais" e "a menos", nunca "gastou demais"; o destaque marca só o número maior, sem cor de "bom" ou "ruim". As duas cores são o preto e o verde-limão com contorno, que se distinguem sem depender do tom. Quando os períodos com notas são diferentes (um senador com notas até outubro e outro até novembro), a frase avisa e o cartão mostra a média por mês.
  7. **Os dois senadores têm de ser diferentes:** a lista não deixa escolher o mesmo duas vezes.
- **Por quê:** o lado a lado é a forma mais parecida com o que as pessoas já conhecem de uma tabela de comparação, e a barra pareada e a frase tiram a necessidade de fazer conta. As regras 4 a 6 só repetem, para a comparação, o que o resto do site já exige.
- **Não entra nesta decisão:** a posição entre os senadores, o ranking e a comparação com a média do grupo. Eles comparam com o grupo todo e seguem o "tudo ou nada" da [D037](#d037-exibição-por-tipo-de-dado-e-freio-de-segurança), que ainda depende de definir quem entra no grupo. A comparação de dois senadores não depende disso.
- **Descartado:** as outras cinco formas (só frases, barras pareadas isoladas, diferença em destaque, uma pergunta por vez, régua); uma página por par de senadores (6.480 páginas); um aviso sobre "limites por estado" (seria uma afirmação sobre regra, [D022](#d022-ranking-nacional-com-contexto-de-estado-e-região)).
- **Não verificado:** Safari e Firefox, leitor de tela e o contraste medido.
- **Implementação:** `web/src/lib/comparar.ts` (regras, com testes), `web/src/components/Comparador.tsx` e `web/src/app/comparar/page.tsx`.
- **Status:** aceita.
- **Atualização (30/11/2026, a pedido do mantenedor):** a cor do segundo senador deixou de ser o verde-limão e passou a ser o **violeta** (`#7c5ce6`); a do primeiro continua o preto. **Altera o item 6.** Por quê: o verde também marca o destaque do número maior, e não dava para saber se o destaque era do senador da esquerda ou se indicava a cor do senador da direita. Agora o verde só significa destaque. Conferido com um validador de paleta: o violeta se distingue do preto e do verde também nas simulações de daltonismo e tem contraste de pelo menos 3:1 com o branco. Na mesma revisão, o título ficou centralizado e o subtítulo saiu, os rótulos "Primeiro" e "Segundo" saíram, a bola de cada senador passou para o lado direito da caixa de escolha, maior, a barra fixa perdeu a linha de baixo e a data dos dados virou um selo, com o botão de copiar o link centralizado.
- **Atualização (30/11/2026, a pedido do mantenedor): a comparação passou a ter os dois anos. Altera o item 4.**
  - Um botão com o ano atual e o anterior, no selo da data, troca o ano **dos dois ao mesmo tempo**: nunca se compara um ano de um com outro ano do outro.
  - **Abre no ano dos dados** quando é o que o perfil dos dois abre (a regra da [D048](#d048-só-o-ano-atual-e-o-anterior-com-troca-de-ano-na-página-do-senador)); senão, no anterior. O endereço passou a guardar o ano (`&ano=2025`), e o botão "Comparar" do perfil leva o ano que a pessoa está vendo.
  - **No ano anterior aparecem** a verba, as categorias, os fornecedores e a moradia. Salário e gabinete saem quando nenhum dos dois os tem, porque valem para um instante; se a folha for desse ano (como no começo de um ano), o salário aparece.
  - **Quem não tem a verba do ano anterior fica sem dado em tudo**, inclusive na moradia, como no perfil ([D049](#d049-moradia-do-ano-anterior-com-três-fontes)): sem isso, quem talvez nem estivesse no mandato apareceria como "não usou". Em 23/11/2026, eram 72 senadores com a verba de 2025 comprovada, 67 deles com notas nos 12 meses, e 9 com a moradia de 2025 comprovada mas sem a verba.
  - **Por quê:** o ano anterior é o ano completo, o perfil já permitia trocar de ano e a comparação não, e, usando só o ano dos dados, a tela quase esvaziaria em janeiro.
- **Atualização (30/11/2026, a pedido do mantenedor): link de volta ao perfil.** Quem chega à comparação pelo botão de um perfil vê, ao lado de "Copiar o link" (texto encurtado para os dois caberem juntos), o botão "← Voltar ao perfil", que mostra o nome ao passar o mouse e para leitores de tela, leva ao mesmo ano em que a pessoa estava e continua apontando para esse perfil mesmo que ela troque os senadores. O botão do perfil acrescenta `de=perfil` ao endereço; a tela guarda a origem no histórico do navegador e tira o parâmetro, para o link copiado não levar a origem junto. **Por quê:** o clique na marca leva à página inicial, e não ao senador que a pessoa via. **Descartado:** um "Voltar" que imita o botão do navegador (poderia jogar a pessoa para fora do site) e mostrar o link a quem abriu um endereço compartilhado (nunca esteve no perfil). O mantenedor viu quatro posições (no cabeçalho, centralizado acima do título, com a foto e junto de copiar o link) e escolheu a última; a primeira versão, no alto à esquerda, não agradou.
- **Substituído no mesmo dia (30/11/2026) pela [D055](#d055-seta-de-voltar-no-perfil-e-na-comparação):** o botão "← Voltar ao perfil" saiu da comparação, que fica só com "Copiar o link"; o endereço não leva mais `de=perfil`.
- **Atualização (30/11/2026, a pedido do mantenedor): revisão da linguagem. Altera os itens 3 e 5.**
  - **As mesmas palavras do perfil do senador**, para as duas páginas conversarem: "salário-base", "depois dos descontos", "Média de … por mês, de janeiro a …", "Valor registrado em …", "% do total", "tiveram notas reembolsadas", "trabalham no gabinete, segundo o Senado", "Usou em todos os … meses" e "Empresas que mais receberam".
  - **Uma frase por cartão, com o nome dos dois** ("Fulano recebe R$ … a mais que Beltrano"). Saiu a linha "[nome] tem mais", que repetia a frase; quem tem o número maior continua destacado.
  - "Sem dado" passou a **"Sem informação"**, e as frases de falta dizem "informação comprovada". A frase da moradia diz em quantos meses cada benefício foi usado.
  - **Por quê:** o site é para qualquer pessoa entender, e frases repetidas ou abreviadas ("teve notas de 34 empresas a mais", "a maior fatia") soavam estranhas.
- **Atualização (30/11/2026, a pedido do mantenedor): telas estreitas.** O ensaio do [teste](testes.md) e a medição que o seguiu mostraram que, nos celulares de até 360 pontos, o número de um senador caía por cima do número do outro, e que nomes saíam cortados nas barras (em todas as larguras) e na escolha do topo (no celular e no tablet). Agora as duas colunas são sempre iguais e o número diminui um pouco nas telas estreitas; no celular o nome fica **em cima da barra** e, nas telas maiores, a coluna do nome é mais larga; na escolha do topo, até 900 pontos o nome ocupa até três linhas e, no celular, a **bolinha da cor vai para o canto da foto**. Os títulos dos cartões passaram ao nível 2, para os leitores de tela não pularem um nível (o desenho não muda). Medido com os 81 senadores em pares, de 320 a 1.280 pontos, sem número sobreposto nem nome cortado.

## D051: Sem ranking entre os senadores

- **Contexto:** o escopo previa um ranking do uso da verba (D022) e, no perfil, a posição do senador entre os outros em três faixas. Os dois ainda não existiam, e faltava decidir quem entraria no grupo (quem não tem despesa no ano não tem valor para comparar).
- **Decisão (30/11/2026, do mantenedor):** o Senadados **não terá ranking**. Saem também a posição entre os senadores, que dependia dele, e o endereço `/ranking` previsto para a API. **Substitui a D022.**
- **Por quê:** decisão do mantenedor. O motivo não foi registrado.
- **O que continua:** a comparação de dois senadores escolhidos pela pessoa ([D050](#d050-comparação-de-dois-senadores-lado-a-lado)), que não ordena ninguém. A regra "tudo ou nada" para dado que compara o grupo todo ([D037](#d037-exibição-por-tipo-de-dado-e-freio-de-segurança)) continua valendo, mas hoje o site não mostra nenhum dado desse tipo.
- **Status:** aceita.

## D052: Página "Sobre os dados", frases do Senado onde existem

- **Contexto:** o escopo (§4.4) pedia os termos explicados "sempre nas palavras do próprio Senado, com a fonte". Em 30/11/2026, o catálogo de dados abertos traz a definição de **escritório de apoio** e de **imóvel funcional e auxílio-moradia**, e as perguntas frequentes (textos de 2013 e 2014) falam da cota, do mandato e dos suplentes. Não encontramos, nas páginas consultadas, definição do Senado para salário-base e equipe do gabinete. O glossário legislativo foi consultado e não traz esses termos.
- **Decisão (30/11/2026):** a página `/sobre-os-dados/` explica cada termo em linguagem simples, como **explicação do Senadados**, e destaca, à parte e sem alteração, a **frase do Senado** quando existe, com o link, o ano do texto quando é antigo e o dia em que foi lida. **Altera** o "sempre nas palavras do Senado" do escopo. A página traz ainda de onde vem cada informação, a frase de que não há auditoria, o que o site não faz, como pesquisar mais e dois modelos de citação. O link para ela está no cartão "Dados oficiais" da home, na página "Verificações" e no fim de cada perfil.
- **De propósito de fora:** os valores e as regras que as mesmas páginas do Senado citam (D024); a resposta "Quanto ganha um Senador?", de 2013, com um valor que já não é o atual.
- **Cuidado:** as frases são copiadas à mão e não se atualizam sozinhas. Se o Senado mudar a página, é preciso ler de novo e trocar a data.
- **Descartado:** escrever como se fosse do Senado uma explicação nossa; deixar sem explicação os termos para os quais não há frase.
- **Status:** aceita.
- **Atualização (30/11/2026, a pedido do mantenedor):** os atalhos param com o título **logo abaixo do cabeçalho**, no celular e no computador. Paravam cerca de 90 pontos abaixo, porque a folga do cabeçalho era descontada duas vezes; e o último, "Como citar", não subia por a página acabar antes, o que se resolveu dando ao fim da página a altura da tela. Pelo mesmo motivo, os botões "Entender" do perfil agora param no mesmo ponto (paravam 14 pontos abaixo). O botão que o ambiente de desenvolvimento punha no canto das páginas foi desligado; ele não existe no site gerado.
- **Atualização (30/11/2026, a pedido do mantenedor): botão "Voltar".** "Sobre os dados" e "Verificações" ganharam um botão centralizado no alto e no fim da página: **"← Voltar ao perfil"**, para quem chegou por um perfil (no mesmo ano em que estava, mesmo passando de uma página à outra), e **"← Voltar ao início"** para os demais. A origem chega no endereço (`?de=...`), passa para o histórico do navegador e sai do endereço, como na comparação ([D050](#d050-comparação-de-dois-senadores-lado-a-lado)); só um senador que está no site vira destino. **Por quê:** o clique na marca leva à página inicial, e não havia um caminho visível de volta. **Descartado:** o botão misturado aos atalhos da página (confunde) e um botão flutuante (cobre o texto no celular).
- **Atualização (03/12/2026, a pedido do mantenedor): link do perfil para "Verificações".** No fim de cada perfil, em "Como pesquisar mais", entrou o link "Verificações: o que conferimos e o que ficou de fora", abaixo do de "Sobre os dados" e com a mesma origem no endereço, para o botão "Voltar" levar de volta ao perfil, no mesmo ano. **Por quê:** o `fluxos.mjs` avisava que o perfil não tinha esse caminho ([testes.md](testes.md)), e é a página que diz o que ficou de fora; quem está num perfil sem algum dado só a achava pela página inicial.
- **Atualização (03/12/2026, a pedido do mantenedor, revendo as páginas no celular): a seta no lugar do botão.** O botão "← Voltar" do alto e do fim de "Sobre os dados" e "Verificações" saiu, e as duas páginas ganharam a **mesma seta redonda do cabeçalho** do perfil e da comparação ([D055](#d055-seta-de-voltar-no-perfil-e-na-comparação)), no celular e no computador. O destino não mudou: o perfil de onde a pessoa veio, no mesmo ano, ou a página inicial; o nome do destino fica no texto lido pelos leitores de tela ("Voltar ao perfil de ..."). No mesmo pedido: o título "Verificações" ficou **centralizado**, como o de "Sobre os dados"; a frase "Não mostramos nomes aqui..." ganhou **destaque** (fundo verde-claro e borda, como "O que aparece no Senadados" dos casos); e o fim das duas páginas deixou de ter folga, **o que desfaz a altura de tela dada ao fim de "Sobre os dados"** em 30/11: o atalho "Como citar" agora para onde a rolagem acaba, e não mais logo abaixo do cabeçalho. **Por quê:** uma seta só, no mesmo lugar, em todas as páginas que têm volta, e sem espaço vazio no fim. **Descartado:** manter o botão no fim da página (o rodapé e a seta do alto já cobrem a volta).

## D053: Sem canal para reportar erro nem registro de correções

- **Contexto:** o escopo (§4.5) pedia, na página "Verificações", um canal para qualquer pessoa reportar um erro e um registro público das correções. Era o que faltava nas telas do site.
- **Decisão (30/11/2026, do mantenedor):** os dois **saem do escopo**. Com isso, as telas do site previstas para a versão 1 estão feitas.
- **Por quê:** decisão do mantenedor. O motivo não foi registrado.
- **Consequência:** o site não oferece um caminho para o visitante avisar de um erro. As correções continuam visíveis no repositório: nas decisões, no [verificacoes.md](verificacoes.md) e no histórico de commits.
- **Status:** aceita.

## D054: Rodapé com a autoria e os perfis do mantenedor

- **Contexto:** o rodapé foi removido em 20/11/2026 ([D046](#d046-site-em-nextjs-16-com-exportação-estática-fontes-hospedadas-e-testes-com-vitest)). Antes de publicar, o mantenedor pediu um rodapé com o nome dele.
- **Decisão (30/11/2026):** todas as páginas terminam com **"© Chrystiano Moura"** e dois ícones, com os links para o **LinkedIn** e o **GitHub** dele. No perfil do senador, o rodapé fica dentro da coluna da direita, para o cartão da esquerda continuar sem se mover. Na mesma revisão, no celular o "Limpar filtros" da página inicial passou a ficar centralizado, e os endereços longos do Senado na página "Verificações" passaram a quebrar a linha (estouravam a largura da tela).
- **Por quê:** o projeto é de portfólio, e o rodapé diz quem o fez.
- **De fora:** o rodapé não traz outros dados pessoais, nem repete a fonte dos dados, que continua em cada guia e em "Sobre os dados" ([D009](#d009-citação-da-fonte-em-toda-página)).
- **Status:** aceita.

## D055: Seta de voltar no perfil e na comparação

- **Contexto:** no perfil, o caminho de volta era o clique na marca, que não se percebe como um botão e leva sempre à página inicial. A comparação tinha um "← Voltar ao perfil" ([D050](#d050-comparação-de-dois-senadores-lado-a-lado)).
- **Decisão (30/11/2026, do mantenedor):** as páginas de senador e a **comparação** ganham uma **seta redonda no cabeçalho**, à esquerda da marca, no celular e no computador. Ela volta à **página anterior dentro do site**, no ponto em que a pessoa estava (a lista da inicial, a comparação com a mesma escolha); quem abriu um perfil direto por um endereço vai à **página inicial**, e quem abriu a **comparação** direto vai ao **perfil do senador da esquerda**, para a seta dela sempre levar a um senador. O botão "Voltar ao perfil" **sai da comparação**, que fica com "Copiar o link"; para voltar, de um lado e do outro, a seta basta.
- **Como:** o site anota, no histórico do navegador, a posição de cada página na visita e de qual página se veio, sem apagar o que o Next.js guarda ali (sem isso, voltar à primeira página a recarregaria inteira, e a pessoa perderia o ponto em que estava; o erro foi achado e corrigido em 30/11/2026, antes de publicar). A seta só usa o voltar do navegador quando há uma página anterior aqui mesmo. Com a mesma anotação, o botão "Voltar" de "Sobre os dados" e "Verificações" ([D052](#d052-página-sobre-os-dados-frases-do-senado-onde-existem)) volta pelo histórico quando a página de antes é o próprio destino, para a pessoa reaparecer no mesmo ponto e a seta não a levar de volta.
- **Altera:** a D050, que tinha descartado um "Voltar" que imitasse o do navegador porque ele poderia jogar a pessoa para fora do site. A anotação das posições resolve esse risco.
- **Consequência:** trocar de ano no perfil conta como uma página, então a seta primeiro volta ao outro ano. **Desfeito em 03/12/2026** (veja abaixo).
- **Atualização (03/12/2026, a pedido do mantenedor): trocar de ano não conta mais como página.** Quem alternava os anos precisava tocar na seta uma vez por troca antes de sair do perfil, e parecia que a seta não funcionava. Agora o outro ano **substitui** a página no histórico: a seta e o voltar do navegador (o gesto do celular, inclusive) levam de uma vez para onde a pessoa estava antes do perfil, no mesmo ponto da rolagem. O endereço continua mudando com o ano, então o link copiado abre no ano certo. **Como:** o botão de ano navega com substituição, e as anotações do site no histórico (posição e página de origem), que o Next.js não guarda nessa troca, são devolvidas logo depois. **Perde-se:** o voltar do navegador não desfaz mais a troca de ano; para isso existe o botão do ano, à vista. **Descartado:** só a seta pular os anos, com o voltar do navegador como antes (os dois "voltar" se comportariam diferente). O `fluxos.mjs` confere a ida e volta pela lista, com a seta e com o voltar do navegador, e a seta num perfil aberto direto depois de trocar de ano; sem a substituição, ele acusa 9 erros.
- **Atualização (03/12/2026):** a mesma seta passou a ficar em "Sobre os dados" e "Verificações", no lugar do botão "← Voltar" ([D052](#d052-página-sobre-os-dados-frases-do-senado-onde-existem)). Lá ela leva ao perfil de onde a pessoa veio ou à página inicial, como o botão levava.
- **Descartado:** a seta levar sempre à página inicial (perderia a comparação); a seta sobre a foto (some quando a pessoa rola); um botão acima da foto (empurra o cartão para baixo).
- **Status:** aceita.

## D056: Teste completo antes de publicar

- **Contexto:** o mantenedor pediu um teste muito robusto antes da publicação. Havia testes do código e conferências soltas em [ferramentas/](../ferramentas/README.md), mas nada abria todas as páginas nem usava o site como uma pessoa, e os defeitos de tela vinham sendo achados à mão.
- **Decisão (30/11/2026):** um roteiro escrito ([testes.md](testes.md)), com uma parte automática que roda por um comando só e uma lista do que só uma pessoa confere. Entram quatro verificações novas: privacidade (site gerado e histórico do git), todas as páginas em sete larguras, os fluxos com cliques de verdade e as notas do Lighthouse. As conferências antigas passam a **falhar de verdade** (código de saída) quando acham erro.
- **Como:** a varredura conversa com o Chrome já instalado pelo protocolo de depuração dele, em um script nosso, como o das imagens de prova. O **Lighthouse** roda pelo `npx` e **não entra no projeto** como dependência. Os mesmos scripts testam o site publicado (variável `BASE`).
- **Por quê:** sem custo e sem dependência nova ([AGENTS.md](../AGENTS.md), seção 7); comparar cada número da tela com o arquivo de dados cobre todos os senadores, e não uma amostra.
- **Descartado:** Playwright ou Cypress (dependência e navegadores baixados, para um site que é feito de arquivos prontos); testar só uma amostra de páginas.
- **Limite:** a parte automática usa só o Chrome. Safari, Firefox, celular de verdade e leitor de tela ficam na parte manual.
- **Atualização (03/12/2026): o Lighthouse só roda depois da publicação**, por decisão do mantenedor. No servidor local não há compressão nem cache como no Cloudflare, e as notas variam entre as rodadas (veja os achados em [testes.md](testes.md)), então a medida que vale é a do site no ar. O `testar.sh` só roda a etapa `lighthouse` com `BASE` apontando para o site publicado; sem ela, a etapa é pulada sem contar como falha.
- **Status:** aceita.

## D057: Prova dos dados, promessas escritas primeiro e um teste para cada uma

- **Contexto:** a essência do projeto é comprovar dados, e o [teste completo](testes.md) (D056) cobre sobretudo a qualidade do site. A conferência dos dados é em boa parte circular: o pipeline gera o dado e o teste o compara com ele mesmo em outro formato, o que prova que nada se perdeu no caminho, mas não que o site mostra o que o Senado publica. Essa segunda prova hoje está só no M10, feito à mão em cinco senadores. O mantenedor pediu um teste em que cada dado exibido esteja coberto e que sirva de base para uma seção do README sobre por que confiar nos dados.
- **Decisão (01/12/2026):** escrever **primeiro** as promessas que o README poderá fazer ([prova.md](prova.md)), cada uma com um número e um teste que a sustente; o que não puder ser provado sai do texto. Construir, nesta ordem:
  1. um **manifesto** de cada dado exibido, com um teste que reprova se um dado exibido (ou um campo novo do contrato) ficar sem conferência;
  2. a **conferência no sentido inverso**: cada número, e-mail, telefone, nome e data do texto de cada página precisa ser rastreável a um campo dos arquivos de dados;
  3. **teste de mutação** (estragar os dados de propósito e exigir que o teste acuse) e **repetibilidade** (mesmos dados brutos, mesmos arquivos, byte a byte, com hash dos brutos);
  4. um **verificador independente que lê o portal do Senado**, para os 81 senadores, no mesmo dia da carga. Ele não usa código do `pipeline/` e não recalcula regra nenhuma: compara o texto que o portal exibe com o que o site exibe.
- **Por quê:** o que convence é a prova independente e completa, e não uma amostra. Escrever a promessa antes evita construir teste que não serve a nada e evita prometer no README o que o teste não cobre ([princípio 3](../AGENTS.md)). O verificador "burro" reduz o risco de o verificador e o pipeline errarem juntos.
- **Descartado:** prometer "perfeito" ou "cada vírgula" (cobertura total do que é exibido é verificável; ausência de erro não é); verificar só pelas APIs (menos frágil, mas deixa campos sem segunda opinião); pôr no README, desde já, o texto que ainda não tem teste.
- **Limites:** o portal e as APIs vêm do mesmo sistema do Senado ([D027](#d027-como-conferir-os-dados)), então a prova é de **fidelidade ao que o Senado publica**, não de que o Senado esteja certo. O salário provavelmente fica sem segunda opinião do portal, porque a consulta de remuneração exige reCAPTCHA e o projeto não o contorna. **Lido em 01/12/2026:** os `robots.txt` de `www25` (`Crawl-delay: 10`) e `www12`; o de `www6g`, host das páginas de transparência, devolve uma verificação de segurança e **não foi lido** (não será contornada). **Não verificado:** quais campos de cada página do portal existem para ler. O verificador do portal faz 1 pedido por vez, com pausa de 10 segundos, e **para e avisa** se aparecer um desafio. **Medido:** os testes de hoje deixam sem conferência os fornecedores (CNPJ, nome, valores), as categorias, os meses, o contato, o conteúdo da foto e o salário líquido entre banco e JSON ([prova.md](prova.md#o-que-os-testes-conferem-hoje-medido-em-01122026)).
- **Custo:** zero e sem dependência nova (Python e Node, que o projeto já usa).
- **Primeiro resultado (01/12/2026, dados de 30/11):** `ferramentas/conferencia/brutos.py` recalcula a verba (total, meses, categorias) e os fornecedores a partir das despesas brutas, sem usar o código do pipeline, e compara com o site: **8.014 campos, 0 erros**. Ele estraga os dados de propósito de 17 jeitos (um centavo, um mês, uma categoria, um nome, a ordem, um CNPJ, uma empresa a menos, um grupo, os fornecedores de dois senadores trocados...), e **as 17 mutações foram acusadas**. **No mesmo dia** o script passou a conferir também a identidade, o mandato, a foto (endereço, crédito, arquivos e tamanhos das cópias, nenhuma repetida) e o contato do gabinete (a regra da D040 reescrita): **9.960 campos, 0 erros, 34 de 34 mutações acusadas**. A segunda rodada acusou 1 caso, `RENZO BRAZ ` com espaço no fim na API, que o site mostra sem o espaço (o pipeline tira os espaços das pontas), e a regra do script foi corrigida. **Conteúdo das fotos (01/12/2026, com o aval do mantenedor para baixar as 81):** cada cópia do site, comparada com a foto oficial do próprio senador depois de recortada na mesma proporção, difere no máximo 0,8 (de 255), e a oficial mais parecida de outro senador difere 20,4. **10.122 campos, 0 erros, 39 de 39 mutações acusadas** (fotos trocadas, cinza liso, foto de outro, cópia pequena de outro, foto espelhada). Na primeira rodada uma cópia foi acusada (a oficial de Carlos Fávaro é mais larga que 4 por 5 e o site a recorta ao meio); era erro do script, que espremia a foto, e a regra passou a recortar antes de reduzir, sem afrouxar o limite. As fotos não vão para o disco: só o hash e o tamanho de cada uma ficam em `ferramentas/saida/fotos_oficiais.json`. **A tela (01/12/2026):** o `ferramentas/conferencia/tela.mjs`, usado pelo `paginas.mjs`, lê tudo o que o perfil mostra (gráfico mês a mês, categorias, fornecedores, contato, moradia, mandato, datas) e compara com o arquivo de dados **sem tolerância** (os valores abreviados passam a bater exatamente com o arredondado para milhares, e não mais com folga de R$ 500). Resultado nos 154 perfis (81 senadores, dois anos, dados de 30/11): **0 erros**; as **28 mutações** da tela foram acusadas, e **909 de 909** dados estragados de propósito em cada perfil foram acusados pela tela. **Limite:** a tela mostra os totais em milhares, então o centavo deles só quem prova é o `brutos.py`; e a página inicial, a comparação, "Verificações" e "Sobre os dados" ainda têm conferências mais fracas. **Não conferido:** a leitura do HTML do portal, porque o `portal.json` é a página já lida pelo pipeline. Na primeira rodada o script acusou 14 nomes de empresa; todos eram erro do próprio script (ele colapsava espaços que o Senado publica repetidos), e o site mostra o nome como o Senado o publica. **Limite:** a independência é de implementação, e não de especificação.
- **Decisões do mantenedor (01/12/2026):**
  1. A D057 está aceita.
  2. **Fornecedores:** a lacuna é fechada **antes de publicar**, recalculando CNPJ, nome, quantidade e total a partir das despesas brutas.
  3. **Salário:** o README diz que o valor tem uma fonte só e cinco provas internas, e a conferência por amostra feita por uma pessoa complementa. O pedido ao Senado fica opcional.
  4. **O verificador do portal não bloqueia a publicação** ([prova.md](prova.md#ordem-de-construção)): o site pode ir ao ar com as camadas que não dependem do portal, dizendo no README o que ainda falta.
  5. **Texto do README:** "o site mostra o que o Senado publica", e não "os dados estão corretos".
- **Status:** aceita.

## D058: Freio do salário por causa da falha e guarda antes de gravar

- **Contexto:** o freio de segurança da [D037](#d037-exibição-por-tipo-de-dado-e-freio-de-segurança) esconde um dado descritivo de todos quando mais de 5% dos senadores falham. A ideia é que muitas falhas juntas indicam um defeito nosso ou uma mudança do Senado. No salário, porém, ele contava também falhas em que **o próprio Senado publica um fato que impede a ligação**. Em 30/11/2026 os 4 senadores sem salário eram todos desse tipo (3 com folha suplementar com valores e 1 que o portal informa como desligado): 4,9%, a **um caso** de o salário sumir de todos, sem defeito nenhum. Em 01/12/2026 a folha suplementar de dezembro mostrou outra falha, de outra natureza, que zeraria o salário de todos ([D041](#d041-verificação-automática-do-salário-pela-identidade-do-senador), já corrigida). Por último, nada impedia que uma carga com um dado derrubado apagasse da nuvem o que estava certo: a carga apaga e regrava tudo ([D043](#d043-migrações-em-sql-puro-driver-psycopg-e-carga-que-ensaia-antes-de-gravar)). A andamento de 01/12/2026 pedia as duas decisões antes da rotina diária.
- **Decisão (03/12/2026, do mantenedor):**
  1. **Freio por causa, no salário.** Cada falha recebe uma causa. **Não contam** para o freio as falhas em que o Senado publica um fato que impede a ligação: folha suplementar com valores no mês, duas ou mais matrículas com o mesmo nome na folha, e vínculo diferente de "parlamentar" ou situação diferente de "ativo" (por exemplo, "desligado"). **Contam** as que podem ser defeito nosso ou mudança do Senado: erro de coleta, página sem o link de subsídios ou fora do formato, nome civil fora da folha, UF diferente, mês sem folha normal para o senador, líquido que não é a soma dos componentes, valor não positivo e folha em formato inesperado. **Quem falha, por qualquer causa, continua sem salário**; muda só o que pode esconder o salário de todos. O limite continua 5%.
  2. **Guarda antes de gravar, na carga.** Dentro da mesma transação, **antes de apagar as tabelas**, a carga lê quem tem cada dado no ar (verba e fornecedores por ano, salário, equipe, endereço, telefones, e-mail, foto, mandato e moradia por ano) e compara com o que vai gravar. Se, em algum dado, **mais de 5% dos senadores que continuam em exercício** perderiam o que tinham, **nada é gravado**: a carga explica qual dado caiu, o site continua com os dados anteriores, e só `--aceitar-queda`, depois de alguém conferir a causa, grava mesmo assim. Vale também no ensaio, que mostra a queda antes de qualquer gravação.
     - **Não conta como perda:** quem saiu da lista ([D026](#d026-só-senadores-em-exercício); em fevereiro de 2027 até 54 podem sair de uma vez), um ano que a nova carga já não cobre (a virada do ano, [D048](#d048-só-o-ano-atual-e-o-anterior-com-troca-de-ano-na-página-do-senador)), ganhar um dado e senador novo.
     - **Conta senadores, e não linhas:** um senador que perde os dois anos da verba é uma perda.
  3. **Pedidos ao portal:** contato, moradia e salário passam a pedir as páginas do portal de transparência com **2 pedidos simultâneos**, e não 8 (`PORTAL_WORKERS`, em `config.py`). O host dessas páginas mostra uma verificação de segurança a quem pede o `robots.txt` ([D057](#d057-prova-dos-dados-promessas-escritas-primeiro-e-um-teste-para-cada-uma)), e a rotina diária vai repetir esses pedidos todo dia. As APIs de dados abertos continuam com 8.
- **Por quê:** o freio existe para pegar defeito nosso, e não para punir o site por um fato que o Senado publica; separar as causas é o que a moradia já fazia com o `pendente` ([D039](#d039-verificação-automática-da-moradia-mês-a-mês)). A guarda cobre o que o freio não vê: uma queda **entre um dia e o outro**, inclusive de uma causa que o freio não conta (se o Senado trocasse "ATIVO" por outra palavra para todos, cada senador cairia em "situação diferente", que não conta no freio, mas a guarda acusaria a queda). Comparar só quem continua evita que a troca de mandatos trave a carga.
- **Descartado:** subir o limite do freio (esconderia defeitos de verdade); tirar o freio do salário (um defeito nosso poderia mostrar valores errados de quem passou nas provas por acaso); a guarda comparar o total de linhas (a saída de senadores e a virada do ano dariam falsos alarmes); uma migração para guardar a causa da falha no banco (a causa aparece na saída do comando e no texto do `detalhe`, que já fica no esquema interno).
- **Limites:** os dois 5% são um julgamento, como o da D037, e não um número pesquisado. A classificação das causas foi feita com o que se conhece até 01/12/2026; uma causa nova cai em "conta no freio", que é o lado seguro. A guarda compara com **o que está no ar**, e não com um histórico: uma queda lenta, de poucos senadores por dia, passa por ela. A guarda só funciona se a rotina diária parar quando a carga recusar (a rotina ainda não existe).
- **Testes:** 16 casos novos no salário (cada causa classificada, e o freio com fatos do Senado e defeitos misturados) e 15 na carga (leitura do que está no ar, limites de 4 e 5 em 81, saída de senadores, virada do ano, contagem por senador, a carga que não apaga nada quando a guarda recusa e a opção `--aceitar-queda`). Cada regra foi estragada de propósito, e os testes acusaram; uma mutação (contar linhas em vez de senadores) passou na primeira rodada, e o teste foi reforçado até acusá-la. 464 testes no total (eram 433).
- **Não verificado:** a guarda contra o banco de verdade (só com o banco falso dos testes). O pipeline **não foi rodado** com a folha de 11/2026 desde a correção de 01/12/2026, nem com estas regras. A próxima carga mostra o resultado real, e só acontece com o OK do mantenedor.
- **Atualização (31/12/2026):** "nome não está na folha" deixou de contar no freio ([D067](#d067-a-virada-do-ano-e-a-troca-de-legislatura)).
- **Status:** aceita.
- **Resultado (03/12/2026, com o OK do mantenedor):** coleta, limpeza, verificações e carga na Neon com os dados do dia. **Salário** (folha de 11/2026): 77 passam e 4 falham, todos fatos do Senado (3 com folha suplementar com valores e 1 "desligado"), então **0 contam para o freio**; antes da D058 seriam 4,9%, a um caso de esconder o salário de todos. **Guarda:** leu o banco de verdade (81 senadores no ar, todos continuam) e só achou perda na moradia de 2026, em 2 senadores que viraram pendentes, abaixo do limite; a carga foi gravada. Um segundo ensaio logo depois não achou perda nenhuma, e a soma da verba de 2026 é a mesma no banco local e na nuvem (R$ 27.531.860,25).
- **Atualização (31/12/2026):** a rotina diária existe e para quando a carga recusa ([D059](#d059-atualização-diária-no-github-actions-com-registro-no-git)).

## D059: Atualização diária no GitHub Actions, com registro no git

- **Contexto:** até 03/12/2026 a atualização era feita à mão: coleta, verificações, carga, exportação, build e publicação pelo `wrangler`. O README e a [D042](#d042-banco-no-neon-só-dados-agregados-dois-esquemas-e-carga-repetível) já previam o GitHub Actions, com as URLs do banco como segredos, e a [D058](#d058-freio-do-salário-por-causa-da-falha-e-guarda-antes-de-gravar) dizia que a guarda só protege o site se a rotina parar quando a carga recusar. Antes de montar, era preciso saber se o portal do Senado aceita os computadores do GitHub, porque o `www6g` mostra uma verificação de segurança a quem pede o `robots.txt`.
- **O que foi conferido (03/12/2026):**
  - **Termos:** a página de dados abertos do Senado, relida, continua dizendo que os dados são liberados "sob licença que permita sua livre utilização", sem falar de uso automático nem de limite de acessos ([fontes-de-dados.md](fontes-de-dados.md#termos-de-uso)). Nenhum dos endereços usados deixa ler o `robots.txt` (`www6g` mostra a verificação de segurança, `legis` e `adm` recusam e `www` não tem); só o `www12` publica um, que libera tudo.
  - **GitHub Actions, nas páginas oficiais:** os computadores padrão são gratuitos em repositório público (o nosso é); cada execução pode durar até 6 horas; o agendamento pode atrasar, e até ser descartado, em horários de muito movimento, sobretudo no começo da hora; aceita o fuso de Brasília; e, em repositório público, a rotina agendada é desligada depois de 60 dias sem atividade no repositório.
  - **Ensaio nos computadores do GitHub** (branch `ci/teste-atualizacao`, sem segredos, sem gravar e sem publicar): coleta, limpeza e todas as verificações rodaram em 3min19s, com os mesmos números da carga do dia (verba sem divergência sem explicação nos dois anos, equipe 80, moradia 78 e 81, contato 81, salário 77, foto e mandato 81). A moradia, o contato e o salário leem as páginas do `www6g` de cada senador, então **o Senado não mostrou a verificação de segurança** a esses computadores, nessa execução.
- **Decisão (03/12/2026, do mantenedor):**
  1. **Uma rotina no GitHub Actions** (`.github/workflows/atualizacao-diaria.yml`), todo dia às **7h17 de Brasília**: coleta, limpeza, as verificações, perfil e fotos; a carga no Neon (com a guarda da D058); a exportação; o build; as conferências (`privacidade.py`, `site.py`, `brutos.py`, `dados.py` e `paginas.mjs`, este em 320 e 1.280 pontos); e a publicação no Cloudflare Pages pelo `wrangler`. O dia dos dados é o de Brasília (`TZ`), para a virada do ano não acontecer 3 horas antes.
  2. **Falha fechada:** qualquer etapa que falha para a rotina, e o site continua com os dados anteriores. Não há `--aceitar-queda` na rotina: uma queda acusada pela guarda espera o mantenedor.
  3. **Rodar à mão é ensaio:** pela aba Actions, sem marcar "publicar", a carga é desfeita no fim e nada é publicado. `brutos.py` e `dados.py` só rodam quando a carga foi gravada, porque comparam o que foi baixado no dia com o banco.
  4. **Um commit por execução de verdade**, só com uma linha em [`data/atualizacoes.md`](../data/atualizacoes.md): data e hora, resultado (publicado, com a data dos dados e o número de senadores, ou a etapa em que parou) e o link da execução. O commit segue o padrão (`data: registra a atualização de DD/MM/AAAA`) e sai em nome de `github-actions[bot]`. **É a única exceção** à regra de que os commits são do mantenedor ([D012](#d012-commits-padronizados-e-sem-autoria-de-ia)): é uma automação do próprio repositório, e não autoria de IA.
  5. **Segredos**, criados pelo mantenedor: `DATABASE_URL_CARGA`, `DATABASE_URL_LEITURA`, `CLOUDFLARE_API_TOKEN` (só com permissão de editar o Pages) e `CLOUDFLARE_ACCOUNT_ID`. O endereço do banco é escondido do registro público da execução. Só a parte que grava o registro tem permissão de escrever no repositório.
- **Por quê:** é o que o projeto já tinha escolhido, sem custo e sem servidor nosso. O commit diário transforma o histórico num diário público das atualizações (coerência documental), mostra também os dias em que nada foi publicado e é atividade no repositório, o que deve evitar o desligamento dos 60 dias.
- **Descartado:** gravar os dados no git (a [D014](#d014-dados-crus-fora-do-git) e a [D044](#d044-site-antes-da-api-com-dados-em-arquivos-json-gerados-do-esquema-público) os deixam fora); uma trava nova contra dado que some de todos (a guarda da D058 já faz isso, contra o que está no ar); rodar no computador do mantenedor (depende dele ligado; fica como plano B se o Senado passar a bloquear o GitHub); publicar mesmo com uma conferência falhando (contraria a falha fechada); `paginas.mjs` nas sete larguras e `fluxos.mjs` todo dia (no ensaio de 04/12/2026, as sete larguras levaram 15 dos 18 minutos; servem para quando o código muda, [D056](#d056-teste-completo-antes-de-publicar)).
- **Limites e não verificado:**
  - Foi **uma** execução nos computadores do GitHub. O Senado pode passar a mostrar a verificação de segurança a eles; se isso acontecer, a moradia, o contato e o salário falham, e o freio (D037) ou a guarda (D058) param a publicação. Essa verificação é um controle contra robôs e **não é contornada**.
  - Não está confirmado se um commit feito pela própria rotina conta como atividade para a regra dos 60 dias. Se a rotina for desligada, basta religá-la na aba Actions.
  - Não verificado se o GitHub avisa por e-mail quando uma execução agendada falha, sem configurar nada.
  - O ensaio completo rodou em 04/12/2026 (branch `ci/atualizacao-diaria`, com os segredos): carga ensaiada e desfeita sem queda acusada, exportação, build e conferências com 0 erros (154 perfis comparados com os dados, 28 de 28 mutações acusadas), em 17min45s; com a tela conferida só em 320 e 1.280 pontos, o mesmo ensaio levou 6min29s, também com 0 erros. A publicação e o registro só rodam na `main`.
- **Status:** aceita.
- **Resultado (04/12/2026):** depois do merge, a rotina foi rodada à mão com "publicar". Gravou na Neon os dados de 04/12/2026 (guarda sem queda), passou nas conferências com 0 erros (`privacidade.py`, `site.py`, `brutos.py`, `dados.py` e `paginas.mjs`, com 154 perfis comparados com os dados), publicou em senadados.pages.dev e gravou a primeira linha de `data/atualizacoes.md`, num commit do `github-actions[bot]`. Tudo em 8min21s. A partir daí, roda sozinha às 7h17.
- **Ajuste (04/12/2026):** na primeira manhã, a execução agendada das 7h17 **não aconteceu** (nenhuma execução "schedule" no histórico do GitHub). O agendamento usava o fuso escrito (`timezone: America/Sao_Paulo`); passou a ser em UTC, `17 10 * * *`, que é 7h17 em Brasília, sem horário de verão desde 2019. A causa exata não foi confirmada; o horário em UTC é o formato que o GitHub documenta há mais tempo.
- **Ajuste (07/12/2026):** em 05 e 06/12 a execução das 7h17 só começou por volta das 15h45 (atraso do GitHub, causa não confirmada). A rotina passou para **0h43 de Brasília** (`43 3 * * *`), para o atraso caber antes da manhã, com uma **reserva às 12h43** (`43 15 * * *`) que só roda se o dia ainda não tiver "Publicado" em `data/atualizacoes.md` (job `decidir`). Um job `aviso` comenta, a cada execução de verdade, na issue "Aviso da atualização diária" (atribuída ao dono, que recebe e-mail e notificação) se atualizou ou não e a que horas. Custo: repositório público, minutos do Actions gratuitos; a reserva, quando não precisa rodar, dura segundos.
- **Atualização (31/12/2026):** a rotina hoje começa às **3h43 de Brasília**, pedida por um despertador na Cloudflare, com os horários do GitHub de reserva ([D066](#d066-despertador-da-rotina-diária-na-cloudflare)). Os horários de 7h17 e 0h43 acima são históricos.

## D060: Licença MIT para o código e CC BY 4.0 para os textos

- **Contexto:** até 04/12/2026 o repositório, público, não tinha licença. Sem licença, ninguém tem permissão legal de reusar o código, o que contraria a ideia do projeto (transparência e portfólio).
- **Opções:** MIT (permissiva e curta); Apache 2.0 (permissiva, com cláusula de patentes que o projeto não precisa); AGPL-3.0 (obriga quem publicar uma versão modificada do site a abrir o código, o que protege a ideia de transparência, mas afasta reuso e é mais pesada de explicar).
- **Decisão (04/12/2026, do mantenedor):**
  1. **Código: MIT** ([LICENSE](../LICENSE)), em nome de Chrystiano Moura.
  2. **Textos e documentação: CC BY 4.0** (os `.md`, os textos do site e as imagens de prova montadas pelo projeto): reuso e adaptação livres, citando o Senadados.
  3. **Dados do Senado e telas do portal reproduzidas nas imagens de prova:** ficam fora das duas licenças. Seguem as condições do Senado, que pedem no máximo a citação da fonte ([D009](#d009-citação-da-fonte-em-toda-página)).
- **Por quê:** a MIT é a mais simples e conhecida para um projeto de portfólio, sem custo nem obrigação para quem reusa além de manter o aviso. A CC BY é a licença usual para texto que se quer ver citado.
- **Status:** aceita.

## D061: Relatório da prova publicado em `data/`, pela rotina diária

- **Contexto:** o passo 7 da [prova](prova.md#ordem-de-construção) pede um relatório que junte o resultado de cada conferência, com a data, antes de a seção ir para o README. O gerador (`ferramentas/conferencia/relatorio.py`) existe desde 04/12/2026, mas o relatório ficava em `ferramentas/saida/`, fora do git, e o README não tinha o que citar.
- **Opções:** (a) deixar fora do git e citar só o `docs/prova.md`; (b) gravar à mão, de tempos em tempos, em `docs/`; (c) a rotina diária gravar o relatório do dia em `data/`, no commit que ela já faz ([D059](#d059-atualização-diária-no-github-actions-com-registro-no-git)).
- **Decisão (04/12/2026, do mantenedor): (c).**
  1. A etapa de conferências da rotina guarda a saída de cada conferência em `ferramentas/saida/teste/` (com `tee`; uma falha continua parando a rotina). A leitura do portal (P05) também.
  2. Uma etapa nova roda `relatorio.py --rotina` e entrega o arquivo ao job `registro`, que o copia para [`data/relatorio-da-prova.md`](../data/relatorio-da-prova.md) **só quando a atualização publicou**. Num dia que parou, fica o relatório do último dia publicado, que descreve o site que continua no ar; a linha de `data/atualizacoes.md` diz que parou.
  3. Com `--rotina`, o que a rotina não roda por tempo ([D056](#d056-teste-completo-antes-de-publicar)) aparece como "não roda na rotina", e não como falha: os testes do código e os fluxos de clique. Eles rodam no `testar.sh`, e a última rodada completa fica em `docs/andamento.md`. O relatório nunca para a rotina: quem para são as próprias conferências.
  4. A primeira versão do arquivo foi gerada à mão, em 04/12/2026, da rodada completa do `testar.sh`, para o README ter o que citar desde já. As próximas são da rotina.
- **Por quê:** é a mesma ideia do registro diário: o histórico do git vira a prova pública de cada dia, sem serviço novo e sem custo. Gravar só quando publicou evita que um dia parado apague o relatório que vale para o site no ar.
- **Descartado:** (a), porque o README não teria o que citar; (b), porque ficaria velho e dependeria de alguém lembrar.
- **Limites:** o relatório repete a linha de resumo de cada conferência, cortada em 400 caracteres, e não as listas de erros; a execução de cada dia, no GitHub, guarda a saída completa. Não é auditoria (P10).
- **Status:** aceita.

## D062: Cartão de compartilhamento, com uma imagem só para o site

- **Contexto:** até 04/12/2026, o site não tinha as tags de compartilhamento (Open Graph). Um link colado no WhatsApp, nas redes ou num e-mail aparecia só com o título, sem imagem.
- **Opções:** três desenhos para a imagem, mostrados ao mantenedor numa página de teste local, com a conversa do WhatsApp simulada nos temas claro e escuro: (A) creme, com as cores do site; (B) escuro, como o ícone; (C) verde da marca. Também se pensou numa imagem por senador, com a foto oficial.
- **Decisão (04/12/2026, do mantenedor): (A).**
  1. Uma imagem de 1200 × 630 para todo o site (`web/public/compartilhamento.png`): o nome com o anel verde, a frase da página inicial ("O que o Senado publica sobre cada senador, de forma simples."), o endereço e "Fonte: Senado Federal". Gerada por `ferramentas/marca/gerar_compartilhamento.mjs`, no Chrome, com as fontes do próprio site, sem dependência nova.
  2. Cada página leva título, descrição e endereço próprios no cartão (`web/src/lib/compartilhar.ts`): "Esperidião Amin · Senadados" e a descrição do perfil, por exemplo.
- **Por quê:** é o jeito como a maioria das pessoas vai chegar ao site, por um link num grupo. A mesma imagem para todos evita escolher um senador ou um número para destacar (neutralidade, [D051](#d051-sem-ranking-entre-os-senadores)) e não depende da foto do Senado, que pode mudar.
- **Descartado:** uma imagem por senador, com a foto (81 imagens a gerar a cada troca de foto, e o rosto de uma pessoa ao lado de um assunto de gastos pode sugerir mais do que o site diz); (B) e (C), pela escolha do mantenedor.
- **Limite:** a aparência foi conferida numa simulação; o WhatsApp guarda o cartão de um link por um tempo, e um link já compartilhado antes pode continuar sem imagem até essa cópia vencer (não verificado quanto tempo).
- **Status:** aceita.

## D063: Escopo do dia pela concordância das duas listas oficiais

- **Contexto:** em 09/12/2026 a rotina diária parou na verificação da cota. O Eduardo Girão (código 5976) voltou ao Senado, e o mandato do suplente Sargento Reginauro (5974) terminou em 08/12 ("Retorno do titular"). A API legislativa (`lista/atual`) já tinha trocado os dois, mas a lista da API administrativa (`/senadores`), que define o escopo do projeto ([D026](#d026-só-senadores-em-exercício)), ainda trazia o Reginauro e não trazia o Girão. A rota `recursos-utilizados` da mesma API administrativa já respondia 404 ("Senador não encontrado") para o Reginauro e 200 para o Girão. A verificação tratou o 404 de um senador como falha da verificação inteira, e a rotina parou, com o site nos dados do dia anterior (falha fechada, como a [D059](#d059-atualização-diária-no-github-actions-com-registro-no-git) pede). Troca de suplente por titular é rotina (11 suplentes em exercício; 54 mandatos terminam em 2027), e as duas listas não mudam juntas.
- **Opções:** (a) esperar a lista administrativa se corrigir; (b) tratar todo 404 de um senador como "saiu" (esconderia uma rota que mudou de nome em todos os 81); (c) o escopo do dia é a **interseção** das duas listas oficiais.
- **Decisão (09/12/2026, do mantenedor): (c).**
  1. A coleta baixa também a lista legislativa e grava `data/raw/escopo.json` com os senadores em que as duas listas concordam, e os códigos que ficaram de fora (só na administrativa, só na legislativa). `senadores_atuais.json` continua como o Senado publica.
  2. As despesas são filtradas por esse escopo, e a limpeza só lê os senadores dele. Todas as etapas seguintes leem os senadores do banco limpo, então o escopo vale para todas sem mudar nenhuma.
  3. **Falha fechada:** se as duas listas divergem em mais de 5% (`MAX_DIVERGENCIA_LISTAS`), se não têm nenhum código em comum, ou se a lista legislativa vem vazia, fora do formato ou fora do ar, a coleta para. Um 404 no resumo de um senador **do escopo** continua sendo erro.
  4. A saída da coleta diz quem ficou de fora e por quê. A conferência `dados.py` passa a comparar o site com o escopo do dia, e não com o tamanho da lista administrativa.
- **Por quê:** duas fontes oficiais independentes concordando é uma prova melhor do que interpretar um erro, vale para quem entra e para quem sai, e acompanha o Senado sem mudar o código. A guarda da carga ([D058](#d058-freio-do-salário-por-causa-da-falha-e-guarda-antes-de-gravar)) já não conta como perda quem saiu da lista.
- **Descartado:** (a), porque só adia e fevereiro de 2027 traria a mesma parada em escala maior; (b), porque transforma um sinal em silêncio.
- **Limites:** (1) o limite de 5% é um julgamento, como o da [D037](#d037-exibição-por-tipo-de-dado-e-freio-de-segurança); numa troca em massa (fevereiro de 2027) as listas podem divergir mais que isso por um dia, e a rotina para até alguém conferir. (2) Enquanto as listas divergem, o estado fica sem o senador de uma delas (o CE ficou com 2 em 09/12/2026) e volta sozinho quando concordam. (3) A etapa `perfil` baixa a lista legislativa de novo; as duas leituras são de horários diferentes, e uma diferença entre elas aparece no aviso do perfil. (4) A verificação da cota e a da equipe ainda param a rotina inteira por falha de um só senador, ao contrário de moradia e salário; isso não muda aqui.
- **Validação (09/12/2026):** (1) ensaio da rotina no GitHub, fora da `main`: coleta com 80 senadores, guarda da carga sem queda, build do site e conferências; as conferências do site acusaram só o 5974, porque o ensaio não grava e o site foi gerado do banco antigo. (2) Rodada completa numa cópia (branch) do banco Neon, depois apagada: carga gravada com 80 senadores, exportação, build e todas as conferências, incluindo `dados.py` e `brutos.py`, com 0 erros. A mutação "contagem trocada" da página inicial usava o valor fixo 80 e passou a partir da contagem real.
- **Testes:** 19 casos novos (escopo, caso real de 09/12/2026, limite de 5% pelos dois lados, listas sem nada em comum, lista legislativa quebrada ou fora do ar, o pedido em JSON, leitura do arquivo de escopo e a limpeza só com o escopo). Total: 483.
- **Status:** aceita.

## D064: Falha de um senador na cota e na equipe: retentativa mais paciente agora, isolamento adiado

- **Contexto:** a verificação da cota e a da equipe param a rotina inteira quando o pedido de **um** senador falha, ao contrário de moradia e salário, que isolam a falha (o senador vira `erro`) e deixam o freio de 5% agir. Em 09/12/2026 isso transformou o 404 de um senador numa parada geral ([D063](#d063-escopo-do-dia-pela-concordância-das-duas-listas-oficiais)). A D063 resolve a causa daquele dia. Ficou a pergunta se as duas etapas deviam passar a isolar a falha de um senador.
- **Opções:** (a) isolar, marcar o senador como `sem_explicacao` e manter o freio de 5% (a etapa aborta acima disso); (b) igual a (a), mas com um estado próprio, `indisponível`, e motivo público próprio; (c) não isolar agora, tornar a retentativa mais paciente e esperar evidência.
- **Decisão (09/12/2026, do mantenedor): (c).**
  1. **Retentativa mais paciente.** Erros que podem passar sozinhos (falha de rede, 429, 500, 502, 503, 504) são repetidos até 5 vezes, com espera de 3, 6, 9 e 12 segundos (30 no total). Eram 3 tentativas e 6 segundos. Erros que não passam sozinhos (404, 400...) continuam sem repetição. Vale para todo pedido de `get_json` e `get_text` (`TENTATIVAS` e `ESPERA_ENTRE_TENTATIVAS`, em `config.py`).
  2. **O isolamento por senador na cota e na equipe fica adiado.** A rotina continua parando por falha de um senador nessas duas etapas.
  3. **Gatilho para reabrir:** uma falha de um só senador na rotina real que **não** seja troca de mandato (essa a D063 cobre) e que a retentativa não resolva. Quando acontecer, a execução do dia mostra o motivo no log, e esta decisão é reaberta com o caso.
- **Por quê:** o único caso visto (09/12/2026) foi a troca de mandato, já coberto. A hipótese de um erro isolado de um senador era plausível, mas sem evidência. A retentativa cobre o caso mais provável, uma instabilidade curta do Senado, sem mudar nada do que o site afirma. Ocultar o número de um senador por falha de rede teria um custo visível ao cidadão, e a falha fechada atual (o site continua completo, com os dados do dia anterior) é mais conservadora.
- **Descartado:** (a), porque a razão pública de um número oculto na cota é uma lista fechada ("o resumo do Senado e as despesas detalhadas diferem", em `carga.py`), e usá-la para "não consegui ler o resumo" diria algo falso; ampliar a frase misturaria dois estados diferentes. (b) é o jeito certo se o isolamento for feito, mas muda a tabela e a contagem da página "Verificações" e os conferidores de página, e pede antes um mecanismo comum de isolamento e freio: hoje moradia, salário, contato, perfil e equipe repetem cada um o seu, e a cota seria o sexto.
- **Limites:** (1) cada pedido pode levar até 30 segundos a mais num dia de instabilidade; como a etapa para no primeiro pedido que desiste, o dia de uma queda longa demora mais para falhar, não mais para terminar. (2) Uma instabilidade de mais de 30 segundos ainda derruba o dia.
- **Testes:** 10 casos novos (as esperas de 3, 6, 9 e 12 segundos, aguentar 4 falhas seguidas, desistir na 5.ª, repetir cada status transitório e o erro de rede, e o `get_text`). Mutação (voltar para 3 tentativas) acusada por 4 testes. Total: 503.
- **Status:** aceita em parte (retentativa feita; isolamento adiado).

## D065: Folha suplementar de 13º e diárias não esconde o salário

- **Contexto:** em 28/12/2026 a rotina diária não publicou. A folha de 12/2026 ganhou a folha normal, e quase todos os senadores tinham também uma folha suplementar com o 13º. Pela prova 3 da [D041](#d041-verificação-automática-do-salário-pela-identidade-do-senador), qualquer valor numa suplementar escondia o salário: nenhum dos 81 passava, e a guarda da [D058](#d058-freio-do-salário-por-causa-da-falha-e-guarda-antes-de-gravar) barrou a carga. O Senado também acrescenta suplementares a meses já publicados: a folha de 11/2026, com 77 aprovados na rotina de 27/12, só tinha 57 no dia 28, com 20 suplementares de diárias.
- **Opções:** (a) continuar no mês anterior enquanto o novo tiver suplementar; (b) afrouxar a guarda (`--aceitar-queda` ou um limite maior que 5%); (c) aceitar a suplementar só com 13º; (d) aceitar a suplementar com 13º, diárias e descontos.
- **Decisão (28/12/2026, do mantenedor): (d).**
  1. Uma folha suplementar é aceita quando os únicos campos com valor são `gratificacao_natalina`, `diarias`, `previdencia`, `imposto_renda` e `remuneracao_liquida`, e a líquida dela é a soma dos componentes.
  2. Qualquer outro valor (salário-base, auxílios, vantagens etc.) continua escondendo o salário do senador e continua sendo fato do Senado, fora do freio. Uma conta que não fecha conta no freio.
  3. O valor mostrado continua sendo só o da folha normal. A guarda e o limite de 5% não mudam.
- **Por quê:** o site mostra o salário do mês. O 13º e as diárias são pagos à parte e não mudam esse número (as diárias ficam fora da própria líquida).
- **Descartado:** (a), porque não resolve (o mês anterior também recebe suplementares) e mostraria um mês velho; (b), porque desliga a proteção em vez de corrigir a regra; (c), porque num ensaio passavam 70 de 81, e a guarda barraria.
- **Texto do site:** passa a dizer que os valores são os da folha normal e que 13º e diárias pagos em folha separada não entram. Corrige também a frase da [D046](#d046-site-em-nextjs-16-com-exportação-estática-fontes-hospedadas-e-testes-com-vitest) que dizia que auxílios entram no valor depois dos descontos: eles não fazem parte da líquida.
- **Ensaio (28/12/2026):** só a etapa do salário, com a lista oficial e a folha do dia, sem gravar no banco. Passam 78 de 81; a regra anterior dava 0. Dois que apareciam somem (limite da guarda: 4). A gravação no banco e a montagem do site não foram ensaiadas.
- **Limites:** (1) um tipo novo de pagamento em suplementar, para muitos senadores, volta a barrar a carga. (2) O salário continua com fonte única.
- **Testes:** casos novos em `test_salario.py` (13º, diárias e os dois juntos passam; cada outro campo junto do 13º esconde; conta que não fecha conta no freio). Antes da mudança, os casos de aceitação falhavam.
- **Status:** aceita.

## D066: Despertador da rotina diária na Cloudflare

- **Contexto:** o agendamento do GitHub ([D059](#d059-atualização-diária-no-github-actions-com-registro-no-git)) nunca começou no horário. Nas execuções de 05/12 a 28/12/2026, o atraso foi de 1h40 a mais de 11h, e os documentos diziam "0h43". O próprio GitHub avisa que o agendamento pode atrasar e até ser descartado. Já um pedido de execução começa em segundos (4 medições: de 7 a 26 segundos).
- **Opções:** (a) mudar de novo o horário no GitHub; (b) um serviço de agendamento de terceiros; (c) rodar no computador do mantenedor; (d) um Cron Trigger da Cloudflare que pede a execução ao GitHub.
- **Decisão (28/12/2026, do mantenedor): (d).**
  1. Um Worker (`agendador/`), sem endereço público, roda à 0h43 de Brasília (`43 3 * * *` em UTC) e chama o `workflow_dispatch` da rotina na `main`, com "publicar".
  2. A rotina não muda. Os dois horários do GitHub ficam como reserva: não fazem nada se o dia já foi publicado.
  3. O segredo `GITHUB_TOKEN` é uma chave *fine-grained* só deste repositório, com `Actions: Read and write`, criada pelo mantenedor, que vence em 28/12/2027.
- **Por quê:** a Cloudflare já hospeda o site, o plano gratuito inclui 5 agendamentos por conta ([limites](https://developers.cloudflare.com/workers/platform/limits/), lidos em 28/12/2026) e não há serviço novo nem custo.
- **Descartado:** (a), porque já foi tentado; (b), porque entregaria a chave a mais uma empresa; (c), porque depende do computador ligado.
- **Teste (28/12/2026):** um horário extra de teste, marcado para as 16h05, fez o pedido chegar ao GitHub às 16h05min35s. O horário extra foi removido.
- **Limites e não verificado:** (1) não há promessa escrita, que eu tenha visto, do minuto exato do Cron Trigger; a pontualidade precisa ser observada por alguns dias. (2) A chave vence e precisa ser trocada à mão. (3) Uma recusa do GitHub só aparece nos registros do Worker; a reserva cobre o dia.
- **Status:** aceita.
- **Ajuste (29/12/2026, do mantenedor): de 0h43 para 3h43** (`43 6 * * *` em UTC), no despertador e no primeiro horário de reserva do GitHub. À 0h43 a rotina pegava os dados do dia anterior: em 29/12 ela baixou 18.514 despesas de 2026, e a API baixada à noite tinha 19.501. Isso explicou 6 diferenças de verba contra o portal (P05). **Observado:** o arquivo de despesas traz 02:03 como hora de atualização (28 e 29/12), foi gravado no site do Senado entre 02:31 e 02:34 (29/12), e a API informou 03:00 como última modificação (29/12). Começar depois das 3h evita conferir um arquivo novo contra uma API antiga, e o site fica pronto por volta das 4h10 (a rotina de 29/12 levou 27 minutos). **Descartado:** 3h15, por deixar só 15 minutos de folga. **Não verificado:** o Senado não publica um horário, e a observação é de um ou dois dias.

## D067: A virada do ano e a troca de legislatura

- **Contexto:** a auditoria de 31/12/2026 achou que, em 01/01/2027, a rotina deixaria de publicar: três conferências (`reverso.py`, `fora.py` e `paginas.mjs`) supunham uma página ou uma linha que não existe em janeiro, e uma delas parava a rotina. Achou também dois efeitos no que o cidadão vê: a página que abre em janeiro (a do ano anterior, D048) perdia salário, equipe e contato, e, em fevereiro, os senadores recém-empossados, fora da folha, poderiam esconder o salário de todos.
- **Decisão (31/12/2026, do mantenedor):**
  1. **A página que abre mostra o que vale agora.** Quando a verba do ano atual ainda não tem dois meses, a página do ano anterior, que é a que abre, mostra também salário, equipe e contato atuais, com uma frase que diz de que ano é a verba e a data desses dados. A moradia continua por ano. A comparação de dois senadores não mudou.
  2. **"Nome não está na folha" não conta no freio do salário.** Quem não está na folha continua sem salário. Se a ligação pelo nome quebrar para todos, a guarda da carga (D058) não deixa gravar.
- **Junto:** as mutações das conferências procuram um alvo nos dados do dia, sem página nem senador fixos; o manifesto aceita um bloco escondido de todos; um resumo de gabinete vazio é falha só daquele senador; o registro do dia tenta de novo quando o `git push` é recusado.
- **Altera:** a D048 (item 4) e a D058 (item 1).
- **Pendente para janeiro, antes de 01/02/2027:** o que mais muda quando até 54 senadores tomam posse de uma vez. O freio da equipe, do contato, do perfil e da moradia pode disparar com os gabinetes novos, e a guarda, que compara só os que continuam (cerca de 27), passa a travar com 2 perdas.
- **Não verificado:** o que as APIs e o portal do Senado respondem de fato para 2027 e para senadores novos. A virada foi simulada com os dados de 03/12/2026 alterados.
- **Status:** aceita.

## D068: Link de subsídios na virada do ano

- **Contexto:** nas duas execuções de 01/01/2027, o salário falhou para todos e a guarda da carga (D058) barrou a publicação (77 de 80 perderiam o dado). A página do senador no ano corrente (`?ano=2027`) abria sem o link "Subsídios do Senador"; a de 2026 tinha o link (conferido em 5 senadores).
- **Decisão:** quando a página do ano corrente abre **sem o link**, ler o link na página do ano anterior. Página com erro continua sendo erro, sem trocar de ano. Sem link nos dois anos, a falha é do próprio senador e continua contando no freio. A saída do comando diz quantos vieram do ano anterior.
- **Por quê:** o link só leva à página de identificação, que mostra a situação atual; vínculo, situação e UF continuam sendo conferidos. Tirar o `?ano` da consulta não resolve, porque a rotina não segue o redirecionamento (D040).
- **Descartado:** `--aceitar-queda`, que publicaria o site sem os salários; afrouxar o freio ou a guarda.
- **Limite:** não resolve a posse de fevereiro. Quem acaba de entrar pode não ter o link em nenhum dos dois anos (visto em 01/01/2027 com o código 6021, que estava só na lista legislativa e por isso fora do escopo).
- **Conferido em 01/01/2027:** testes automatizados e ensaio completo numa branch do Neon: coleta a fotos, carga gravada na branch, exportação, site e as dez conferências da rotina com 0 erros (80 senadores; salário para 77). A guarda passou contra os dados publicados em 31/12. O ensaio usou o dono do banco, e não os papéis `sd_carga` e `sd_leitura`.
- **Publicado em 01/01/2027, às 19h17:** a rotina gravou com os papéis de sempre e publicou os dados do dia; a leitura do portal (P05) terminou com 0 erros.
- **Status:** aceita.

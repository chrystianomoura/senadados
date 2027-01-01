# Senadados

> Os valores que o Senado publica sobre os senadores em exercício, explicados para qualquer pessoa.

**Acesse: [senadados.pages.dev](https://senadados.pages.dev)**

![senadados: o que o Senado publica sobre cada senador, de forma simples](web/public/compartilhamento.png)

O Senado Federal publica quanto cada senador ganha, quanto usa da verba do mandato, quem recebe esse dinheiro, quantas pessoas trabalham no gabinete e se ele usa moradia do Senado. Mas publica em planilhas enormes, sistemas diferentes e colunas técnicas. O **Senadados** baixa esses dados oficiais todo dia, confere se o próprio Senado concorda com ele mesmo e mostra o resultado em páginas que qualquer pessoa entende, no celular ou no computador.

Ele faz duas coisas: **mostra os valores** e **ajuda a interpretá-los**. Não julga se algo está dentro ou fora da lei, e **só mostra o que se comprova** nos dados do próprio Senado.

## O que o Senadados é hoje

A **versão 1 foi entregue** em 04/12/2026, e a **1.1** saiu em 31/12/2026:

- **Um site no ar**, com uma página para cada um dos 81 senadores em exercício, no ano atual e no anterior, a comparação de dois senadores lado a lado, a página "Verificações" (o que foi conferido e o que ficou de fora) e a página "Sobre os dados" (de onde vem cada número e o que as palavras significam).
- **Atualização automática, todo dia às 3h43 de Brasília** (um despertador na Cloudflare pede a execução, e o agendamento do GitHub fica de reserva; [D066](docs/decisoes.md#d066-despertador-da-rotina-diária-na-cloudflare)): do download dos dados do Senado à publicação, sem ninguém apertar um botão. Se qualquer etapa falhar, nada é publicado e o site continua com os dados do dia anterior. Cada execução fica registrada em [data/atualizacoes.md](data/atualizacoes.md).
- **Uma prova pública de cada dia publicado**: o resultado de cada conferência fica em [data/relatorio-da-prova.md](data/relatorio-da-prova.md).
- **Um documento público das divergências** que o próprio Senado publica, com imagens para qualquer pessoa conferir: [docs/divergencias-nos-dados-do-senado.md](docs/divergencias-nos-dados-do-senado.md).
- **Custo zero**: tudo roda em planos gratuitos.

A única parte do plano que não foi feita é a **API** (os mesmos dados para outros programas), que fica para uma versão futura, sem data prevista.

## O que o site responde

| Pergunta | O que ele mostra |
|---|---|
| **Quem é?** | Foto, partido, estado e mandato |
| **Quanto ganha?** | O salário do último mês da folha, depois dos descontos, e o salário-base |
| **Quanto usou da verba (a cota)?** | O total e mês a mês, no ano atual e no anterior, com o mês de maior uso em destaque |
| **Em que usou a verba?** | O total por tipo de despesa |
| **Quem vendeu ou prestou serviço?** | As empresas que mais receberam; pagamentos a pessoas aparecem somados, sem nomes |
| **Quantas pessoas trabalham no gabinete?** | Só o número, sem nomes e sem estimativa de custo |
| **Como falar com o gabinete?** | Endereço, telefone e e-mail oficiais |
| **Usa moradia do Senado?** | Imóvel funcional e auxílio-moradia, mês a mês |
| **Como dois senadores se comparam?** | Os mesmos dados lado a lado, sem dizer quem é melhor ou pior |

*A verba* é a **Cota para o Exercício da Atividade Parlamentar dos Senadores** (CEAPS): o dinheiro que o Senado devolve ao senador por gastos do mandato. Não é salário. **Não há ranking** entre os senadores ([D051](docs/decisoes.md#d051-sem-ranking-entre-os-senadores)).

## Por que dá para confiar nos dados

O Senadados não pede que você confie: ele mostra o que conferiu e deixa de fora o que não conseguiu conferir. Os números abaixo são do teste completo de 04/12/2026, com os dados de 03/12; os de cada dia publicado ficam em [data/relatorio-da-prova.md](data/relatorio-da-prova.md). Cada frase tem um teste por trás, descrito em [docs/prova.md](docs/prova.md).

1. **Nada entra sem origem.** Cada um dos 70 campos dos arquivos do site tem o campo oficial do Senado de onde nasce, e um teste falha se aparecer um campo sem essa linha.
2. **O Senado precisa concordar com ele mesmo.** Quando o Senado publica o mesmo número em dois lugares, comparamos. Se batem, o número aparece. Se diferem e a diferença tem explicação, aparece com ela. Se diferem e ninguém explica, **não aparece**. Em 03/12/2026, isso deixou 8 casos de fora, todos contados e explicados na página "Verificações", e um teste confere que a contagem da página é a de quem de fato ficou sem o dado.
3. **Nada se perde no caminho.** Um programa escrito à parte, que não usa o código que gera o site, refaz a partir dos arquivos brutos do Senado cada valor da verba, dos fornecedores, do cadastro, do contato e das fotos (9.963 campos) e confere o que cada página mostra, sem tolerância nenhuma: 157 páginas em sete tamanhos de tela, do celular pequeno ao computador, e 10.341 verificações com cliques de verdade. Nenhuma diferença.
4. **Nada aparece sem estar nos dados.** O teste lê o texto de cada página de senador e exige que cada valor, data, e-mail e telefone tenha origem no arquivo daquele senador.
5. **Conferimos com o portal do Senado.** Outro programa lê a página de transparência de cada um dos 81 senadores, a que o cidadão vê, e compara com o site. Na primeira leitura (04/12/2026), as 3 diferenças achadas foram de equipe, porque o gabinete mudou entre o download e a leitura. O salário fica de fora dessa leitura, porque o portal o mostra só depois de um teste contra robôs, que o projeto não contorna.
6. **O teste sabe falhar.** Estragamos os dados de propósito, de 1.018 jeitos (um centavo, um mês trocado, um e-mail errado, uma pessoa a mais no gabinete...), e o teste acusou todos.
7. **Dá para refazer.** Com os mesmos dados brutos, a limpeza e a geração dos arquivos do site dão o mesmo resultado, byte a byte.
8. **Ninguém é exposto.** Nenhum CPF e nenhum nome de assessor chega ao site, nem ao histórico do projeto.
9. **O que esta conferência não é.** É prova de que o site mostra o que o Senado publica, e não de que o Senado esteja certo. **Verificamos se as bases do Senado concordam entre si. Não auditamos os dados.**

### Como um número entra no site

| Resultado da conferência | O que acontece |
|---|---|
| **Idêntico** | O número aparece |
| **Diferente, mas explicado** | Aparece, com a explicação |
| **Diferente e sem explicação** | Não aparece |
| **Só existe em um lugar** e passou nas checagens | Aparece, e a página diz de onde vem |

- Uma informação que **compara** o grupo todo de senadores só aparece se todos a tiverem e os dados baterem para todos.
- Uma informação **de cada senador** (contato, equipe) aparece para quem foi provado. Se falhar em mais de 5% deles, some para todos, porque o problema provavelmente é nosso ou do serviço do Senado.
- O que não se comprova **não é mostrado**, sem selos na tela, e nunca é trocado por uma estimativa.

## O que o Senadados **não** é

- **Não é um acusador nem um intérprete da lei.** Um valor alto pode ser legítimo. Nada aqui afirma que alguém fez algo errado, e o site não mostra limites legais nem "quanto pode".
- **Não é uma fonte oficial.** É uma leitura independente de dados oficiais, com a fonte e a data de cada informação.
- **Não é uma auditoria.**
- **Não mostra tudo o que o Senado paga.** Mostra o que o Senado publica em dados abertos, e diz o que cada número cobre.
- **Não faz estimativas.**
- **Não expõe pessoas comuns.** Nomes de assessores e CPF não aparecem.

## Quem aparece no site

Só os **senadores em exercício**, pela lista oficial do Senado. Quem deixa o mandato sai do site no dia seguinte, e quem assume entra, sem mexer no código. Nenhum total ou comparação é apresentado como "do Senado".

## Como funciona

```
  Todo dia, às 3h43 de Brasília (Cloudflare chama o GitHub Actions)
          │
          ▼
  1. COLETAR    baixa os dados oficiais do Senado
          ▼
  2. LIMPAR     arruma formatos e valida cada coluna
          ▼
  3. VERIFICAR  compara as publicações do Senado entre si
          ▼
  4. GUARDAR    leva só o que foi provado para o banco (Neon)
          ▼
  5. EXPORTAR   gera os arquivos que o site lê
          ▼
  6. GERAR      monta as páginas prontas
          ▼
  7. CONFERIR   refaz e confere tudo, de forma independente
          ▼
  8. PUBLICAR   envia o site (Cloudflare Pages) e registra o dia

  Qualquer falha para a rotina: o site continua com os dados de ontem.
```

## De onde vêm os dados

Todos vêm do **próprio Senado Federal**, são públicos e **não exigem login nem chave de acesso**.

| Fonte | O que o projeto usa |
|---|---|
| API de dados abertos administrativos | Despesas da cota, lista de senadores, resumo por senador, equipe, moradia e folha de pagamento |
| Arquivos de despesas da cota | Conferência e imagens de prova (o Senado publica de 2008 em diante; o site usa o ano atual e o anterior) |
| API de dados abertos legislativos | Foto e mandato |
| Página de transparência de cada senador | Conferência, contato do gabinete e moradia mês a mês |

**Limitações**

- O ano atual está incompleto, e o Senado pode corrigir dados antigos: os valores de hoje podem mudar amanhã. O site mostra a data de cada um.
- Os arquivos têm sujeira (formatos de número misturados, datas impossíveis, valores negativos). Tratar isso é parte do projeto.
- O resumo do Senado deixa de fora despesas sem categoria. O site as mostra como "Sem categoria".
- Os termos de uso pedem, no máximo, **citar a fonte**; a licença não tem nome.

O que foi medido em cada fonte está em [docs/fontes-de-dados.md](docs/fontes-de-dados.md).

## Por onde começar

| Você quer | Leia |
|---|---|
| Saber o que o site mostra, tela por tela | [docs/escopo.md](docs/escopo.md) |
| Saber o que foi feito e como o projeto segue sozinho | [docs/andamento.md](docs/andamento.md) |
| Ver como se prova cada número | [docs/prova.md](docs/prova.md) e o [relatório do último dia publicado](data/relatorio-da-prova.md) |
| Conferir os números entre as bases do Senado | [docs/verificacoes.md](docs/verificacoes.md) |
| Ver onde os dados do Senado não batem, com prints | [docs/divergencias-nos-dados-do-senado.md](docs/divergencias-nos-dados-do-senado.md) |
| Entender por que cada coisa foi decidida | [docs/decisoes.md](docs/decisoes.md) (68 decisões, cada uma com o porquê) |
| Rodar o projeto | [Como rodar](#como-rodar) |

A lista de todos os documentos está em [docs/README.md](docs/README.md).

## Como rodar

Precisa do [uv](https://docs.astral.sh/uv/) (Python 3.12 ou mais novo) e, para o site, do Node 22.12 ou mais novo.

**1. Dados: coleta e verificações.** Não pede conta nem chave. De dentro de `pipeline/`:

```bash
uv sync
```

```bash
uv run python -m senadados_pipeline.coleta --sobrescrever
```

Depois vêm a limpeza e as verificações, nesta ordem e no mesmo dia: [pipeline/README.md](pipeline/README.md#rodar-tudo-na-ordem).

**2. Testes do código:**

```bash
uv run pytest
```

**3. Site.** O site lê arquivos gerados a partir do banco na nuvem. Para rodá-lo é preciso ter o seu próprio banco no Neon e um arquivo `.env` com as conexões ([como configurar](pipeline/README.md#o-que-as-migrações-e-a-carga-fazem)). Com os arquivos gerados, siga [web/README.md](web/README.md).

**4. Teste completo**, o mesmo que roda antes de qualquer mudança no site, a partir da raiz:

```bash
sh ferramentas/conferencia/testar.sh
```

O roteiro, com a parte manual, está em [docs/testes.md](docs/testes.md). Sem rodar nada, dá para ver o protótipo da página abrindo `design/perfil-do-senador.html` no navegador.

## Por que cada tecnologia

A regra: **nada entra "porque é moderno"**, e o custo precisa ser **zero**, porque o projeto não tem orçamento.

| Tecnologia | Para quê | Por quê |
|---|---|---|
| **Python** | Coletar, limpar, verificar e conferir | Uma linguagem só para os dados. Os arquivos são pequenos, e a lentidão do Python não pesa |
| **httpx** | Baixar os dados | Cliente simples para falar com os serviços do Senado |
| **Pandas** | Limpar os dados | Arruma milhares de linhas com poucas instruções |
| **Pandera** | Validar os dados | Se o Senado mudar uma coluna, o projeto avisa em vez de gravar dado errado |
| **SQLite** | Dados limpos, no computador | As despesas linha a linha não precisam ir para a nuvem ([D034](docs/decisoes.md#d034-limpeza-com-validação-em-sqlite-local-sem-nome-nem-documento-de-pessoa-física)) |
| **PostgreSQL no Neon** | Banco com os dados provados e agregados | Plano gratuito que para de gravar no limite, em vez de cobrar ([D042](docs/decisoes.md#d042-banco-no-neon-só-dados-agregados-dois-esquemas-e-carga-repetível)) |
| **psycopg** | Ligar o Python ao banco | Basta para migrações e carga ([D043](docs/decisoes.md#d043-migrações-em-sql-puro-driver-psycopg-e-carga-que-ensaia-antes-de-gravar)) |
| **Pillow** | Cópias menores das fotos | As fotos oficiais são pesadas para o celular ([D047](docs/decisoes.md#d047-cópias-reduzidas-das-fotos-oficiais-com-pillow)) |
| **Next.js com TypeScript** | O site | Um endereço por senador, páginas prontas, rápido no celular ([D046](docs/decisoes.md#d046-site-em-nextjs-16-com-exportação-estática-fontes-hospedadas-e-testes-com-vitest)) |
| **Cloudflare Pages** | Hospedar o site | Páginas prontas, plano gratuito sem a restrição de uso não comercial da Vercel ([D003](docs/decisoes.md#d003-site-em-nextjs-estático-no-cloudflare-pages)) |
| **GitHub Actions** | A atualização diária ([D059](docs/decisoes.md#d059-atualização-diária-no-github-actions-com-registro-no-git)) | Gratuito para repositórios públicos |
| **Cloudflare Workers** | O despertador das 3h43 ([D066](docs/decisoes.md#d066-despertador-da-rotina-diária-na-cloudflare)) | O agendamento do GitHub atrasa horas; o plano gratuito basta |
| **Chrome sem janela** | Conferir a tela e gerar as imagens | Já instalado; nenhuma dependência nova para testar as páginas como o cidadão as vê |
| **pytest, ruff, uv e Vitest** | Testes e qualidade | Uma correção não quebra outra coisa sem aviso |

**Descartado:** Excel e Power BI (não mostram código nem decisões), R (fraco para criar uma API), JavaScript para tratar os dados (ecossistema menor), ORM e Alembic (complexidade sem ganho para poucas migrações) e Streamlit (limita o endereço por senador, o uso no celular e o visual).

**De fora, de propósito:** Spark, Airflow, Kafka, Kubernetes, Redis, contas de usuário e vários bancos de dados. Para o tamanho destes dados, cada um traria complexidade sem benefício.

**Adiado:** um modelo que apontaria valores fora do padrão de cada senador (scikit-learn). Hoje o site só destaca o mês de maior uso, um fato que qualquer pessoa confere no gráfico ([D030](docs/decisoes.md#d030-destaque-do-maior-mês-no-lugar-do-alerta-fora-do-padrão)).

> **Sobre custos:** os limites do Neon, do Cloudflare Pages e do GitHub Actions foram lidos nas páginas oficiais entre 19/11 e 03/12/2026, e a rotina usa uma fração de cada um. Planos gratuitos mudam sem aviso.

## Como este projeto é documentado

O diferencial do Senadados é a **coerência documental do início ao fim**:

- **Toda decisão tem um porquê escrito**, em [docs/decisoes.md](docs/decisoes.md).
- **A documentação muda junto com o código**, no mesmo commit.
- **O que não foi verificado é dito como "não verificado".**
- **Cada dado mostrado indica a fonte e a data.**
- **Nenhum julgamento jurídico.**
- **O histórico é padronizado:** os commits seguem o formato do [AGENTS.md](AGENTS.md), para serem lidos como um diário.

## Roteiro

| Etapa | Situação |
|---|---|
| **Fundação** | Concluída: medir os dados, definir escopo e protótipo |
| **Pipeline e prova real** | Concluída: coleta, limpeza e verificações automáticas |
| **Banco na nuvem** | Concluída: dados provados no Neon, com permissões mínimas |
| **Versão 1** | **Entregue em 04/12/2026:** site no ar, atualização diária, prova dos dados e relatório público |
| **Versão 1.1** | **31/12/2026:** salário não some mais por 13º ou diárias pagos à parte, a atualização passa a começar no horário e o projeto fica preparado para a virada do ano |
| **API** | Não feita; fica para uma versão futura, sem data prevista |
| **Ideias para depois** | Atuação parlamentar (votações, projetos e comissões) e outras fontes públicas, como o TSE. É uma intenção, não uma promessa |

## Licença e citação dos dados

**Dados:** pertencem ao Senado Federal, que permite o uso livre exigindo, no máximo, a citação da fonte. O Senadados cita a fonte e a data em cada informação.

**Código:** [licença MIT](LICENSE). Pode ser usado, copiado e modificado, inclusive para outros fins, desde que se mantenha o aviso de autoria e de licença.

**Textos e documentação** (os arquivos `.md`, os textos do site e as imagens de prova feitas pelo projeto): [Creative Commons Atribuição 4.0 Internacional (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/deed.pt-br). Podem ser reusados e adaptados, citando o Senadados como fonte.

As duas licenças não valem para os dados do Senado nem para as telas do portal do Senado reproduzidas nas imagens de prova: esses continuam com o Senado, nas condições acima. A escolha está na [D060](docs/decisoes.md#d060-licença-mit-para-o-código-e-cc-by-40-para-os-textos).

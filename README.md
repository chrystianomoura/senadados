# Senadados

> Os valores que o Senado publica sobre os senadores em exercício, explicados para qualquer pessoa.

O Senado Federal publica quanto cada senador usa da verba do mandato e quem recebe esse dinheiro, mas em planilhas enormes, com nomes de colunas técnicos. O **Senadados** pega esses dados oficiais, confere, organiza e mostra em páginas que dá para entender sem saber o que é uma planilha.

Ele faz duas coisas: **mostra os valores** e **ajuda a interpretá-los**. Não julga se algo está dentro ou fora da lei, e **só mostra o que se comprova** nos dados do próprio Senado.

## Em que pé está (03/12/2026)

| Pronto | Ainda falta |
|---|---|
| Coleta, limpeza e verificação dos dados, com o freio por causa e a guarda antes de gravar | |
| Conferência independente do que o site mostra contra o que o Senado publicou (verba, fornecedores, cadastro, fotos e tela), com teste que sabe falhar | Os testes à mão: celular de verdade, Safari e Firefox ([docs/testes.md](docs/testes.md)) |
| Banco de dados na nuvem (Neon) e atualização diária automática, às 7h17 ([D059](docs/decisoes.md#d059-atualização-diária-no-github-actions-com-registro-no-git)) | |
| Site: início, perfil de cada senador, comparação de dois senadores, "Verificações" e "Sobre os dados" | API |

O site está **publicado em [senadados.pages.dev](https://senadados.pages.dev)** desde 03/12/2026 e é atualizado sozinho todo dia, às 7h17 de Brasília ([D059](docs/decisoes.md#d059-atualização-diária-no-github-actions-com-registro-no-git)). Cada atualização fica registrada em [data/atualizacoes.md](data/atualizacoes.md). Os detalhes e os números do dia estão em [docs/andamento.md](docs/andamento.md).

## Por onde começar

| Você quer | Leia |
|---|---|
| Saber o que o site mostra, tela por tela | [docs/escopo.md](docs/escopo.md) |
| Saber o que já foi feito e o que vem depois | [docs/andamento.md](docs/andamento.md) |
| Conferir os números | [docs/verificacoes.md](docs/verificacoes.md) |
| Ver como se prova que o site mostra o que o Senado publica | [docs/prova.md](docs/prova.md) e o [relatório do último dia publicado](data/relatorio-da-prova.md) |
| Ver onde os dados do Senado não batem, com prints | [docs/divergencias-nos-dados-do-senado.md](docs/divergencias-nos-dados-do-senado.md) |
| Entender por que cada coisa foi decidida | [docs/decisoes.md](docs/decisoes.md) |
| Rodar o projeto | [Como rodar](#como-rodar) |

A lista de todos os documentos está em [docs/README.md](docs/README.md).

## O que o site responde

| Pergunta | O que ele mostra |
|---|---|
| **Quem é?** | Foto, partido, estado e mandato |
| **Quanto ganha?** | O salário do último mês da folha, quando a ligação com o senador é comprovada |
| **Quanto usou da verba (a cota)?** | O total, mês a mês, no ano atual e no anterior |
| **Em que usou a verba?** | O total por tipo de despesa |
| **Quem vendeu ou prestou serviço?** | As empresas que mais receberam; pagamentos a pessoas aparecem somados, sem nomes |
| **Quantas pessoas trabalham no gabinete?** | Só o número, sem nomes e sem estimativa de custo |
| **Como falar com o gabinete?** | Endereço, telefone e e-mail oficiais |
| **Usa moradia do Senado?** | Imóvel funcional e auxílio-moradia, mês a mês |
| **Como dois senadores se comparam?** | Os mesmos dados lado a lado, sem dizer quem é melhor ou pior |

*A verba* é a **Cota para o Exercício da Atividade Parlamentar dos Senadores** (CEAPS): o dinheiro que o Senado devolve ao senador por gastos do mandato. Não é salário. A atuação parlamentar (votações, projetos e comissões) fica para depois. **Não há ranking** entre os senadores.

## O que o Senadados **não** é

- **Não é um acusador nem um intérprete da lei.** Um valor alto pode ser legítimo. Nada aqui afirma que alguém fez algo errado.
- **Não é uma fonte oficial.** É uma leitura independente de dados oficiais, com a fonte e a data de cada informação.
- **Não é uma auditoria.** Verificamos se as bases do Senado **concordam entre si**, e não se os dados do Senado estão certos.
- **Não mostra tudo o que o Senado paga.** Mostra o que o Senado publica em dados abertos, e diz o que cada número cobre.
- **Não faz estimativas.**
- **Não expõe pessoas comuns.** Nomes de assessores e CPF não aparecem.

## Quem aparece no site

Só os **senadores em exercício**, conforme a lista oficial do Senado. Quem deixa o mandato sai do site, e quem assume entra. Nenhum total ou comparação é apresentado como "do Senado".

## Só o comprovado (a prova real)

Todo número tem origem oficial, uma consulta que o reproduz e uma data. Quando o Senado publica o mesmo número em dois lugares, os dois precisam bater:

| Resultado da conferência | O que acontece |
|---|---|
| **Idêntico** | O número aparece |
| **Diferente, mas explicado** | Aparece, com a explicação |
| **Diferente e sem explicação** | Não aparece |
| **Só existe em um lugar** e passou nas checagens | Aparece, e a página diz de onde vem |

- Uma informação que **compara** o grupo todo de senadores só aparece se todos a tiverem e os dados baterem para todos.
- Uma informação **de cada senador** (contato, equipe) aparece para quem foi provado. Se falhar em mais de 5% deles, some para todos, porque o problema provavelmente é nosso ou do serviço do Senado.
- O que não se comprova **não é mostrado**, sem selos na tela. A página "Verificações" diz quantos casos ficaram de fora.
- Depois de gerar o site, outra parte do projeto, escrita à parte do pipeline, confere a tela contra o que o Senado publicou, e cada conferência é estragada de propósito para mostrar que sabe falhar ([docs/prova.md](docs/prova.md)). O resultado de cada dia publicado fica em [data/relatorio-da-prova.md](data/relatorio-da-prova.md) ([D061](docs/decisoes.md#d061-relatório-da-prova-publicado-em-data-pela-rotina-diária)).

Exemplo, em 03/12/2026: na verba de 2026, 73 senadores com valores batem no centavo, e os outros 7 diferem só por despesas sem categoria, que o resumo do Senado não conta.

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

**2. Testes:**

```bash
uv run pytest
```

O teste completo do projeto, feito antes de publicar, está em [docs/testes.md](docs/testes.md).

**3. Site.** O site lê arquivos gerados a partir do banco na nuvem. Para rodá-lo é preciso ter o seu próprio banco no Neon e um arquivo `.env` com as conexões ([como configurar](pipeline/README.md#o-que-as-migrações-e-a-carga-fazem)). Com os arquivos gerados, siga [web/README.md](web/README.md).

Sem rodar nada, dá para ver o protótipo da página abrindo `design/perfil-do-senador.html` no navegador.

## De onde vêm os dados

Todos vêm do **próprio Senado Federal**, são públicos e **não exigem login nem chave de acesso**.

| Fonte | O que o projeto usa |
|---|---|
| API de dados abertos administrativos | Despesas da cota, lista de senadores, resumo por senador, equipe, moradia e folha de pagamento |
| Arquivos de despesas da cota | Conferência e imagens de prova (o Senado publica de 2008 em diante; o site usa o ano atual e o anterior) |
| API de dados abertos legislativos | Foto e mandato |
| Página de transparência de cada senador | Conferência, contato do gabinete e moradia mês a mês |

**Limitações**

- O ano atual está incompleto, e o Senado pode corrigir dados antigos: rodar hoje e daqui a meses pode dar valores diferentes.
- Os arquivos têm sujeira (formatos de número misturados, datas impossíveis, valores negativos). Tratar isso é parte do projeto.
- O resumo do Senado deixa de fora despesas sem categoria. O site as mostra como "Sem categoria".
- Os termos de uso pedem, no máximo, **citar a fonte**; a licença não tem nome.

O que foi medido em cada fonte está em [docs/fontes-de-dados.md](docs/fontes-de-dados.md).

## Como funciona

```
  Senado publica os dados
          │
          ▼
  1. COLETAR    baixa os dados oficiais
          ▼
  2. LIMPAR     arruma formatos e valida
          ▼
  3. VERIFICAR  compara as bases do Senado entre si
          ▼
  4. GUARDAR    leva só o que foi provado para o banco
          ▼
  5. EXPORTAR   gera os arquivos que o site lê
          ▼
  6. MOSTRAR    o site apresenta tudo em páginas prontas

  (a construir: rodar tudo sozinho, todo dia, e uma API aberta)
```

## Por que cada tecnologia

A regra: **nada entra "porque é moderno"**, e o custo precisa ser **zero**, porque o projeto não tem orçamento.

| Tecnologia | Para quê | Por quê |
|---|---|---|
| **Python** | Coletar, limpar, verificar e, depois, a API | Uma linguagem só para tudo. Os arquivos são pequenos, e a lentidão do Python não pesa |
| **httpx** | Baixar os dados | Cliente simples para falar com os serviços do Senado |
| **Pandas** | Limpar os dados | Arruma milhares de linhas com poucas instruções |
| **Pandera** | Validar os dados | Se o Senado mudar uma coluna, o projeto avisa em vez de gravar dado errado |
| **SQLite** | Dados limpos, no computador | As despesas linha a linha não precisam ir para a nuvem ([D034](docs/decisoes.md#d034-limpeza-com-validação-em-sqlite-local-sem-nome-nem-documento-de-pessoa-física)) |
| **PostgreSQL no Neon** | Banco com os dados provados e agregados | Plano gratuito que para de gravar no limite, em vez de cobrar ([D042](docs/decisoes.md#d042-banco-no-neon-só-dados-agregados-dois-esquemas-e-carga-repetível)) |
| **psycopg** | Ligar o Python ao banco | Basta para migrações e carga ([D043](docs/decisoes.md#d043-migrações-em-sql-puro-driver-psycopg-e-carga-que-ensaia-antes-de-gravar)) |
| **Pillow** | Cópias menores das fotos | As fotos oficiais são pesadas para o celular ([D047](docs/decisoes.md#d047-cópias-reduzidas-das-fotos-oficiais-com-pillow)) |
| **Next.js com TypeScript** | O site | Um endereço por senador, rápido e bom no celular ([D046](docs/decisoes.md#d046-site-em-nextjs-16-com-exportação-estática-fontes-hospedadas-e-testes-com-vitest)) |
| **Cloudflare Pages** (publicado em 03/12/2026) | Hospedar o site | Páginas prontas, plano gratuito sem a restrição de uso não comercial da Vercel |
| **FastAPI** (a construir) | A API | Gera sozinha a documentação. O site não depende dela, porque o plano gratuito de hospedagem dorme quando fica parado |
| **GitHub Actions** | Atualização diária, às 7h17 ([D059](docs/decisoes.md#d059-atualização-diária-no-github-actions-com-registro-no-git)) | Gratuito para repositórios públicos (página oficial, 03/12/2026) |
| **pytest, ruff, uv e Vitest** | Testes e qualidade | Uma correção não quebra outra coisa sem aviso |

**Descartado:** Excel e Power BI (não mostram código nem decisões), R (fraco para criar a API), JavaScript para tratar os dados (ecossistema menor), ORM e Alembic (complexidade sem ganho para poucas migrações) e Streamlit (limita o endereço por senador, o uso no celular e o visual).

**De fora, de propósito:** Spark, Airflow, Kafka, Kubernetes, Redis, contas de usuário e vários bancos de dados. Para o tamanho destes dados, cada um traria complexidade sem benefício.

**Adiado:** um modelo que apontaria valores fora do padrão de cada senador (scikit-learn). Hoje o site só destaca o mês de maior uso, um fato que qualquer pessoa confere no gráfico ([D030](docs/decisoes.md#d030-destaque-do-maior-mês-no-lugar-do-alerta-fora-do-padrão)).

> **Sobre custos:** os limites do Neon foram reconfirmados na página oficial em 19/11/2026. Os dos outros planos gratuitos vêm em sua maior parte de fontes secundárias, mudam sem aviso e precisam ser reconfirmados antes de publicar.

## Como este projeto é documentado

O diferencial do Senadados é a **coerência documental do início ao fim**:

- **Toda decisão tem um porquê escrito.**
- **A documentação muda junto com o código.**
- **O que não foi verificado é dito como "não verificado".**
- **Cada dado mostrado indica a fonte e a data.**
- **Nenhum julgamento jurídico.**
- **O histórico é padronizado:** os commits seguem o formato do [AGENTS.md](AGENTS.md), para serem lidos como um diário.

## Roteiro

| Etapa | O que entra |
|---|---|
| **Fundação** (feito) | Medir os dados, definir escopo e protótipo |
| **Pipeline e prova real** (feito) | Coleta, limpeza e verificações automáticas |
| **Banco na nuvem** (feito) | Dados provados no Neon, com permissões mínimas |
| **Versão 1** (em andamento) | Feito: perfil, comparação, destaque do maior mês, "Verificações" e "Sobre os dados". Falta: teste completo, publicação, atualização diária e API |
| **Versão 2** | Atuação parlamentar e, se fizer sentido, o modelo de anomalias |
| **Versão 3** (talvez) | Outras fontes públicas, como o TSE |

É uma intenção, não uma promessa.

## Licença e citação dos dados

**Dados:** pertencem ao Senado Federal, que permite o uso livre exigindo, no máximo, a citação da fonte. O Senadados cita a fonte e a data em cada informação.

**Código:** [licença MIT](LICENSE). Pode ser usado, copiado e modificado, inclusive para outros fins, desde que se mantenha o aviso de autoria e de licença.

**Textos e documentação** (os arquivos `.md`, os textos do site e as imagens de prova feitas pelo projeto): [Creative Commons Atribuição 4.0 Internacional (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/deed.pt-br). Podem ser reusados e adaptados, citando o Senadados como fonte.

As duas licenças não valem para os dados do Senado nem para as telas do portal do Senado reproduzidas nas imagens de prova: esses continuam com o Senado, nas condições acima. A escolha está na [D060](docs/decisoes.md#d060-licença-mit-para-o-código-e-cc-by-40-para-os-textos).

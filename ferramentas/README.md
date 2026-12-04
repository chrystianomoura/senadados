# Ferramentas

Scripts de apoio que **não fazem parte do pipeline nem do site**: servem para refazer as imagens de prova, conferir que os dados batem de ponta a ponta e repetir pesquisas. Todos são de **leitura** (só consultam páginas públicas do Senado, o banco com o papel de leitura e os arquivos do projeto), com duas exceções: `montar_provas.py` escreve por cima das imagens de `docs/evidencias/`, e `gerar_icones.mjs` regrava os ícones em `web/public/`.

Rode a partir da **raiz do repositório**. Os arquivos temporários vão para `ferramentas/saida/` (o git ignora). Cada script traz no início o que faz e como usar.

## Provas (refazer as imagens da página "Verificações")

| Script | O que faz |
|---|---|
| `provas/fotografar.mjs` | Abre num Chrome sem janela as telas e as exportações do Senado, esconde a foto do senador e recorta o trecho de cada caso |
| `provas/montar_provas.py` | Junta os recortes, baixa de novo os arquivos de despesas e refaz as tabelas "montagem do Senadados" nas 11 imagens de `docs/evidencias/` |

```bash
node ferramentas/provas/fotografar.mjs
```

```bash
uv run --project pipeline python ferramentas/provas/montar_provas.py
```

Depois, **confira à mão** os números do texto dos casos em [docs/divergencias-nos-dados-do-senado.md](../docs/divergencias-nos-dados-do-senado.md) e em `web/src/lib/divergencias.ts`, e atualize a data da captura (`CAPTURADO_EM`). Precisa do Node 22 ou mais novo e do Chrome (no macOS o caminho já é o padrão; em outro sistema, defina `CHROME`).

## Conferência (rodar antes de publicar ou de mexer em dados)

O roteiro completo, com a parte manual, está em [docs/testes.md](../docs/testes.md). Para rodar toda a parte automática de uma vez:

```bash
sh ferramentas/conferencia/testar.sh
```

| Script | O que confere |
|---|---|
| `conferencia/testar.sh` | Chama os testes do código e os scripts abaixo, um a um, e resume o que passou |
| `conferencia/dados.py` | Banco da nuvem, banco local, JSON do site e despesas brutas do Senado: somas, verificações e cada bloco do perfil |
| `conferencia/brutos.py` | Recalcula, **sem usar o código do pipeline**, o que o site mostra de cada senador a partir do que o Senado publicou: a verba (total, meses, categorias), os fornecedores (10 maiores empresas, nomes e grupos sem nome), a identidade, o mandato, a foto (endereço, arquivos das cópias, tamanho, nenhuma repetida) e o contato do gabinete. Com `--mutacoes`, estraga os dados de propósito de 34 jeitos e exige que cada um seja acusado. Só precisa de `data/raw/`, `web/dados/` e `web/public/fotos/` (sem `.env`, sem rede). Com `--fotos-oficiais` (rode por `uv run --project pipeline python -I`, que traz o Pillow), **baixa as 81 fotos oficiais, uma por vez e só em memória** (cerca de 22 MB, com pausa de meio segundo), e confere que cada cópia do site é a foto do próprio senador e não a de outro; guarda só o hash e o tamanho de cada uma em `ferramentas/saida/fotos_oficiais.json`. No `testar.sh` isso só roda com `FOTOS=1`, por causa do download |
| `conferencia/portal.py` | **Leitura do portal** (P05 de [docs/prova.md](../docs/prova.md)): abre a página "Recursos Utilizados" de cada senador no portal de transparência, **1 por vez, com 10 segundos entre elas** (cerca de 14 minutos), lê o texto que ela mostra e compara com `web/dados/`: estado, partido, mandato, endereço, telefones, e-mail, verba por categoria, moradia do ano e equipe. Não usa o código do pipeline. Separa "o portal mudou de formato" de "o dado diverge"; se o portal pedir verificação de navegador, **para e avisa, sem contornar**. Guarda o HTML e o hash em `ferramentas/saida/portal/`. `--guardadas` relê as páginas guardadas sem pedir nada ao Senado. Roda na rotina diária depois da publicação, sem bloqueá-la; no `testar.sh`, só com `PORTAL=1` |
| `conferencia/relatorio.py` | **Relatório da prova** (passo 7 de [docs/prova.md](../docs/prova.md)): lê as saídas que o `testar.sh` deixa em `ferramentas/saida/teste/` e escreve `ferramentas/saida/relatorio-da-prova.md`, com a data, cada promessa (P01 a P10), a conferência que a sustenta, os erros e as mutações acusadas. Não roda nenhuma conferência. Conferência sem saída aparece como "não rodou" (a leitura do portal, que não bloqueia a publicação, como "não rodou nesta vez"). O `testar.sh` o chama no fim. Com `--rotina --saida`, a rotina diária grava o do dia em [`data/relatorio-da-prova.md`](../data/relatorio-da-prova.md) ([D061](../docs/decisoes.md#d061-relatório-da-prova-publicado-em-data-pela-rotina-diária)); nesse modo, o que a rotina não roda aparece como "não roda na rotina" e o script nunca termina com falha |
| `conferencia/permissoes.py` | O que cada papel do banco consegue e não consegue fazer (D042) |
| `conferencia/links.py` | Links relativos e âncoras de todos os `.md` |
| `conferencia/privacidade.py` | CPF, segredos, e-mails e caminhos no site gerado e no histórico do git; limites do Cloudflare Pages |
| `conferencia/site.py` | O HTML de `web/out/`: texto quebrado, palavras de culpa, CPF, links e imagens quebrados, e os botões de trocar de ano |
| `conferencia/manifesto.py` | **Manifesto de cobertura** (P01 de [docs/prova.md](../docs/prova.md)): lê a tabela do manifesto em `docs/prova.md` e todos os campos de `web/dados/`, e acusa campo sem linha (citar só o bloco não basta) e linha que aponta para campo que não existe. Três campos que não são dado exibido (`codigo`, `slug` e `foto_url` da lista) ficam de fora, com o motivo no script. Com `--mutacoes`, exige que 3 estragos sejam acusados |
| `conferencia/fora.py` | **O que ficou de fora** (P09 de [docs/prova.md](../docs/prova.md)): para cada verificação e ano de `verificacoes.json`, exige que quem tem o dado nos arquivos do site some idênticos + explicados, e quem não tem, pendentes + ocultos; só a cota pode deixar senadores fora da contagem (sem despesa no ano), e o e-mail vazio nas duas fontes conta como idêntico. Sem rede, sem `.env`, sem o código do pipeline. Com `--mutacoes`, 5 estragos que precisam ser acusados |
| `conferencia/repetir.py` | **Repetibilidade** (P07 de [docs/prova.md](../docs/prova.md)): grava o hash SHA-256 e o tamanho de cada arquivo de `data/raw/` em `ferramentas/saida/repetibilidade.json`; roda a limpeza duas vezes com os mesmos arquivos e a mesma data (em pasta temporária) e exige tabelas iguais entre si e iguais ao banco local; roda a exportação duas vezes contra o banco na nuvem (só leitura) e exige os mesmos arquivos, byte a byte. Não grava em `data/` nem em `web/`. Usa o código do pipeline (é ele que se quer repetir). Precisa do `.env` |
| `conferencia/reverso.py` | **O sentido inverso** (P04 de [docs/prova.md](../docs/prova.md)): parte do HTML de `web/out/`, separa do texto de cada página de senador e da tabela de "Verificações" todo valor em reais, percentual, data, e-mail, telefone, ano, final de CNPJ e contagem ("19 pessoas") e exige que cada um possa ser refeito a partir do arquivo de dados da página, com as regras de exibição escritas de novo. Número que não se encaixa em nenhuma classe também é erro, menos os três números fixos do texto do site, listados no script com o motivo. Confere ainda que cada senador da lista aparece na página inicial. Com `--mutacoes`, estraga o texto de 11 jeitos e exige que cada um seja acusado. **Limite:** confere que o valor existe no arquivo do senador, e não que esteja no lugar certo (isso é o `tela.mjs`); "Sobre os dados" e a comparação (montada no navegador) não entram |
| `conferencia/paginas.mjs` | Todas as páginas em sete larguras, num Chrome sem janela, e o perfil de cada senador contra os dados (com `tela.mjs`): todos os números, nomes, contato, gráfico, categorias, fornecedores e moradia, **sem tolerância**. Na primeira largura, estraga o dado de propósito em cada perfil e exige que a tela acuse (909 de 909 em 01/12/2026) |
| `conferencia/outras.mjs` | O que a página inicial (cada cartão e a contagem), "Verificações" (as duas tabelas, os motivos e a data) e "Sobre os dados" (data e anos) mostram, comparado com os arquivos de dados, com as regras de exibição escritas de novo; 13 mutações. Usado pelo `paginas.mjs`, na primeira largura |
| `conferencia/tela.mjs` | O que o perfil mostra (lido dentro da página) e a comparação com o arquivo de dados pela regra de exibição, e as mutações da tela; usado pelo `paginas.mjs` |
| `conferencia/fluxos.mjs` | O uso do site com cliques de verdade, em 320, 375 e 1.280 pontos: busca, filtros, troca de ano, comparação, seta de voltar, atalhos, teclado e erro 404 |
| `conferencia/comparacao.mjs` | O que cada metade de cada cartão da comparação deve mostrar, pelas regras escritas de novo (D030, D048, D050), sem tolerância, e as 13 mutações que o `fluxos.mjs` exige que sejam acusadas. Não confere as frases que comparam os dois nem a pílula da diferença |
| `conferencia/lighthouse.mjs` | Notas do Lighthouse nas cinco telas, no celular e no computador. Roda só no site publicado (D056); o `testar.sh` a pula sem `BASE` |
| `conferencia/chrome.mjs` | Peças comuns das varreduras (não se roda sozinho) |
| `conferencia/servir_com_csp.mjs` | Serve `web/out/` com a política de conteúdo de `web/public/_headers` e a página de erro, para testar no navegador |

Cada script termina com a contagem de `ERROS` e sai com falha quando ela não é zero. Os relatórios das varreduras ficam em `ferramentas/saida/teste/`.

## Marca (gerar os ícones do site)

| Script | O que faz |
|---|---|
| `marca/gerar_icones.mjs` | A partir de `design/assets/favicon.svg`, grava em `web/public/` os ícones da aba, do iPhone e do Android e o manifest (D029). Os arquivos entram no git; rode de novo só quando a marca mudar |
| `marca/gerar_compartilhamento.mjs` | Grava `web/public/compartilhamento.png`, a imagem de 1200 × 630 que aparece quando alguém compartilha um link do site ([D062](../docs/decisoes.md#d062-cartão-de-compartilhamento-com-uma-imagem-só-para-o-site)). Desenha no Chrome, com as fontes do site; rode de novo só quando a marca ou a frase da página inicial mudarem |

```bash
node ferramentas/marca/gerar_icones.mjs
node ferramentas/marca/gerar_compartilhamento.mjs
```

## Pesquisa

| Script | O que é |
|---|---|
| `pesquisa/anos_anteriores.py` | As sondagens de 23/11/2026 sobre trazer dados de 2025 (moradia, equipe e salário). Os resultados estão na [D049](../docs/decisoes.md#d049-moradia-do-ano-anterior-com-três-fontes) |

```bash
uv run --project pipeline python ferramentas/pesquisa/anos_anteriores.py moradia
```

## Observações

- O lint vale como o do pipeline (`ferramentas/ruff.toml`), menos as linhas longas de texto: `uv run --project pipeline ruff check ferramentas`.
- Os scripts daqui não têm testes próprios: cada um termina dizendo o que achou, e a leitura dessa saída faz parte da conferência.
- `dados.py` não fixa ano nem número de senadores: os anos são o da data de referência dos dados e o anterior (D048), e o número de senadores é o da lista oficial baixada no mesmo dia (D026). Até 04/12/2026 os anos 2025 e 2026 e os 81 senadores estavam fixos, e a rotina diária pararia em 01/01/2027.

# Teste antes de publicar

Roteiro do teste completo do Senadados, feito **antes de publicar** e repetido, em parte, no site já no ar. O porquê deste desenho está na [D056](decisoes.md#d056-teste-completo-antes-de-publicar). A prova de que os **dados** foram conferidos, com as promessas e o manifesto de cada dado exibido, está em [prova.md](prova.md) ([D057](decisoes.md#d057-prova-dos-dados-promessas-escritas-primeiro-e-um-teste-para-cada-uma)).

**Situação final (04/12/2026), no encerramento da versão 1:** a parte automática passou inteira com os dados de 03/12 (0 erros, 1.018 mutações acusadas; [andamento.md](andamento.md#teste-final-04122026)), e o Lighthouse foi refeito no site publicado (seção 9). Da parte manual, foi feito o M10 (seção 7); os outros itens (celular de verdade, Safari e Firefox) **não foram feitos** e ficam como roteiro para quem quiser conferir à mão.

**Atualização (03/12/2026):** o site foi publicado e testado no ar (seção 8); a parte automática passou inteira, e o M10 também (seção 7).

**Situação em 01/12/2026:** o roteiro e os scripts estão prontos. **O teste completo ainda não foi feito por inteiro**, mas rodaram em 01/12: o `paginas.mjs` nas sete larguras (1.106 aberturas; 1 erro, o nome sem espaços que alargava o perfil a 320 pontos, corrigido no pull request #19), a comparação a 320 pontos do `fluxos.mjs` (2.769 verificações, 0 erros), o `brutos.py` (10.122 campos, 0 erros) e os testes de Python (433) e do site (79). **Não rodaram** o `testar.sh` inteiro (a etapa `dados` e a `permissoes-do-banco` precisam do `.env`), o `lighthouse` e a parte manual.

## 1. Antes de começar

- Estar na `main`, sem mudanças pendentes (`git status`).
- Ter os dados do dia em `web/dados/`, as cópias das fotos em `web/public/fotos/`, o banco local em `data/` e o `.env` (veja o [pipeline](../pipeline/README.md)).
- Ter o Node 22 ou mais novo, o Chrome e o `uv`. O Lighthouse roda pelo `npx` e precisa já estar baixado, mas só depois de publicar (veja abaixo).

## 2. Parte automática

Um comando roda tudo, leva vários minutos e termina dizendo o que passou e o que falhou:

```bash
sh ferramentas/conferencia/testar.sh
```

| Etapa | O que verifica |
|---|---|
| `lint-pipeline`, `lint-ferramentas` | Estilo e erros comuns no código Python |
| `testes-pipeline`, `testes-site` | Os testes de Python e de TypeScript |
| `tipos-site`, `gerar-site` | Os tipos do TypeScript e a geração do site do zero |
| `dependencias-site` | Falhas conhecidas nas dependências do site (`npm audit`) |
| `links-dos-docs` | Links e âncoras de todos os documentos |
| `privacidade` | CPF, e-mail de fora do Senado, caminho deste computador, senha ou chave no site gerado e em todo o histórico do git; limites do Cloudflare Pages |
| `html` | Texto estragado, palavras de culpa, links e imagens quebrados, botões de ano |
| `repetibilidade` | O P07 da [prova](prova.md): o hash de cada arquivo baixado do Senado e a limpeza e a exportação rodadas duas vezes com os mesmos dados, com saída igual (a limpeza, também igual ao banco local); precisa do `.env` |
| `manifesto` | O P01 da [prova](prova.md): cada campo dos arquivos de `web/dados/` está escrito, ele mesmo, na tabela do manifesto, e cada linha da tabela aponta para um campo que existe; 3 mutações têm de ser acusadas |
| `fora` | O P09 da [prova](prova.md): quem tem e quem não tem cada dado nos arquivos do site bate com a contagem de "Verificações" (idênticos + explicados; pendentes + ocultos), com 5 mutações |
| `portal` | Opcional (`PORTAL=1`, cerca de 14 minutos de rede): o P05 da [prova](prova.md), a página de cada senador no portal do Senado comparada com o site |
| `reverso` | O sentido inverso (P04 da [prova](prova.md)): cada valor em reais, percentual, data, e-mail, telefone, ano e contagem das páginas de senador, da tabela de "Verificações" e cada nome da página inicial vêm dos dados, com o sinal; 12 mutações têm de ser acusadas |
| `formatacao` | A paridade entre o site e o `reverso`: 35 valores de borda (negativos, zero, meios-valores, limite de R$ 1.000) passam pelo texto que `web/src/lib/formato.ts` escreve; o `reverso` tem de aceitá-lo e acusar o mesmo texto com o sinal trocado |
| `brutos` | **Sem usar o código do pipeline**, recalcula o que o site mostra a partir do que o Senado publicou, para os 81 senadores: a verba (total, cada mês, cada categoria), os fornecedores (10 maiores empresas, nome, quantidade, total, grupos sem nome), a identidade, o mandato, a foto (endereço, cópias, tamanho) e o contato (endereço, telefones, e-mail). Depois estraga os dados de propósito, de 34 jeitos, e exige que cada um seja acusado ([prova.md](prova.md)). Com `FOTOS=1`, uma etapa a mais, `fotos-oficiais`, baixa as 81 fotos oficiais (cerca de 22 MB) e confere que cada cópia do site é a foto do próprio senador |
| `dados` | Despesas brutas do Senado, banco local, banco da nuvem e arquivos do site com os mesmos números |
| `permissoes-do-banco` | O que cada papel do banco consegue e não consegue fazer |
| `paginas` | **Todas as páginas em sete larguras** (de 320 a 1.920 pontos): erro no navegador, bloqueio da política de conteúdo, rolagem lateral, imagem quebrada, acessibilidade básica, e **cada valor do perfil contra o arquivo de dados, sem tolerância** (gráfico mês a mês, categorias, fornecedores, contato, moradia, mandato e datas, com `tela.mjs`), e estraga o dado de propósito em cada perfil para exigir que a tela acuse |
| `fluxos` | O uso com cliques de verdade, em dois celulares (320 e 375 pontos) e no computador: busca por todos os nomes e filtros, troca de ano em todos os perfis (e a volta à lista com um toque depois de trocar de ano), comparação de todos os senadores nos dois anos (cada metade de cada cartão conferida com os dados sem tolerância, com 13 mutações que precisam ser acusadas, e sem um número cair por cima do outro), seta de voltar, botões, atalhos, copiar o link, teclado e página inexistente |
| `lighthouse` | Notas de desempenho, acessibilidade, boas práticas e busca. **Só depois de publicar** ([D056](decisoes.md#d056-teste-completo-antes-de-publicar), 03/12/2026): o servidor local não comprime nem guarda em cache como o site no ar, então a etapa só roda com `BASE` (seção 4) e, sem ela, é pulada sem contar como falha |

Os relatórios ficam em `ferramentas/saida/teste/` (fora do git), e no fim o `relatorio.py` junta todos em `ferramentas/saida/relatorio-da-prova.md`; o da rotina diária vai para [data/relatorio-da-prova.md](../data/relatorio-da-prova.md) ([D061](decisoes.md#d061-relatório-da-prova-publicado-em-data-pela-rotina-diária)). Cada script também roda sozinho; o começo de cada arquivo diz como, e como testar só uma parte.

**Para passar:** todas as etapas com `ok`. Os **avisos** dos relatórios não reprovam, mas cada um é lido e vira correção ou fica aceito, com o motivo.

## 3. Parte manual

O que os scripts não enxergam. Antes, gere o site e sirva a cópia final:

```bash
node ferramentas/conferencia/servir_com_csp.mjs
```

O endereço é `http://localhost:4173`. Para abrir num **celular de verdade** na mesma rede Wi-Fi, o servidor precisa aceitar a rede local, e só enquanto durar o teste (qualquer aparelho da rede alcança o site):

```bash
HOST=0.0.0.0 node ferramentas/conferencia/servir_com_csp.mjs
```

No celular, abra `http://IP-DO-COMPUTADOR:4173` (o IP está nos Ajustes de rede). Nesse acesso, sem `https`, o botão "Copiar o link" avisa que não foi possível copiar: confira-o no site publicado.

| # | Conferir | Onde |
|---|---|---|
| M1 | Início, um perfil, comparação, "Verificações" e "Sobre os dados": layout, toque e rolagem | iPhone (Safari) |
| M2 | O mesmo | Android (Chrome), se houver um |
| M3 | O mesmo | Safari e Firefox no computador |
| M4 | Seta de voltar, troca de ano e gesto de voltar do aparelho, sem perder o lugar | Celular |
| M5 | Celular deitado | Celular |
| M6 | Texto ampliado a 200% e letra grande do sistema | Computador e celular |
| M7 | Leitor de tela: buscar um senador, abrir uma guia, comparar | VoiceOver |
| M8 | Aparelho em modo escuro: tudo continua legível | Celular |
| M9 | Rede lenta: nada fica ilegível enquanto carrega | Celular, com dados móveis, no site publicado |
| M10 | **Cinco senadores sorteados:** salário, verba dos dois anos, equipe, moradia e contato iguais aos do portal do Senado **no mesmo dia dos dados** | Portal do Senado |
| M11 | Leitura de todos os textos: português, clareza e neutralidade | Todas as telas |
| M12 | Os três casos de divergência e os prints correspondem ao que o texto diz | "Verificações" |
| M13 | Alguém que não conhece o projeto acha um senador e explica o que entendeu | Qualquer aparelho |

## 4. Depois de publicar

Os mesmos scripts testam o site no ar (os dados em `web/dados/` precisam ser os da publicação):

```bash
BASE=https://ENDERECO-PUBLICADO node ferramentas/conferencia/paginas.mjs
```

```bash
BASE=https://ENDERECO-PUBLICADO node ferramentas/conferencia/fluxos.mjs
```

```bash
BASE=https://ENDERECO-PUBLICADO node ferramentas/conferencia/lighthouse.mjs
```

E ainda: os cabeçalhos de segurança chegam (`curl -I`), um endereço inexistente responde 404 e o link compartilhado abre num aparelho de fora da sua rede.

## 5. O que o teste não cobre

- **Safari e Firefox só à mão.** Automatizá-los exigiria uma dependência nova (por exemplo, o Playwright), ainda não adotada.
- **Carga com muitos acessos:** o site é feito de arquivos prontos, servidos pelo Cloudflare.
- **Se o Senado está certo.** O teste confere que o site mostra o que o Senado publica, e não é auditoria.

## 6. Achados do ensaio (30/11/2026)

O ensaio dos scripts numa amostra, e a medição que o seguiu, mostraram estes pontos:

| Achado | Onde apareceu | Situação |
|---|---|---|
| O site não tinha o ícone da aba (erro 404 em `/favicon.ico`) | `paginas`, `fluxos`, `lighthouse` | Resolvido ([D029](decisoes.md#d029-identidade-visual)) |
| Na comparação, os títulos pulavam um nível | `lighthouse` | Resolvido ([D050](decisoes.md#d050-comparação-de-dois-senadores-lado-a-lado)) |
| "De onde vem este número" com menos de 24 pontos de altura para o toque | `paginas` | Resolvido ([D046](decisoes.md#d046-site-em-nextjs-16-com-exportação-estática-fontes-hospedadas-e-testes-com-vitest)) |
| Em telas estreitas, números sobrepostos e nomes cortados na comparação, e a abertura cortada | `paginas` (os números sobrepostos só apareceram olhando a tela) | Resolvido; o `fluxos` passou a acusar número sobreposto, em 320 pontos também |
| Nota de desempenho do perfil no celular: 82, medida no servidor local, sem compressão | `lighthouse` | **Resolvido** com a publicação: 100 no site publicado (03/12/2026) |
| Em "Verificações", no computador, a tabela pode se mover enquanto a página carrega (as imagens de prova não têm o tamanho declarado e as fontes chegam depois); a nota varia entre as rodadas | `lighthouse` | **Resolvido em 04/12/2026.** No site publicado, depois da primeira publicação pela rotina diária, as dez medições tiraram 100 em desempenho, acessibilidade, boas práticas e busca, com deslocamento 0 em todas. No site publicado (03/12/2026), "Verificações" no computador e "Sobre os dados" no celular tiraram 90 em desempenho, pelo mesmo motivo. Agora cada imagem de prova traz a largura e a altura, lidas do arquivo no build, e as fontes são carregadas pelo `next/font` ([D046](decisoes.md#d046-site-em-nextjs-16-com-exportação-estática-fontes-hospedadas-e-testes-com-vitest)). Medido no servidor local: o deslocamento caiu a 0 nas dez medições, e as duas páginas foram de 90 para 100. O perfil e a comparação no celular tiram 91 a 95 no servidor local antes e depois da mudança, porque ele não comprime os arquivos; no site publicado tiravam 100 |
| Em 320 pontos, o perfil da Leany Lemos ganha rolagem lateral (362 de 320 pontos) quando a guia "Quem vendeu ou prestou serviço?" abre: o nome da única empresa dela, `A.GOMESREZENDEDASILVALTDA`, tem 25 caracteres sem espaço e a quebra de palavra do CSS (`overflow-wrap: break-word`) não diminui a largura mínima da coluna | `paginas`, em varredura completa (01/12/2026); a amostra do ensaio não a pegou | **Resolvido** no pull request #19 (`overflow-wrap: anywhere`, em 01/12/2026). Depois da correção, 0 erros em 320, 375, 768, 1.280 e 1.920 pontos e na comparação a 320 pontos |
| O perfil não tem link para "Verificações" (aviso, nas três larguras). O perfil leva só a "Sobre os dados", como a [D052](decisoes.md#d052-página-sobre-os-dados-frases-do-senado-onde-existem) diz; o `fluxos` procura os dois | `fluxos` (03/12/2026, dados de 03/12) | **Resolvido** no mesmo dia: o perfil ganhou o link, a pedido do mantenedor ([D052](decisoes.md#d052-página-sobre-os-dados-frases-do-senado-onde-existem)) |

## 7. M10 em 03/12/2026 (dados de 03/12)

Dez senadores sorteados (semente `20261203`): Chico Rodrigues, Davi Alcolumbre, Flávio Bolsonaro, Hamilton Mourão, Izalci Lucas, Jussara Lima, Marcelo Castro, Omar Aziz, Professora Dorinha Seabra e Roberta Acioly. As páginas do portal de 2025 e 2026, a exportação de cada uma e as páginas mensais de benefícios foram baixadas no mesmo dia, uma por vez, e comparadas com os arquivos do site por um script à parte, que não usa o código do pipeline.

- **Verba dos dois anos:** cada categoria igual no centavo. O total do site menos as linhas "Sem categoria" é igual ao total do portal; onde há linhas sem categoria (Hamilton Mourão em 2025 e 2026, Jussara Lima em 2025), a diferença é exatamente a soma delas. Roberta Acioly não tem verba em 2025 no portal (total zero), e o site não mostra esse ano para ela.
- **Equipe:** igual à exportação nos 10 (o site usa o total da exportação, sem estagiários nem terceirizados).
- **Moradia:** igual, mês a mês, à página mensal de benefícios. Flávio Bolsonaro, Izalci Lucas e Roberta Acioly (2025) não têm página mensal; o portal diz que não usaram nenhum dos dois benefícios no ano, e o site não mostra nenhum mês.
- **Contato:** endereço e e-mail iguais. Os telefones são os mesmos; o portal abrevia o segundo número ("(61) 3303-6717 / 6720") e o site o escreve por inteiro, como a verificação do contato já explica.
- **Salário: igual nos 9 que o têm**, conferido pelo mantenedor no portal (folha de 11/2026), porque o valor só aparece depois de um reCAPTCHA, que o agente não resolve. O subsídio é R$ 46.366,19 para todos, e o valor depois dos descontos obrigatórios bate no centavo em cada um (de R$ 29.048,49 a R$ 33.912,13). Jussara Lima não tem salário no site, e a página dela no portal diz "DESLIGADO", como a [D058](decisoes.md#d058-freio-do-salário-por-causa-da-falha-e-guarda-antes-de-gravar) registra.

**Resultado: o M10 passou**, nos 10 sorteados, em todos os dados conferidos.

## 8. Site publicado (03/12/2026)

Contra `https://senadados.pages.dev`, com os dados de 03/12/2026:

- **Endereços e cabeçalhos:** as páginas respondem, um endereço inexistente devolve 404, e a política de conteúdo, o `nosniff` e a `referrer-policy` chegam.
- **`paginas.mjs`:** 1.106 aberturas nas sete larguras e 154 perfis comparados com os dados, 0 erros e 0 avisos; 28 de 28 mutações da tela e 911 de 911 dados estragados acusados.
- **`fluxos.mjs`:** 10.341 verificações, 0 erros e 0 avisos. Uma primeira rodada, com o mantenedor longe do computador, deu 14 erros, todos "a marca subir ao topo" (a rolagem suave não chegou ao topo em 8 segundos); a mesma parte, sozinha, passou quatro vezes, e a rodada completa repetida passou inteira. A causa provável, **não confirmada**, é a tela apagada travar a rolagem suave. **Em 04/12/2026** o mesmo aconteceu (17 páginas sem resposta do Chrome no `paginas.mjs` e 12 falhas do cabeçalho, com a tela apagando várias vezes), e a rodada completa com a tela acesa passou com 0 erros. Desde então o `testar.sh` mantém a tela do Mac acesa enquanto roda (`caffeinate`).
- **Lighthouse 13.7.0**, cinco páginas no celular e no computador: 100 em acessibilidade, boas práticas e busca em todas; desempenho 100 em oito e 90 em duas ("Verificações" no computador e "Sobre os dados" no celular), pelo conteúdo que se move ao carregar (achado da seção 6).
- **M9 e "Copiar o link", do mantenedor:** passaram em 03/12/2026, no celular, com o site publicado. Na rede lenta nada ficou ilegível enquanto carregava, e o botão copiou o endereço da página.

## 9. Versão 1 publicada (04/12/2026, dados de 04/12)

Contra `https://senadados.pages.dev`, depois da publicação pela rotina diária ([execução de 04/12/2026, 12h56](https://github.com/chrystianomoura/senadados/actions/runs/47365728966)):

- **Lighthouse 13.7.0**, as mesmas cinco páginas no celular e no computador: **100 em tudo** (desempenho, acessibilidade, boas práticas e busca), nas dez medições. As duas notas 90 de 03/12 subiram para 100.
- **Cartão de compartilhamento** ([D062](decisoes.md#d062-cartão-de-compartilhamento-com-uma-imagem-só-para-o-site)): o título e a imagem chegam no HTML publicado, e a imagem responde (1200 × 630, 58 KB). A aparência no WhatsApp foi conferida numa simulação; num WhatsApp de verdade, **não verificado** por esta conferência.
- **As conferências da rotina**, no [relatório do dia](../data/relatorio-da-prova.md): todas com 0 erros; a leitura do portal leu as 81 páginas, com 0 divergências e 640 de 640 mutações acusadas; 1.611 de 1.611 mutações somadas.

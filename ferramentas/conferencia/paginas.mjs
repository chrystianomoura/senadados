// Abre todas as páginas do site num Chrome sem janela, em várias larguras de tela, e procura: erro no
// navegador, bloqueio da política de conteúdo, pedido que falha ou vai a outro endereço, rolagem lateral (com
// as guias fechadas e abertas), imagem quebrada, texto estragado, texto cortado, identificador repetido,
// imagem sem descrição, botão sem nome e alvo de toque pequeno. Na primeira largura, compara cada número do
// perfil com o arquivo de dados (web/dados/).
//
// Uso, depois de `npm run build` em web/:  node ferramentas/conferencia/paginas.mjs
//   LARGURAS=320,1280  só essas larguras      AMOSTRA=6  só as primeiras páginas de senador
//   BASE=https://...   testa o site publicado (os dados locais precisam ser os da publicação)
import fs from "node:fs";
import path from "node:path";

import { RAIZ, lerJson, navegador, relatorio, servidor } from "./chrome.mjs";
import { conferirOutras, lerOutras, mutacoesOutras } from "./outras.mjs";
import { conferirTela, lerTela, mutacoes, mostraDeAgora } from "./tela.mjs";

const LARGURAS = (process.env.LARGURAS ?? "320,375,430,768,1024,1280,1920").split(",").map(Number);
const AMOSTRA = Number(process.env.AMOSTRA ?? 0);

const lista = lerJson("senadores.json");
const meta = lerJson("metadados.json");
const dadosOutras = { meta, lista, verif: lerJson("verificacoes.json") };
const OUTRAS = ["/", "/verificacoes/", "/sobre-os-dados/"];
const lidasOutras = {};
const anoDosDados = Number(meta.data_referencia.slice(0, 4));
const senadores = AMOSTRA ? lista.slice(0, AMOSTRA) : lista;

const paginas = [{ caminho: "/" }, { caminho: "/comparar/" }, { caminho: "/verificacoes/" }, { caminho: "/sobre-os-dados/" }];
for (const s of senadores) {
  const pasta = path.join(RAIZ, "web/out/senador", s.slug);
  const anos = fs.readdirSync(pasta).filter((n) => /^\d{4}$/.test(n));
  paginas.push({ caminho: `/senador/${s.slug}/`, slug: s.slug });
  for (const ano of anos) paginas.push({ caminho: `/senador/${s.slug}/${ano}/`, slug: s.slug });
}

/** Roda dentro da página. */
function auditoria(celular) {
  return (async () => {
    const itens = [];
    const erro = (texto) => itens.push({ tipo: "erro", texto });
    const aviso = (texto) => itens.push({ tipo: "aviso", texto });
    const nome = (e) =>
      e.tagName.toLowerCase() + (e.id ? `#${e.id}` : "") +
      (typeof e.className === "string" && e.className ? `.${e.className.trim().split(/\s+/).join(".")}` : "");
    const quadro = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    const visivel = (e) => {
      const b = e.getBoundingClientRect();
      return b.width > 0 && b.height > 0 && getComputedStyle(e).visibility !== "hidden" && !e.closest(".sr");
    };
    const rolagemLateral = (quando) => {
      const de = document.documentElement;
      if (de.scrollWidth <= de.clientWidth + 1) return;
      const culpados = [...document.body.querySelectorAll("*")]
        .filter((e) => visivel(e) && e.getBoundingClientRect().right > de.clientWidth + 1)
        .slice(0, 3).map(nome);
      erro(`rolagem lateral ${quando}: ${de.scrollWidth} de ${de.clientWidth} pontos (${culpados.join(", ")})`);
    };
    const cortados = () => {
      for (const e of document.body.querySelectorAll("*")) {
        if (!visivel(e) || !e.textContent.trim()) continue;
        const c = getComputedStyle(e);
        const corta = (v) => v === "hidden" || v === "clip";
        if ((corta(c.overflowX) && e.scrollWidth > e.clientWidth + 1) || (corta(c.overflowY) && e.scrollHeight > e.clientHeight + 2))
          aviso(`texto pode estar cortado em ${nome(e)}`);
      }
    };

    await document.fonts.ready;
    for (const i of document.images) i.loading = "eager";
    rolagemLateral("com as guias fechadas");
    for (const d of document.querySelectorAll("details")) d.open = true;
    await quadro();
    rolagemLateral("com as guias abertas");
    cortados();
    await Promise.all([...document.images].map((i) =>
      i.complete ? null : new Promise((ok) => { i.onload = i.onerror = ok; setTimeout(ok, 5000); })));
    for (const i of document.images) {
      if (!i.complete || i.naturalWidth === 0) erro(`imagem que não carregou: ${i.getAttribute("src")}`);
      if (!i.hasAttribute("alt")) erro(`imagem sem descrição (alt): ${i.getAttribute("src")}`);
    }
    const texto = document.body.innerText;
    const ruim = texto.match(/\bNaN\b|\bundefined\b|\bnull\b|\bInfinity\b|\[object|\bInvalid Date\b/);
    if (ruim) erro(`texto estragado: ${ruim[0]}`);
    const ids = new Map();
    for (const e of document.querySelectorAll("[id]")) ids.set(e.id, (ids.get(e.id) ?? 0) + 1);
    for (const [id, n] of ids) if (n > 1) erro(`identificador repetido: #${id}`);
    for (const e of document.querySelectorAll("a[href], button, summary, input, select")) {
      if (!visivel(e)) continue;
      const rotulo = e.getAttribute("aria-label") || e.textContent.trim() || e.getAttribute("title") ||
        e.querySelector("img[alt]:not([alt=''])") || e.closest("label") || e.labels?.length;
      if (!rotulo) erro(`controle sem nome para leitor de tela: ${nome(e)}`);
      if (!celular) continue;
      // links dentro de um texto corrido não contam
      if (e.tagName === "A" && getComputedStyle(e).display === "inline") continue;
      const b = (e.closest("label") ?? e).getBoundingClientRect();
      if (b.width < 24 || b.height < 24) aviso(`alvo de toque menor que 24 pontos: ${nome(e)}`);
    }
    const h1 = document.querySelectorAll("h1").length;
    if (h1 !== 1) aviso(`a página tem ${h1} títulos principais (h1)`);
    if (document.documentElement.lang !== "pt-BR") erro(`idioma da página: ${document.documentElement.lang}`);
    if (!document.title.trim()) erro("página sem título");
    if (!document.querySelector('meta[name="viewport"]')) erro("página sem a marca de tela do celular");
    if (!document.querySelector('meta[name="description"]')?.content) aviso("página sem descrição");
    for (const rel of ['link[rel="icon"][href="/favicon.ico"]', 'link[rel="icon"][href="/icon.svg"]', 'link[rel="apple-touch-icon"]', 'link[rel="manifest"]'])
      if (!document.querySelector(rel)) erro(`página sem ${rel}`);
    // os ícones e o manifest respondem, e o que o manifest aponta existe
    if (location.pathname === "/") {
      const enderecos = [...document.querySelectorAll('link[rel="icon"], link[rel="apple-touch-icon"]')].map((l) => l.href);
      const manifesto = await fetch("/manifest.webmanifest").then((r) => r.json()).catch(() => null);
      if (!manifesto) erro("o manifest não é um JSON válido");
      for (const url of [...enderecos, ...(manifesto?.icons ?? []).map((i) => i.src)])
        if (!(await fetch(url)).ok) erro(`ícone que não responde: ${url}`);
    }
    if (!document.querySelector("main")) erro("página sem conteúdo principal (main)");
    if (!document.querySelector(".rodape")) erro("página sem o rodapé");
    return itens;
  })();
}

/** Roda dentro da página: o que o perfil mostra, para comparar com o arquivo de dados. */
function lerPerfil() {
  const t = (e) => (e?.textContent ?? "").replace(/\s+/g, " ").trim();
  const dl = {};
  for (const dt of document.querySelectorAll(".ficha dt")) dl[t(dt)] = t(dt.nextElementSibling);
  const cartoes = {};
  for (const c of document.querySelectorAll(".sum .sc")) cartoes[t(c.querySelector(".lb"))] = t(c);
  return {
    h1: t(document.querySelector(".ficha h1")),
    selos: [...document.querySelectorAll(".ficha .tag")].map(t),
    resumo: t(document.querySelector(".sumhead h2")),
    dl,
    cartoes,
    guias: [...document.querySelectorAll("details.q")].map((d) => d.id),
    foto: document.querySelector(".ficha img")?.getAttribute("src") ?? null,
    credito: t(document.querySelector(".ficha .credito")) || null,
    texto: t(document.querySelector("main")),
  };
}

const numero = (texto) => Number(texto.replace(/\./g, "").replace(",", "."));
/** "R$ 46.366,19" -> { centavos, folga: 0 }; "R$ 431 mil" -> folga de meio milhar. */
function dinheiro(texto) {
  // O sinal vem antes do "R$" por inteiro ("-R$ 1.600,15") e depois dele em milhares ("R$ -2 mil").
  const m = texto?.match(/(-?)R\$\s*(-?[\d.]+(?:,\d+)?)(\s*mil(?!h))?/);
  if (!m) return null;
  const n = numero(m[2]) * (m[1] ? -1 : 1);
  return m[3] ? { centavos: n * 100_000, folga: 50_000 } : { centavos: Math.round(n * 100), folga: 0 };
}

/** Um perfil com todos os blocos, para estragar de propósito (o teste sabe falhar). */
function perfilCompleto(p, ano) {
  const cota = p.cota?.anos.find((a) => a.ano === ano);
  const forn = p.fornecedores?.anos.find((a) => a.ano === ano);
  return Boolean(
    cota && cota.meses.length > 1 && cota.categorias.length > 1 && p.salario?.ano === ano && p.quem_e?.mandato &&
      forn && forn.empresas.length > 1 && forn.agrupados.some((g) => g.tipo === "pessoa_fisica") &&
      p.contato?.telefones.length && p.contato.email && p.moradia?.anos.some((a) => a.ano === ano),
  );
}
// Os perfis lidos, para estragar de propósito no fim: os que têm todos os blocos vão na frente. Na virada do ano
// nenhum tem todos, e cada estrago procura a página que tem o dado dele.
const amostras = [];

/** Dados estragados de propósito em cada perfil (R$ 50 mil, ou um centavo no salário): a tela tem de acusar. */
const GRANDE = 5_000_000;
const mudancasNosDados = [
  ["um mês da verba", (q, ano) => q.cota?.anos.find((a) => a.ano === ano)?.meses[0], (m) => { m.total_centavos += GRANDE; }],
  ["uma categoria", (q, ano) => q.cota?.anos.find((a) => a.ano === ano)?.categorias[0], (c) => { c.total_centavos += GRANDE; }],
  ["uma empresa", (q, ano) => q.fornecedores?.anos.find((a) => a.ano === ano)?.empresas[0], (e) => { e.total_centavos += GRANDE; }],
  ["o endereço do gabinete", (q, ano) => (mostraDeAgora(q, ano, anoDosDados) && q.contato?.endereco ? q.contato : null), (c) => { c.endereco += "x"; }],
  ["o salário em um centavo", (q, ano) => (q.salario && (mostraDeAgora(q, ano, anoDosDados) || q.salario.ano === ano) ? q.salario : null), (x) => { x.basica_centavos += 1; }],
  ["um mês de moradia", (q, ano) => q.moradia?.anos.find((a) => a.ano === ano)?.meses[0], (m) => { m.auxilio_moradia = !m.auxilio_moradia; }],
  ["o fim do mandato", (q) => q.quem_e?.mandato, (m) => { m.fim += 1; }],
];
const varredura = { feitas: 0, acusadas: 0 };

function comparaPerfil(caminho, slug, v) {
  const itens = [];
  const erro = (texto) => itens.push({ tipo: "erro", texto: `dados: ${texto}` });
  const p = lerJson(`senadores/${slug}.json`);
  const ano = Number(v.resumo.match(/\d{4}/)?.[0] ?? 0);
  const doEndereco = Number(caminho.split("/")[3] || 0);
  if (doEndereco && ano && doEndereco !== ano) erro(`endereço de ${doEndereco} mostra ${ano}`);
  const confere = (rotulo, texto, esperado) => {
    const lido = dinheiro(texto);
    if (esperado === null) return texto === undefined ? 0 : erro(`${rotulo} aparece sem dado: ${texto}`);
    if (!lido) return erro(`${rotulo} deveria aparecer`);
    if (Math.abs(lido.centavos - esperado) > lido.folga) erro(`${rotulo}: tela "${texto}", dado ${esperado} centavos`);
  };
  if (v.h1.toLocaleLowerCase("pt-BR") !== p.nome.toLocaleLowerCase("pt-BR")) erro(`nome "${v.h1}" para ${p.nome}`);
  if (v.selos[0]?.toUpperCase() !== (p.partido === "S/Partido" ? "SEM PARTIDO" : p.partido.toUpperCase())) erro(`partido "${v.selos[0]}" para ${p.partido}`);
  if (!v.selos[1]?.startsWith(p.uf)) erro(`estado "${v.selos[1]}" para ${p.uf}`);
  if (v.dl.Cargo !== p.tipo) erro(`cargo "${v.dl.Cargo}" para ${p.tipo}`);
  if (p.quem_e?.foto && !v.foto?.includes(`/fotos/${p.codigo}-g.webp`)) erro(`foto: ${v.foto}`);
  if (!p.quem_e?.foto && v.foto) erro("há foto sem dado de foto");
  const credito = p.quem_e?.foto ? `${p.quem_e.foto.credito}.` : null;
  if (v.credito !== credito) erro(`crédito da foto: tela "${v.credito}", dado "${credito}"`);

  const cota = p.cota?.anos.find((a) => a.ano === ano) ?? null;
  const deAgora = mostraDeAgora(p, ano, anoDosDados);
  const salario = p.salario && (deAgora || p.salario.ano === ano) ? p.salario : null;
  const equipe = p.equipe && (deAgora || p.equipe.ano === ano) ? p.equipe : null;
  const moradia = p.moradia?.anos.find((a) => a.ano === ano) ?? null;
  const forn = p.fornecedores?.anos.find((a) => a.ano === ano) ?? null;

  confere("salário do cartão do senador", v.dl["Salário"], salario?.basica_centavos ?? null);
  confere("verba do cartão do senador", v.dl[`Verba ${ano}`], cota?.total_centavos ?? null);
  confere("salário do resumo", v.cartoes["Salário por mês"], salario?.basica_centavos ?? null);
  confere("salário depois dos descontos", v.cartoes["Salário por mês"]?.split("Depois dos descontos:")[1], salario?.liquida_centavos ?? null);
  confere("verba do resumo", v.cartoes["Verba do mandato usada"], cota?.total_centavos ?? null);
  if (cota && cota.meses.length > 1) confere("mês de maior uso", v.cartoes["Mês de maior uso da verba"], cota.maior_mes.total_centavos);
  if (cota) {
    const soma = cota.meses.reduce((s, m) => s + m.total_centavos, 0);
    if (soma !== cota.total_centavos) erro(`a soma dos meses (${soma}) difere do total (${cota.total_centavos})`);
    const maior = Math.max(...cota.meses.map((m) => m.total_centavos));
    if (cota.maior_mes.total_centavos !== maior) erro("o mês de maior uso não é o maior");
  }
  const pessoas = v.dl.Gabinete ? parseInt(v.dl.Gabinete, 10) : null;
  if (pessoas !== (equipe?.pessoas ?? null)) erro(`equipe: tela ${pessoas}, dado ${equipe?.pessoas ?? null}`);
  const cartaoForn = v.cartoes["Quem vendeu ou prestou serviço"];
  if (forn) {
    const n = cartaoForn?.includes("Nenhuma empresa") ? 0 : parseInt(cartaoForn?.match(/(\d+) empresas?/)?.[1] ?? "-1", 10);
    if (n !== forn.total_empresas) erro(`empresas: tela ${n}, dado ${forn.total_empresas}`);
  } else if (cartaoForn) erro("cartão de empresas sem dado");
  if (moradia) {
    for (const [rotulo, campo] of [["Imóvel funcional", "imovel_funcional"], ["Auxílio-moradia", "auxilio_moradia"]]) {
      const n = moradia.meses.filter((m) => m[campo]).length;
      const total = moradia.meses.length;
      const esperado = n === 0 ? "não usou" : n === total ? (total === 1 ? "usou no mês" : `usou nos ${total} meses`) : `usou em ${n} de ${total} meses`;
      if (!v.cartoes.Moradia?.includes(`${rotulo}: ${esperado}`)) erro(`moradia, ${rotulo}: esperado "${esperado}"`);
    }
  } else if (v.cartoes.Moradia) erro("cartão de moradia sem dado");
  for (const [id, tem] of [["q1", salario], ["q2", cota], ["q5", equipe || (deAgora && p.contato)], ["q7", moradia]])
    if (Boolean(tem) !== v.guias.includes(id)) erro(`guia ${id} ${tem ? "sumiu" : "aparece sem dado"}`);
  if (p.contato?.email) {
    const mostra = v.texto.replace(/\s/g, "").includes(p.contato.email);
    if (mostra !== deAgora) erro(`e-mail do gabinete ${mostra ? "aparece em ano errado" : "sumiu"}`);
  }
  // tudo o que o perfil mostra, sem tolerância (tela.mjs)
  for (const e of conferirTela(p, ano, v.tela, { dataReferencia: meta.data_referencia, anoDosDados })) erro(e);
  for (const [nome, acha, muda] of mudancasNosDados) {
    const copia = JSON.parse(JSON.stringify(p));
    const alvo = acha(copia, ano);
    if (!alvo) continue;
    muda(alvo);
    varredura.feitas++;
    if (conferirTela(copia, ano, v.tela, { dataReferencia: meta.data_referencia, anoDosDados }).length) varredura.acusadas++;
    else erro(`a tela não acusou ${nome} estragado de propósito`);
  }
  const amostra = { p, ano, tela: v.tela };
  if (ano === anoDosDados && perfilCompleto(p, ano)) amostras.unshift(amostra);
  else amostras.push(amostra);
  return itens;
}

const { base, fechar } = await servidor();
const aba = await navegador(base);
const itens = [];
let abertas = 0;
let conferidas = 0;
try {
  for (const [i, largura] of LARGURAS.entries()) {
    await aba.tela(largura);
    for (const { caminho, slug } of paginas) {
      const onde = `${caminho} em ${largura}`;
      try {
        await aba.abre(caminho);
        const lido = i === 0 && slug ? { ...(await aba.js(`(${lerPerfil})()`)), tela: await aba.js(`(${lerTela})()`) } : null;
        const achados = await aba.js(`(${auditoria})(${largura < 768})`);
        await aba.sossego();
        for (const a of [...achados, ...aba.reclamacoes()]) itens.push({ ...a, onde });
        if (i === 0 && OUTRAS.includes(caminho)) {
          const outra = await aba.js(`(${lerOutras})()`);
          lidasOutras[caminho] = outra;
          conferidas++;
          for (const e of conferirOutras(outra, dadosOutras)) itens.push({ tipo: "erro", onde, texto: `dados: ${e}` });
        }
        if (lido) {
          conferidas++;
          for (const a of comparaPerfil(caminho, slug, lido)) itens.push({ ...a, onde });
        }
        abertas++;
      } catch (e) {
        itens.push({ tipo: "erro", onde, texto: `a varredura parou nesta página: ${e.message}` });
      }
    }
    console.log(`largura ${largura}: ${paginas.length} páginas`);
  }
} finally {
  await aba.fecha();
  fechar();
}
// o teste sabe falhar: estraga de propósito o que a tela mostrou, de vários jeitos, e cada um tem de ser acusado
let mutacoesAcusadas = 0;
const todasMutacoes = mutacoes();
let mutacoesFeitas = 0;
const confere = ({ p, ano }, tela) => conferirTela(p, ano, tela, { dataReferencia: meta.data_referencia, anoDosDados });
/** A primeira amostra, sem diferença de partida, em que o estrago muda alguma coisa; já estragada. */
function estragada(estraga) {
  for (const amostra of amostras) {
    const copia = JSON.parse(JSON.stringify(amostra.tela));
    try { estraga(copia); } catch { continue; }
    if (JSON.stringify(copia) === JSON.stringify(amostra.tela) || confere(amostra, amostra.tela).length) continue;
    return { amostra, copia };
  }
  return null;
}
for (const [nome, estraga] of todasMutacoes) {
  const alvo = estragada(estraga);
  if (!alvo) { itens.push({ tipo: "aviso", onde: "mutações da tela", texto: `nenhum perfil da amostra tem o alvo de: ${nome}` }); continue; }
  mutacoesFeitas++;
  if (confere(alvo.amostra, alvo.copia).length) mutacoesAcusadas++;
  else itens.push({ tipo: "erro", onde: "mutações da tela", texto: `mutação não acusada: ${nome}` });
}
// o mesmo para a página inicial, "Verificações" e "Sobre os dados" (outras.mjs)
let outrasAcusadas = 0;
const todasOutras = mutacoesOutras();
for (const [pagina, nome, estraga] of todasOutras) {
  if (!lidasOutras[pagina]) { itens.push({ tipo: "erro", onde: "mutações das outras páginas", texto: `${pagina} não foi lida` }); continue; }
  const copia = JSON.parse(JSON.stringify(lidasOutras[pagina]));
  estraga(copia);
  if (conferirOutras(copia, dadosOutras).length) outrasAcusadas++;
  else itens.push({ tipo: "erro", onde: "mutações das outras páginas", texto: `mutação não acusada: ${nome}` });
}
relatorio("paginas", [
  `endereço testado: ${base}`,
  `dados de ${meta.data_referencia}`,
  `páginas: ${paginas.length} | larguras: ${LARGURAS.join(", ")} | aberturas: ${abertas}`,
  `páginas comparadas com os dados: ${conferidas} (perfis, a página inicial, "Verificações" e "Sobre os dados")`,
  `mutações da página inicial, "Verificações" e "Sobre os dados" acusadas: ${outrasAcusadas} de ${todasOutras.length}`,
  `o teste sabe falhar? mutações da tela acusadas: ${mutacoesAcusadas} de ${mutacoesFeitas}`,
  `dados estragados de propósito em cada perfil, acusados pela tela: ${varredura.acusadas} de ${varredura.feitas}`,
], itens);

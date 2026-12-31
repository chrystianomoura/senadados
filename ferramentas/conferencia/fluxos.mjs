// Usa o site como uma pessoa usaria, num Chrome sem janela, com cliques de verdade: busca e filtros da página
// inicial, troca de ano em todos os perfis, comparação de todos os senadores (em pares, nos dois anos, com os
// números conferidos nos dados), seta de voltar (também em "Sobre os dados" e "Verificações"), atalhos, cabeçalho, copiar o link, teclado e
// endereços que não existem. Cada fluxo roda no celular (320 e 375) e no computador (1280).
//
// Uso, depois de `npm run build` em web/:  node ferramentas/conferencia/fluxos.mjs
//   LARGURAS=375  só essa largura      AMOSTRA=5  só os primeiros senadores
//   SO=comparacao,seta  só esses fluxos      BASE=https://...  testa o site publicado
import fs from "node:fs";
import path from "node:path";

import { RAIZ, dorme, lerJson, navegador, relatorio, servidor } from "./chrome.mjs";
import { conferirLado, mutacoesComparacao } from "./comparacao.mjs";

const LARGURAS = (process.env.LARGURAS ?? "320,375,1280").split(",").map(Number);
const AMOSTRA = Number(process.env.AMOSTRA ?? 0);
const SO = process.env.SO?.split(",") ?? null;

const lista = lerJson("senadores.json");
const meta = lerJson("metadados.json");
const anoDosDados = Number(meta.data_referencia.slice(0, 4));
const senadores = AMOSTRA ? lista.slice(0, AMOSTRA) : lista;
const dados = new Map(lista.map((s) => [s.slug, lerJson(`senadores/${s.slug}.json`)]));
const semAcento = (t) => t.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
const outrosAnos = (slug) => fs.readdirSync(path.join(RAIZ, "web/out/senador", slug)).filter((n) => /^\d{4}$/.test(n));
const primeiro = senadores[0].slug;
const comDoisAnos = senadores.find((s) => outrosAnos(s.slug).length)?.slug ?? primeiro;

const { base, fechar } = await servidor();
const aba = await navegador(base);
const itens = [];
// metades da comparação já lidas e conferidas, para estragar de propósito no fim (o teste sabe falhar)
const amostrasComparacao = [];
let onde = "";
let verificacoes = 0;

const confere = (condicao, texto) => {
  verificacoes++;
  if (!condicao) itens.push({ tipo: "erro", onde, texto });
  return condicao;
};
const aspas = JSON.stringify;

async function espera(condicao, oQue, limite = 8000) {
  for (let t = 0; t < limite; t += 50) {
    try {
      if (await aba.js(`Boolean(${condicao})`)) return true;
    } catch {}
    await dorme(50);
  }
  itens.push({ tipo: "erro", onde, texto: `não aconteceu: ${oQue}` });
  verificacoes++;
  return false;
}
/** A página parou de rolar. */
async function parada() {
  let antes = null;
  for (let i = 0; i < 60; i++) {
    await dorme(120);
    const agora = await aba.js("Math.round(scrollY)");
    if (agora === antes) return agora;
    antes = agora;
  }
  return antes;
}
const abre = async (caminho) => {
  await aba.abre(caminho);
  await espera("document.readyState === 'complete' && document.querySelector('main')", `abrir ${caminho}`);
  await dorme(250);
};
/** Clique de mouse no meio do elemento; acusa se outra coisa estiver por cima. */
async function clica(seletor, oQue = seletor) {
  const p = await aba.js(`(() => {
    const e = document.querySelector(${aspas(seletor)});
    if (!e) return null;
    const r0 = e.getBoundingClientRect();
    if (r0.top < 90 || r0.bottom > innerHeight - 10) e.scrollIntoView({ block: "center", behavior: "instant" });
    // um link que quebra de linha tem um retângulo por linha: o clique vai no primeiro
    const r = e.getClientRects()[0] ?? e.getBoundingClientRect();
    const x = r.left + r.width / 2, y = r.top + r.height / 2;
    const topo = document.elementFromPoint(x, y);
    return { x, y, coberto: !(topo && (e === topo || e.contains(topo))), por: topo?.outerHTML.slice(0, 80) };
  })()`);
  if (!confere(p, `não achei o que clicar: ${oQue}`)) return false;
  if (!confere(!p.coberto, `${oQue} está coberto por ${p.por}`)) return false;
  for (const type of ["mousePressed", "mouseReleased"])
    await aba.envia("Input.dispatchMouseEvent", { type, x: p.x, y: p.y, button: "left", clickCount: 1 });
  return true;
}
async function tecla(key, code, windowsVirtualKeyCode, text) {
  await aba.envia("Input.dispatchKeyEvent", { type: "keyDown", key, code, windowsVirtualKeyCode, text });
  await aba.envia("Input.dispatchKeyEvent", { type: "keyUp", key, code, windowsVirtualKeyCode });
}
async function digita(seletor, texto) {
  await aba.js(`(() => { const e = document.querySelector(${aspas(seletor)}); e.focus(); e.select(); })()`);
  if (texto) await aba.envia("Input.insertText", { text: texto });
  else await tecla("Backspace", "Backspace", 8);
  await dorme(60);
}
const escolhe = async (indice, valor) => {
  await aba.js(`(() => {
    const e = document.querySelectorAll(".busca select")[${indice}];
    Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, "value").set.call(e, ${aspas(valor)});
    e.dispatchEvent(new Event("change", { bubbles: true }));
  })()`);
  await dorme(60);
};
const cartoes = () =>
  aba.js(`[...document.querySelectorAll('section[aria-labelledby="titulo-busca"] a[href^="/senador/"]')].map((a) => a.getAttribute("href").split("/")[2])`);
const caminhoAtual = () => aba.js("location.pathname");
const marca = () => aba.js("window.__marca = 1");
const semRecarregar = async (oQue) => confere((await aba.js("window.__marca")) === 1, `${oQue}: a página recarregou inteira`);

const FLUXOS = {
  async busca() {
    await abre("/");
    confere((await cartoes()).length === lista.length, "a lista inicial não mostra todos os senadores");
    for (const s of senadores) {
      await digita(".busca input[type=search]", semAcento(s.nome));
      confere((await cartoes()).includes(s.slug), `a busca sem acento não achou ${s.nome}`);
    }
    await digita(".busca input[type=search]", "zzzz");
    confere((await cartoes()).length === 0, "uma busca sem resultado mostrou cartões");
    await digita(".busca input[type=search]", "");
    for (const [i, campo] of [[0, "uf"], [1, "partido"]]) {
      const opcoes = await aba.js(`[...document.querySelectorAll(".busca select")[${i}].options].map((o) => o.value).filter(Boolean)`);
      confere(opcoes.length === new Set(lista.map((s) => s[campo])).size, `faltam opções no filtro de ${campo}`);
      for (const v of opcoes) {
        await escolhe(i, v);
        const esperado = lista.filter((s) => s[campo] === v).map((s) => s.slug).sort();
        confere(aspas((await cartoes()).sort()) === aspas(esperado), `filtro ${campo}=${v} mostra a lista errada`);
      }
      await escolhe(i, "");
    }
    await escolhe(0, "SP");
    if (await clica(".limpar", "Limpar filtros")) {
      await dorme(150);
      confere((await cartoes()).length === lista.length, "Limpar filtros não devolveu a lista inteira");
    }
  },

  async inicio() {
    await abre("/");
    await espera("document.querySelectorAll('.mosaico a').length === 12", "12 retratos na abertura");
    const retratos = await aba.js("[...document.querySelectorAll('.mosaico a')].map((a) => a.getAttribute('href'))");
    await marca();
    await clica(".mosaico a", "um retrato da abertura");
    await espera("location.pathname.startsWith('/senador/')", "o retrato abrir o perfil");
    await clica(".seta", "a seta de voltar");
    await espera("location.pathname === '/' && document.querySelectorAll('.mosaico a').length === 12", "voltar ao início");
    confere(aspas(await aba.js("[...document.querySelectorAll('.mosaico a')].map((a) => a.getAttribute('href'))")) === aspas(retratos), "os retratos mudaram ao voltar");
    const alvo = `section[aria-labelledby="titulo-busca"] a[href="/senador/${senadores.at(-1).slug}/"]`;
    await aba.js(`document.querySelector(${aspas(alvo)}).scrollIntoView({ block: "center", behavior: "instant" })`);
    const antes = await parada();
    await clica(alvo, "um cartão da lista");
    await espera(`location.pathname === '/senador/${senadores.at(-1).slug}/'`, "o cartão abrir o perfil");
    await parada();
    await clica(".seta", "a seta de voltar");
    await espera("location.pathname === '/'", "voltar ao início");
    const depois = await parada();
    confere(Math.abs(depois - antes) <= 2, `ao voltar à lista a rolagem mudou: ${antes} para ${depois}`);
    await semRecarregar("ida e volta da página inicial");
    // Trocar de ano não soma páginas (D055, 03/12/2026): depois de ir e voltar entre os anos, a seta e o voltar
    // do navegador saem do perfil com um toque, de volta à lista no mesmo ponto.
    const comAnos = senadores.find((x) => outrosAnos(x.slug).length);
    if (comAnos) {
      const [outro] = outrosAnos(comAnos.slug);
      const cartao = `section[aria-labelledby="titulo-busca"] a[href="/senador/${comAnos.slug}/"]`;
      for (const jeito of ["seta", "navegador"]) {
        await aba.js(`document.querySelector(${aspas(cartao)}).scrollIntoView({ block: "center", behavior: "instant" })`);
        const naLista = await parada();
        await marca();
        await clica(cartao, "um cartão da lista");
        await espera(`location.pathname === '/senador/${comAnos.slug}/'`, "o cartão abrir o perfil");
        for (const [ida, href] of [[outro, `/senador/${comAnos.slug}/${outro}/`], ["padrão", `/senador/${comAnos.slug}/`], [outro, `/senador/${comAnos.slug}/${outro}/`]]) {
          await clica(`a.ver-ano[href="${href}"]`, `o botão do ano ${ida}`);
          await espera(`location.pathname === '${href}'`, `abrir o ano ${ida}`);
          await parada();
        }
        if (jeito === "seta") await clica(".seta", "a seta depois de trocar de ano");
        else await aba.js("history.back()");
        await espera("location.pathname === '/'", `um toque (${jeito}) voltar à lista depois de trocar de ano`);
        const deVolta = await parada();
        confere(Math.abs(deVolta - naLista) <= 2, `depois de trocar de ano, a volta (${jeito}) mudou a rolagem da lista: ${naLista} para ${deVolta}`);
        await semRecarregar(`troca de ano e volta (${jeito})`);
      }
    }
  },

  async ano() {
    for (const s of senadores) {
      for (const outro of outrosAnos(s.slug)) {
        onde = `/senador/${s.slug}/ em ${onde.split(" em ")[1]}`;
        await abre(`/senador/${s.slug}/`);
        const seletor = `a.ver-ano[href="/senador/${s.slug}/${outro}/"]`;
        await aba.js(`scrollBy({ top: document.querySelector(".sumhead").getBoundingClientRect().top - 120, behavior: "instant" })`);
        const antes = await aba.js(`document.querySelector(".sumhead").getBoundingClientRect().top`);
        await marca();
        if (!(await clica(seletor, "o botão do outro ano"))) continue;
        await espera(`location.pathname === '/senador/${s.slug}/${outro}/' && document.querySelector('.sumhead h2')?.textContent.includes('${outro}')`, `abrir o ano ${outro}`);
        await parada();
        const depois = await aba.js(`document.querySelector(".sumhead").getBoundingClientRect().top`);
        confere(Math.abs(depois - antes) <= 3, `trocar de ano moveu o resumo de ${Math.round(antes)} para ${Math.round(depois)}`);
        await clica(`a.ver-ano[href="/senador/${s.slug}/"]`, "o botão de volta ao ano");
        await espera(`location.pathname === '/senador/${s.slug}/'`, "voltar ao ano de abertura");
        await semRecarregar("troca de ano");
      }
    }
  },

  async comparacao() {
    const largura = onde.split(" em ")[1];
    const centavos = (t) => Math.round(Number(t.replace(/\./g, "").replace(",", ".")) * 100);
    for (const [i, s] of senadores.entries()) {
      const t = lista[(i + 1) % lista.length];
      for (const ano of [anoDosDados, anoDosDados - 1]) {
        const caminho = `/comparar/?a=${s.slug}&b=${t.slug}&ano=${ano}`;
        onde = `${caminho} em ${largura}`;
        await abre(caminho);
        await espera(`location.search === '?a=${s.slug}&b=${t.slug}&ano=${ano}' && document.querySelector('.cmp-card')`, "a comparação respeitar o endereço");
        const v = await aba.js(`(() => {
          const x = (e) => (e?.textContent ?? "").replace(/\\s+/g, " ").trim();
          const cartoes = {};
          for (const c of document.querySelectorAll(".cmp-card"))
            cartoes[c.getAttribute("aria-labelledby").slice(4)] =
              [...c.querySelectorAll(":scope > .cmp-par:first-of-type > .cmp-lado")].map((l) => ({ v: x(l.querySelector(".v")), s: x(l.querySelector(".s")) }));
          // um número que passa da metade do cartão que é dele cai por cima do número do outro senador
          const invadem = [...document.querySelectorAll(".cmp-lado .v")].filter((e) => {
            const par = e.closest(".cmp-par"), p = par.getBoundingClientRect(), vao = parseFloat(getComputedStyle(par).columnGap);
            const meia = (p.width - vao) / 2, segundo = [...par.children].indexOf(e.closest(".cmp-lado")) > 0;
            const r = document.createRange(); r.selectNodeContents(e);
            return r.getBoundingClientRect().right > p.left + meia + (segundo ? meia + vao : 0) + 1;
          }).map(x);
          const cortados = [...document.querySelectorAll(".cmp-pt b, .cmp-b .nm")]
            .filter((e) => e.scrollWidth > e.clientWidth + 1 || e.scrollHeight > e.clientHeight + 2).map(x);
          return { nomes: [...document.querySelectorAll(".cmp-pt b")].map(x), cartoes, invadem, cortados,
            texto: document.body.innerText, larga: document.documentElement.scrollWidth - document.documentElement.clientWidth };
        })()`);
        confere(!/\bNaN\b|\bundefined\b|\bnull\b|\[object/.test(v.texto), "texto estragado na comparação");
        confere(v.larga <= 1, `rolagem lateral de ${v.larga} pontos`);
        confere(v.invadem.length === 0, `número por cima da outra coluna: ${v.invadem.join(", ")}`);
        for (const n of new Set(v.cortados)) itens.push({ tipo: "aviso", onde, texto: `nome cortado: ${n}` });
        for (const [lado, quem] of [s, t].entries()) {
          const p = dados.get(quem.slug);
          const cota = p.cota?.anos.find((a) => a.ano === ano);
          // sem a verba do ano anterior não há esse ano para o senador, mesmo que o dado de agora ainda seja dele
          const temAno = Boolean(cota) || ano === anoDosDados;
          const salario = temAno && p.salario?.ano === ano ? p.salario : null;
          const equipe = temAno && p.equipe?.ano === ano ? p.equipe : null;
          const forn = p.fornecedores?.anos.find((a) => a.ano === ano);
          // o ano anterior só existe para quem tem a verba dele (D049): sem isso, a moradia também não aparece
          const moradia = cota || ano === anoDosDados ? p.moradia?.anos.find((a) => a.ano === ano) : null;
          confere(v.nomes[lado]?.toLocaleLowerCase("pt-BR") === p.nome.toLocaleLowerCase("pt-BR"), `nome trocado: ${v.nomes[lado]}`);
          const item = (id, tem, certo, oQue) => {
            const l = v.cartoes[id]?.[lado];
            if (!tem) return confere(!l || l.v === "Sem informação", `${oQue} de ${p.nome} aparece sem dado: ${l?.v}`);
            return confere(l && certo(l), `${oQue} de ${p.nome} não bate com o dado: "${l?.v}"`);
          };
          item("salario", salario, (l) => centavos(l.v.replace(/[^\d.,]/g, "")) === salario.liquida_centavos, "salário");
          item("verba", cota, (l) => {
            const m = l.v.match(/R\$\s*([\d.]+(?:,\d+)?)(\s*mil)?/);
            return m && Math.abs(centavos(m[1]) * (m[2] ? 1000 : 1) - cota.total_centavos) <= (m[2] ? 50000 : 0);
          }, "verba");
          item("fornecedores", forn, (l) => parseInt(l.v, 10) === forn.total_empresas, "empresas");
          item("equipe", equipe, (l) => parseInt(l.v, 10) === equipe.pessoas, "equipe");
          item("moradia", moradia, (l) => l.v !== "Sem informação", "moradia");
          item("categorias", cota?.categorias.length, (l) => l.v !== "Sem informação", "categorias");
          // cada metade, sem tolerância, pelas regras escritas de novo em comparacao.mjs
          const lido = Object.fromEntries(Object.entries(v.cartoes).map(([id, lados]) => [id, lados[lado]]));
          const erros = conferirLado(p, ano, anoDosDados, lido);
          for (const e of erros) confere(false, `comparação: ${e}`);
          if (!erros.length && amostrasComparacao.length < 40) amostrasComparacao.push({ p, ano, lido });
        }
      }
    }
    onde = `/comparar/ em ${largura}`;
    const [x, y, z] = [lista[0].slug, lista[1].slug, lista[2]];
    await abre(`/comparar/?a=${x}&b=${y}&ano=${anoDosDados}`);
    await marca();
    await clica(".cmp-troca", "trocar de lugar");
    await espera(`location.search.startsWith('?a=${y}&b=${x}')`, "trocar os dois de lugar");
    await clica(".cmp-esc.a .cmp-pk", "escolher o primeiro senador");
    await espera("document.querySelector('.cmp-pop input')", "abrir a lista de senadores");
    confere(await aba.js("[...document.querySelectorAll('.cmp-pop [role=option]')].some((b) => b.disabled && b.textContent.includes('já escolhido'))"), "o outro senador deveria aparecer como já escolhido");
    await digita(".cmp-pop input", semAcento(z.nome));
    await clica(".cmp-pop [role=option]:not([disabled])", "o senador achado");
    await espera(`location.search.startsWith('?a=${z.slug}&b=${x}')`, "a escolha ir para o endereço");
    await clica(".cmp-esc.b .cmp-pk", "escolher o segundo senador");
    await tecla("Escape", "Escape", 27);
    await espera("!document.querySelector('.cmp-pop')", "a tecla Esc fechar a lista");
    await clica(".cmp-anos button:last-child", "o ano anterior");
    await espera(`location.search.endsWith('&ano=${anoDosDados - 1}')`, "trocar o ano da comparação");
    await aba.envia("Browser.grantPermissions", { origin: new URL(base).origin, permissions: ["clipboardReadWrite", "clipboardSanitizedWrite"] });
    await clica(".cmp-acao", "Copiar o link");
    await espera("document.querySelector('.cmp-acao').textContent.includes('Link copiado')", "avisar que o link foi copiado");
    confere((await aba.js("navigator.clipboard.readText()")) === (await aba.js("location.href")), "o link copiado difere do endereço");
    await semRecarregar("uso da comparação");
    for (const ruim of ["?a=x&b=y&ano=1999", `?a=${x}&b=${x}`, "?a=%3Cscript%3E&b=..%2F..", "?ano=abc"]) {
      onde = `/comparar/${ruim} em ${largura}`;
      await abre(`/comparar/${ruim}`);
      await espera("new URLSearchParams(location.search).get('a') !== new URLSearchParams(location.search).get('b') && document.querySelector('.cmp-card')", "um endereço estranho cair numa comparação válida");
    }
  },

  async seta() {
    const perfil = `/senador/${comDoisAnos}/`;
    await abre(perfil);
    await marca();
    await aba.js(`scrollBy({ top: document.querySelector('.ver-ano[href^="/comparar"]').getBoundingClientRect().top - 220, behavior: "instant" })`);
    const antes = await parada();
    await clica('.ver-ano[href^="/comparar"]', "Comparar com outro senador");
    await espera("location.pathname === '/comparar/' && document.querySelector('.cmp-card')", "abrir a comparação");
    await aba.js("scrollTo({ top: 900, behavior: 'instant' })");
    await clica(".seta", "a seta de voltar");
    await espera(`location.pathname === '${perfil}'`, "a seta voltar ao perfil");
    const depois = await parada();
    confere(Math.abs(depois - antes) <= 2, `a seta voltou em outra rolagem: ${antes} para ${depois}`);
    await semRecarregar("seta da comparação ao perfil");
    // avançar, recarregar e voltar
    await aba.js("history.forward()");
    await espera("location.pathname === '/comparar/'", "avançar para a comparação");
    await aba.envia("Page.reload");
    await dorme(800);
    await espera("location.pathname === '/comparar/' && document.querySelector('.cmp-card') && document.readyState === 'complete'", "recarregar a comparação");
    await dorme(400);
    await clica(".seta", "a seta depois de recarregar");
    await espera(`location.pathname === '${perfil}'`, "a seta voltar ao perfil depois de recarregar");
    // aberta direto
    await abre(`/comparar/?a=${comDoisAnos}&b=${lista.find((s) => s.slug !== comDoisAnos).slug}`);
    await marca();
    await clica(".seta", "a seta na comparação aberta direto");
    await espera(`location.pathname === '${perfil}'`, "a seta levar ao senador da esquerda");
    await semRecarregar("seta da comparação aberta direto");
    await abre(perfil);
    await clica(".seta", "a seta no perfil aberto direto");
    await espera("location.pathname === '/'", "a seta levar ao início");
    // aberto direto e com o ano trocado, a seta continua no site: leva ao início, e não para fora
    const [outroAno] = outrosAnos(primeiro);
    if (outroAno) {
      await abre(perfil);
      await clica(`a.ver-ano[href="/senador/${primeiro}/${outroAno}/"]`, "o botão do outro ano no perfil aberto direto");
      await espera(`location.pathname === '/senador/${primeiro}/${outroAno}/'`, "abrir o outro ano");
      await parada();
      await clica(".seta", "a seta no perfil aberto direto, depois de trocar de ano");
      await espera("location.pathname === '/'", "a seta levar ao início depois de trocar de ano");
    }
  },

  async cabecalho() {
    for (const caminho of ["/", `/senador/${primeiro}/`, "/comparar/", "/verificacoes/", "/sobre-os-dados/"]) {
      await abre(caminho);
      await aba.js("scrollTo({ top: 700, behavior: 'instant' })");
      await parada();
      await clica("header.top a:not(.seta)", "a marca no cabeçalho");
      await espera("scrollY < 2", `a marca subir ao topo em ${caminho}`);
      confere((await caminhoAtual()) === new URL(base + caminho).pathname, `a marca navegou com a página rolada em ${caminho}`);
      await dorme(300);
      if (caminho.startsWith("/senador/")) {
        await clica("header.top a:not(.seta)", "a marca no topo");
        await espera("location.pathname === '/'", "no topo do perfil, a marca ir ao início");
      }
    }
  },

  async paginasDeTexto() {
    const perfil = `/senador/${primeiro}/`;
    for (const destino of ["/sobre-os-dados/", "/verificacoes/"]) {
      await abre(perfil);
      const seletor = `a[href^="${destino}?de="]`;
      if (await aba.js(`Boolean(document.querySelector(${aspas(seletor)}))`)) {
        await aba.js("for (const d of document.querySelectorAll('details')) d.open = true");
        await marca();
        await clica(seletor, `o link do perfil para ${destino}`);
        await espera(`location.pathname === '${destino}' && !location.search && document.querySelector('header.top .seta')`, "abrir a página sem a origem no endereço");
        await dorme(300);
        await clica("header.top .seta", "a seta de voltar");
        await espera(`location.pathname === '${perfil}'`, "a seta levar ao perfil");
        await semRecarregar(`ida e volta de ${destino}`);
      } else itens.push({ tipo: "aviso", onde, texto: `o perfil não tem link para ${destino}` });
      await abre(destino);
      await clica("header.top .seta", "a seta na página aberta direto");
      await espera("location.pathname === '/'", "a seta levar ao início");
      await abre(destino);
      const atalhos = await aba.js("[...new Set([...document.querySelectorAll('main a[href^=\"#\"]')].map((a) => a.getAttribute('href')))]");
      for (const href of atalhos) {
        await clica(`main a[href="${href}"]`, `o atalho ${href}`);
        await parada();
        const r = await aba.js(`(() => { const e = document.getElementById(${aspas(href.slice(1))});
          return e && { topo: e.getBoundingClientRect().top, cab: document.querySelector("header.top").getBoundingClientRect().bottom,
            fim: scrollY + innerHeight >= document.documentElement.scrollHeight - 2, alto: innerHeight }; })()`);
        if (!confere(r, `o atalho ${href} não tem destino`)) continue;
        const noLugar = r.topo >= r.cab - 2 && r.topo <= r.cab + 40;
        confere(noLugar || (r.fim && r.topo >= r.cab - 2 && r.topo < r.alto), `o atalho ${href} parou em ${Math.round(r.topo)} (cabeçalho termina em ${Math.round(r.cab)})`);
      }
    }
  },

  async teclado() {
    for (const caminho of ["/", `/senador/${primeiro}/`, "/comparar/", "/verificacoes/", "/sobre-os-dados/"]) {
      await abre(caminho);
      const semContorno = new Set();
      for (let i = 0; i < 45; i++) {
        await tecla("Tab", "Tab", 9);
        const f = await aba.js(`(() => { const e = document.activeElement; if (!e || e === document.body) return null;
          const tem = (x) => { const c = getComputedStyle(x); return (c.outlineStyle !== "none" && parseFloat(c.outlineWidth) > 0) || c.boxShadow !== "none"; };
          return { nome: e.tagName.toLowerCase() + "." + e.className, visto: tem(e) || [...e.children].some(tem) || (e.closest("label,.campo") ? tem(e.closest("label,.campo")) : false) }; })()`);
        if (f && !f.visto) semContorno.add(f.nome);
      }
      for (const n of semContorno) itens.push({ tipo: "aviso", onde, texto: `foco do teclado sem contorno aparente: ${n}` });
      verificacoes++;
    }
    await abre(`/senador/${primeiro}/`);
    await aba.js("document.querySelector('details.q summary').focus()");
    await tecla("Enter", "Enter", 13, "\r");
    await espera("document.querySelector('details.q').open", "a tecla Enter abrir uma guia");
    await aba.js("document.querySelector('.sum .sc[href=\"#q2\"]')?.focus()");
    await tecla("Enter", "Enter", 13, "\r");
    await espera("!document.querySelector('.sum .sc[href=\"#q2\"]') || document.getElementById('q2').open", "o cartão do resumo abrir a guia pelo teclado");
  },

  async inexistente() {
    for (const caminho of ["/nao-existe/", "/senador/fulano-que-saiu/", `/senador/${primeiro}/1999/`]) {
      await aba.abre(caminho);
      confere(await aba.js("Boolean(document.querySelector('main a[href=\"/\"], a[href=\"/\"]')) && /não/i.test(document.body.innerText)"), `${caminho}: sem página de erro em português com saída para o início`);
      const status = await fetch(base + caminho).then((r) => r.status);
      confere(status === 404, `${caminho}: resposta ${status} em vez de 404`);
      aba.reclamacoes(); // a própria resposta 404 é esperada aqui
    }
  },
};

try {
  for (const largura of LARGURAS) {
    await aba.tela(largura);
    for (const [nome, fluxo] of Object.entries(FLUXOS)) {
      if (SO && !SO.includes(nome)) continue;
      onde = `${nome} em ${largura}`;
      const antes = itens.length;
      aba.reclamacoes();
      try {
        await fluxo();
      } catch (e) {
        itens.push({ tipo: "erro", onde, texto: `o fluxo ${nome} parou: ${e.message}` });
      }
      for (const r of aba.reclamacoes()) itens.push({ ...r, onde });
      console.log(`${nome} em ${largura}: ${itens.length - antes} ocorrências`);
    }
  }
} finally {
  await aba.fecha();
  fechar();
}
let comparacaoAcusadas = 0;
let comparacaoFeitas = 0;
for (const [nome, estraga] of mutacoesComparacao()) {
  const alvo = amostrasComparacao.find(({ lido }) => estraga(JSON.parse(JSON.stringify(lido))) !== false);
  if (!alvo) {
    if (!SO || SO.includes("comparacao")) itens.push({ tipo: "aviso", onde: "mutações da comparação", texto: `nenhuma amostra para: ${nome}` });
    continue;
  }
  const copia = JSON.parse(JSON.stringify(alvo.lido));
  estraga(copia);
  comparacaoFeitas++;
  if (conferirLado(alvo.p, alvo.ano, anoDosDados, copia).length) comparacaoAcusadas++;
  else itens.push({ tipo: "erro", onde: "mutações da comparação", texto: `mutação não acusada: ${nome}` });
}
relatorio("fluxos", [
  `endereço testado: ${base}`,
  `dados de ${meta.data_referencia}`,
  `senadores: ${senadores.length} | larguras: ${LARGURAS.join(", ")} | verificações feitas: ${verificacoes}`,
  `o teste sabe falhar? mutações da comparação acusadas: ${comparacaoAcusadas} de ${comparacaoFeitas}`,
], itens);

// Gera a imagem que aparece quando alguém compartilha um link do site (WhatsApp, redes, e-mail): 1200 x 630,
// a opção "creme" aprovada pelo mantenedor em 04/12/2026 (D062). Desenha no Chrome já instalado, com as fontes
// do próprio site, sem dependência nova, e grava web/public/compartilhamento.png. Rodar de novo só quando a
// marca ou a frase da página inicial mudarem.
//
// Uso, a partir da raiz:  node ferramentas/marca/gerar_compartilhamento.mjs
import fs from "node:fs";
import path from "node:path";

import { RAIZ, navegador } from "../conferencia/chrome.mjs";

const FONTES = path.join(RAIZ, "web/node_modules/@fontsource-variable");
const fonte = (pacote, arquivo) =>
  `data:font/woff2;base64,${fs.readFileSync(path.join(FONTES, pacote, "files", arquivo)).toString("base64")}`;

// As cores e o anel do "o" são os do site (web/src/app/globals.css e NomeMarca.tsx, D029).
const html = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><style>
@font-face { font-family: Marca; src: url(${fonte("bricolage-grotesque", "bricolage-grotesque-latin-wght-normal.woff2")}); font-weight: 200 800; }
@font-face { font-family: Texto; src: url(${fonte("hanken-grotesk", "hanken-grotesk-latin-wght-normal.woff2")}); font-weight: 100 900; }
html, body { margin: 0; }
.og { width: 1200px; height: 630px; position: relative; overflow: hidden; display: flex; flex-direction: column;
  justify-content: center; padding: 0 96px; box-sizing: border-box; background: #faf7f2; color: #14110d; }
.wm { font: 800 156px/1 Marca; letter-spacing: -.055em; white-space: nowrap; margin-left: -6px; }
.wm svg { display: inline-block; width: .64em; height: .64em; vertical-align: -.045em; margin: 0 .005em; }
.lead { font: 500 46px/1.25 Texto; margin: 34px 0 0; max-width: 21em; letter-spacing: -.01em; }
mark { background: #c8f53a; color: #14110d; padding: 0 .12em; border-radius: .12em; }
.rodape { position: absolute; left: 96px; right: 96px; bottom: 54px; display: flex; justify-content: space-between;
  font: 600 26px/1 Texto; color: #716859; }
.anel { position: absolute; width: 520px; height: 520px; right: -230px; top: -250px; border-radius: 50%;
  border: 92px solid #c8f53a; opacity: .9; box-sizing: border-box; }
</style></head><body><div class="og">
<div class="anel"></div>
<div class="wm">senadad<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="21" fill="none" stroke="#c8f53a" stroke-width="16"/></svg>s</div>
<p class="lead">O que o Senado publica sobre cada senador, <mark>de forma simples</mark>.</p>
<div class="rodape"><span>senadados.pages.dev</span><span>Fonte: Senado Federal</span></div>
</div></body></html>`;

const chrome = await navegador("http://localhost");
try {
  await chrome.tela(1200, 630);
  await chrome.js(`document.open(); document.write(${JSON.stringify(html)}); document.close(); true`);
  const fontes = await chrome.js(
    "document.fonts.ready.then(() => [...document.fonts].filter((f) => f.status === 'loaded').length)",
  );
  if (fontes < 2) throw new Error(`só ${fontes} fonte(s) carregada(s): a imagem sairia com a fonte errada`);
  const { data } = await chrome.envia("Page.captureScreenshot", {
    format: "png",
    clip: { x: 0, y: 0, width: 1200, height: 630, scale: 1 },
  });
  const destino = path.join(RAIZ, "web/public/compartilhamento.png");
  fs.writeFileSync(destino, Buffer.from(data, "base64"));
  console.log(`compartilhamento.png: ${fs.statSync(destino).size} bytes`);
} finally {
  await chrome.fecha();
}

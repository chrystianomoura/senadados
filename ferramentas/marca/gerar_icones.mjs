// Gera os ícones do site em web/public/ a partir do desenho da marca (design/assets/favicon.svg, D029): o
// ícone da aba (.ico e .svg), o da tela de início do iPhone, os do Android (comuns e recortáveis) e o
// manifest. Desenha no Chrome já instalado, sem dependência nova. Rodar de novo só quando a marca mudar.
//
// Uso, a partir da raiz:  node ferramentas/marca/gerar_icones.mjs
import fs from "node:fs";
import path from "node:path";

import { RAIZ, navegador } from "../conferencia/chrome.mjs";

const PUBLICO = path.join(RAIZ, "web/public");
const desenho = fs.readFileSync(path.join(RAIZ, "design/assets/favicon.svg"), "utf8").trim();
const cor = (padrao) => {
  const achada = desenho.match(padrao)?.[1];
  if (!achada) throw new Error("o desenho do favicon mudou de formato: ajuste este script");
  return achada;
};
const FUNDO = cor(/<rect[^>]*fill="(#[0-9a-f]{6})"/i);
const ANEL = cor(/stroke="(#[0-9a-f]{6})"/i);

/** O mesmo anel num quadrado sem cantos, ocupando `parte` da largura: o aparelho recorta o formato dele. */
function cheio(parte) {
  const fora = (64 * parte) / 2;
  const traco = fora * (13 / 25.5);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="${FUNDO}"/>` +
    `<circle cx="32" cy="32" r="${fora - traco / 2}" fill="none" stroke="${ANEL}" stroke-width="${traco}"/></svg>`;
}

const chrome = await navegador("http://localhost");
async function png(svg, lado) {
  const dados = await chrome.js(`(async () => {
    const i = new Image(${lado}, ${lado});
    i.src = "data:image/svg+xml;base64,${Buffer.from(svg.replace("<svg ", `<svg width="${lado}" height="${lado}" `)).toString("base64")}";
    await i.decode();
    const c = Object.assign(document.createElement("canvas"), { width: ${lado}, height: ${lado} });
    c.getContext("2d").drawImage(i, 0, 0, ${lado}, ${lado});
    return c.toDataURL("image/png").split(",")[1];
  })()`);
  return Buffer.from(dados, "base64");
}

/** Um .ico é um índice seguido das imagens, que podem ser PNG. */
function ico(imagens) {
  const cabecalho = Buffer.alloc(6 + 16 * imagens.length);
  cabecalho.writeUInt16LE(1, 2);
  cabecalho.writeUInt16LE(imagens.length, 4);
  let inicio = cabecalho.length;
  imagens.forEach(({ lado, dados }, n) => {
    const p = 6 + 16 * n;
    cabecalho.writeUInt8(lado % 256, p);
    cabecalho.writeUInt8(lado % 256, p + 1);
    cabecalho.writeUInt16LE(1, p + 4);
    cabecalho.writeUInt16LE(32, p + 6);
    cabecalho.writeUInt32LE(dados.length, p + 8);
    cabecalho.writeUInt32LE(inicio, p + 12);
    inicio += dados.length;
  });
  return Buffer.concat([cabecalho, ...imagens.map((i) => i.dados)]);
}

const grava = (nome, dados) => {
  fs.writeFileSync(path.join(PUBLICO, nome), dados);
  console.log(`${nome}: ${Buffer.byteLength(dados)} bytes`);
};

try {
  const aba = [];
  for (const lado of [16, 32, 48]) aba.push({ lado, dados: await png(desenho, lado) });
  grava("favicon.ico", ico(aba));
  grava("icon.svg", `${desenho}\n`);
  // iPhone e iPad: quadrado cheio (o sistema arredonda os cantos)
  grava("apple-touch-icon.png", await png(cheio(0.7), 180));
  const icones = [];
  for (const lado of [192, 512]) {
    grava(`icon-${lado}.png`, await png(desenho, lado));
    // Android recorta o ícone "maskable" em círculo ou outro formato: o anel fica na área garantida
    grava(`icon-maskable-${lado}.png`, await png(cheio(0.62), lado));
    for (const [sufixo, purpose] of [["", "any"], ["-maskable", "maskable"]])
      icones.push({ src: `/icon${sufixo}-${lado}.png`, sizes: `${lado}x${lado}`, type: "image/png", purpose });
  }
  grava("manifest.webmanifest", `${JSON.stringify({
    name: "Senadados",
    short_name: "Senadados",
    description: "Os valores que o Senado publica sobre os senadores em exercício, explicados para qualquer pessoa.",
    lang: "pt-BR",
    start_url: "/",
    scope: "/",
    // "browser": o atalho abre no navegador, com o voltar e a barra de endereço de sempre
    display: "browser",
    background_color: "#faf7f2",
    theme_color: "#faf7f2",
    icons: icones,
  }, null, 2)}\n`);
} finally {
  await chrome.fecha();
}

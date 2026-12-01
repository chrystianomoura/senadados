// Notas do Lighthouse (desempenho, acessibilidade, boas práticas e busca) das cinco telas do site, no celular e
// no computador, com a lista do que cada uma reprovou. O Lighthouse não faz parte do projeto: roda com o `npx`
// e precisa já estar baixado (`npx lighthouse --version` baixa uma vez). O relatório diz a versão usada.
//
// Uso, depois de `npm run build` em web/:  node ferramentas/conferencia/lighthouse.mjs
//   BASE=https://...  mede o site publicado. O servidor local não comprime nem guarda em cache como o
//   Cloudflare, então a nota de desempenho local é só uma referência.
import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

import { SAIDA, lerJson, relatorio, servidor } from "./chrome.mjs";

const primeiro = lerJson("senadores.json")[0].slug;
const telas = ["/", `/senador/${primeiro}/`, "/comparar/", "/verificacoes/", "/sobre-os-dados/"];
const PASTA = path.join(SAIDA, "lighthouse");
fs.mkdirSync(PASTA, { recursive: true });

function roda(args) {
  return new Promise((resolve) => {
    let erro = "";
    const p = spawn("npx", ["--no-install", "lighthouse", ...args], { stdio: ["ignore", "ignore", "pipe"] });
    p.stderr.on("data", (d) => (erro += d));
    p.on("close", (codigo) => resolve({ codigo, erro }));
  });
}

const { base, fechar } = await servidor();
const itens = [];
const notas = [`endereço testado: ${base}`];
try {
  for (const aparelho of ["celular", "computador"]) {
    for (const tela of telas) {
      const nome = `${aparelho}${tela.replace(/\//g, "-")}`.replace(/-$/, "");
      const arquivo = path.join(PASTA, `${nome}.json`);
      fs.rmSync(arquivo, { force: true });
      const r = await roda([
        base + tela, "--quiet", "--no-enable-error-reporting", "--output=json", `--output-path=${arquivo}`,
        "--chrome-flags=--headless=new", ...(aparelho === "computador" ? ["--preset=desktop"] : []),
      ]);
      if (!fs.existsSync(arquivo)) {
        itens.push({ tipo: "erro", onde: nome, texto: `o Lighthouse não rodou: ${r.erro.trim().split("\n").pop()}` });
        continue;
      }
      const j = JSON.parse(fs.readFileSync(arquivo, "utf8"));
      const partes = Object.values(j.categories).map((c) => `${c.title} ${c.score === null ? "?" : Math.round(c.score * 100)}`);
      if (!notas.some((n) => n.startsWith("Lighthouse "))) notas.push(`Lighthouse ${j.lighthouseVersion}`);
      notas.push(`${aparelho} ${tela}: ${partes.join(" | ")}`);
      console.log(notas.at(-1));
      for (const c of Object.values(j.categories)) {
        for (const ref of c.auditRefs) {
          const a = j.audits[ref.id];
          if (a.score !== null && a.score < 0.9 && ref.weight > 0)
            itens.push({ tipo: c.id === "accessibility" ? "erro" : "aviso", onde: nome, texto: `${c.title}: ${a.title}` });
        }
      }
    }
  }
} finally {
  fechar();
}
relatorio("lighthouse", notas, itens);

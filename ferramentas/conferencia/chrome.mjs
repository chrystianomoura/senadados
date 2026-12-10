// Peças comuns das varreduras no navegador (paginas.mjs e fluxos.mjs): abre um Chrome sem janela, conversa
// com ele pelo protocolo de depuração (sem biblioteca nenhuma) e serve web/out/ com os cabeçalhos do site.
//
// Variáveis: BASE (testa um endereço já no ar, como o do site publicado, em vez de web/out/) e CHROME
// (o padrão é o Chrome do macOS).
import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const aqui = decodeURIComponent(new URL(".", import.meta.url).pathname);
export const RAIZ = path.resolve(aqui, "../..");
export const SAIDA = path.join(RAIZ, "ferramentas/saida/teste");
const CHROME = process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

export const dorme = (ms) => new Promise((r) => setTimeout(r, ms));

export const lerJson = (arquivo) => JSON.parse(fs.readFileSync(path.join(RAIZ, "web/dados", arquivo), "utf8"));

async function responde(url) {
  try {
    await fetch(url);
    return true;
  } catch {
    return false;
  }
}

/** O endereço a testar: o de BASE ou um servidor local de web/out/, ligado só para a varredura. */
export async function servidor() {
  if (process.env.BASE) return { base: process.env.BASE.replace(/\/+$/, ""), fechar() {} };
  const porta = 4300 + (process.pid % 500);
  const processo = spawn(process.execPath, [path.join(aqui, "servir_com_csp.mjs")], {
    env: { ...process.env, PORTA: String(porta) },
    stdio: "ignore",
  });
  const base = `http://localhost:${porta}`;
  for (let i = 0; i < 50; i++) {
    if (await responde(base)) return { base, fechar: () => processo.kill() };
    await dorme(100);
  }
  processo.kill();
  throw new Error("o servidor local não respondeu (rode `npm run build` em web/ antes)");
}

/**
 * Sobe o Chrome numa pasta de perfil nova (sem cookies, extensões ou histórico de ninguém) e espera a porta de
 * depuração. No GitHub o Chrome às vezes não abre (09 e 10/12/2026): em vez de derrubar a rotina, tenta de novo,
 * com um perfil novo a cada vez, e só desiste depois de TENTATIVAS falhas.
 */
const TENTATIVAS = Number(process.env.CHROME_TENTATIVAS ?? 3);
const ESPERA_MS = Number(process.env.CHROME_ESPERA_MS ?? 10000);

export async function abreChrome(executavel = CHROME, tentativas = TENTATIVAS, espera = ESPERA_MS) {
  for (let t = 1; t <= tentativas; t++) {
    const perfil = fs.mkdtempSync(path.join(os.tmpdir(), "senadados-chrome-"));
    const chrome = spawn(executavel, [
      "--headless=new", "--remote-debugging-port=0", `--user-data-dir=${perfil}`,
      "--no-first-run", "--disable-gpu", "about:blank",
    ], { stdio: "ignore" });
    chrome.on("error", () => {}); // executável inexistente: vira "não abriu" abaixo, sem derrubar o processo
    let porta = null;
    for (let i = 0; i < espera / 100 && !porta; i++) {
      await dorme(100);
      try {
        porta = fs.readFileSync(path.join(perfil, "DevToolsActivePort"), "utf8").split("\n")[0];
      } catch {}
      if (!porta && chrome.exitCode !== null) break; // já morreu: não adianta esperar
    }
    if (porta) return { chrome, perfil, porta };
    console.error(`o Chrome não abriu (tentativa ${t} de ${tentativas})`);
    chrome.kill("SIGKILL");
    await dorme(300);
    fs.rmSync(perfil, { recursive: true, force: true });
    if (t < tentativas) await dorme(2000 * t);
  }
  throw new Error("o Chrome não abriu; defina CHROME=/caminho/do/chrome");
}

/** Abre o Chrome e conecta ao protocolo de depuração. */
export async function navegador(base) {
  const { chrome, perfil, porta } = await abreChrome();
  const alvo = await (await fetch(`http://127.0.0.1:${porta}/json/new?about:blank`, { method: "PUT" })).json();
  const ws = new WebSocket(alvo.webSocketDebuggerUrl);
  await new Promise((r) => (ws.onopen = r));

  let id = 0;
  const pendentes = new Map();
  const emAndamento = new Map();
  const origem = new URL(base).origin;
  /** O que o navegador reclamou desde a última limpeza. */
  let ocorrencias = [];
  let carregou = false;
  const anota = (tipo, texto) => ocorrencias.push({ tipo, texto: String(texto).slice(0, 300) });

  const envia = (method, params = {}) =>
    new Promise((resolve, reject) => {
      const n = ++id;
      const relogio = setTimeout(() => reject(new Error(`sem resposta do Chrome: ${method}`)), 30000);
      pendentes.set(n, (d) => {
        clearTimeout(relogio);
        if (d.error) reject(new Error(`${method}: ${d.error.message}`));
        else resolve(d.result);
      });
      ws.send(JSON.stringify({ id: n, method, params }));
    });

  ws.onmessage = (m) => {
    const d = JSON.parse(m.data);
    if (d.id) {
      pendentes.get(d.id)?.(d);
      pendentes.delete(d.id);
      return;
    }
    const p = d.params;
    if (d.method === "Page.loadEventFired") carregou = true;
    if (d.method === "Runtime.exceptionThrown")
      anota("erro", `exceção: ${p.exceptionDetails.exception?.description ?? p.exceptionDetails.text}`);
    if (d.method === "Runtime.consoleAPICalled" && ["error", "warning", "assert"].includes(p.type))
      anota(p.type === "warning" ? "aviso" : "erro", `console: ${p.args.map((a) => a.value ?? a.description).join(" ")}`);
    if (d.method === "Log.entryAdded" && ["error", "warning"].includes(p.entry.level) && p.entry.source !== "network")
      anota(p.entry.level === "error" ? "erro" : "aviso", `${p.entry.source}: ${p.entry.text}`);
    if (d.method === "Network.requestWillBeSent") {
      const url = p.request.url;
      emAndamento.set(p.requestId, url);
      if (/^https?:/.test(url) && new URL(url).origin !== origem) anota("erro", `pedido a outro endereço: ${url}`);
    }
    if (d.method === "Network.responseReceived" && p.response.status >= 400)
      anota("erro", `resposta ${p.response.status}: ${p.response.url}`);
    if (d.method === "Network.loadingFinished") emAndamento.delete(p.requestId);
    if (d.method === "Network.loadingFailed") {
      const url = emAndamento.get(p.requestId);
      emAndamento.delete(p.requestId);
      // um pedido cancelado é o navegador desistindo ao trocar de página
      if (!p.canceled && url && new URL(url).origin === origem) anota("erro", `falhou (${p.errorText}): ${url}`);
    }
    if (d.method === "Page.javascriptDialogOpening") {
      anota("erro", `a página abriu uma caixa de diálogo: ${p.message}`);
      envia("Page.handleJavaScriptDialog", { accept: false });
    }
  };

  for (const dominio of ["Page", "Runtime", "Log", "Network"]) await envia(`${dominio}.enable`);
  // O endereço do Senado só entraria se uma cópia da foto faltasse: bloqueado para não sobrecarregar o
  // portal, e o pedido aparece no relatório.
  await envia("Network.setBlockedURLs", { urls: ["*://legis.senado.leg.br/*"] });

  const js = async (expressao) => {
    const r = await envia("Runtime.evaluate", { expression: expressao, returnByValue: true, awaitPromise: true });
    if (r.exceptionDetails)
      throw new Error((r.exceptionDetails.exception?.description ?? r.exceptionDetails.text).slice(0, 400));
    return r.result.value;
  };

  const sossego = async () => {
    let calmo = 0;
    for (let i = 0; i < 200 && calmo < 6; i++) {
      await dorme(50);
      calmo = emAndamento.size === 0 ? calmo + 1 : 0;
    }
  };

  return {
    base,
    envia,
    js,
    sossego,
    async tela(largura, altura = largura < 768 ? 740 : 800) {
      const celular = largura < 768;
      await envia("Emulation.setDeviceMetricsOverride", { width: largura, height: altura, deviceScaleFactor: 1, mobile: celular });
      await envia("Emulation.setTouchEmulationEnabled", { enabled: celular });
    },
    async abre(caminho) {
      carregou = false;
      emAndamento.clear();
      await envia("Page.navigate", { url: "about:blank" });
      await dorme(30);
      ocorrencias = [];
      carregou = false;
      await envia("Page.navigate", { url: base + caminho });
      for (let i = 0; i < 300 && !carregou; i++) await dorme(50);
      if (!carregou) anota("erro", "a página não terminou de carregar em 15 s");
      await sossego();
    },
    /** Entrega e esvazia a lista de reclamações do navegador. */
    reclamacoes() {
      const r = ocorrencias;
      ocorrencias = [];
      return r;
    },
    async fecha() {
      ws.close();
      chrome.kill();
      await dorme(300);
      fs.rmSync(perfil, { recursive: true, force: true });
    },
  };
}

/** Grava o relatório e diz o total. `itens` é uma lista de { tipo, onde, texto }. */
export function relatorio(nome, resumo, itens) {
  fs.mkdirSync(SAIDA, { recursive: true });
  const erros = itens.filter((i) => i.tipo === "erro");
  const avisos = itens.filter((i) => i.tipo !== "erro");
  // o mesmo problema em muitas páginas aparece uma vez, com a contagem e exemplos
  const agrupa = (lista) => {
    const grupos = new Map();
    for (const i of lista) grupos.set(i.texto, [...(grupos.get(i.texto) ?? []), i.onde]);
    return [...grupos].sort((a, b) => b[1].length - a[1].length);
  };
  const linhas = (lista, quantos) =>
    agrupa(lista).map(([texto, ondes]) => `- ${texto} (${ondes.length}x; ex.: ${ondes.slice(0, quantos).join(", ")})`);
  const md = [
    `# ${nome}`, "", `Rodado em ${new Date().toLocaleString("pt-BR")}.`, "", ...resumo.map((r) => `- ${r}`), "",
    `## Erros: ${erros.length}`, "", ...linhas(erros, 5), "", `## Avisos: ${avisos.length}`, "", ...linhas(avisos, 3), "",
  ].join("\n");
  const arquivo = path.join(SAIDA, `${nome}.md`);
  fs.writeFileSync(arquivo, md);
  for (const r of resumo) console.log(r);
  console.log(`ERROS: ${erros.length} | AVISOS: ${avisos.length} | relatório: ${path.relative(RAIZ, arquivo)}`);
  for (const l of linhas(erros, 3).slice(0, 25)) console.log(l);
  process.exitCode = erros.length ? 1 : 0;
}

// Serve web/out/ em http://localhost:4173 com a política de conteúdo de web/public/_headers e a página de
// erro 404.html, como o Cloudflare Pages faria, para testar no navegador antes de publicar.
//
// Uso, depois de `npm run build` em web/:  node ferramentas/conferencia/servir_com_csp.mjs
// PORTA muda a porta. Por padrão só este computador alcança o servidor; HOST=0.0.0.0 abre para a rede local
// (para testar num celular de verdade, na mesma rede Wi-Fi).
import http from "node:http"; import fs from "node:fs"; import path from "node:path";
const root = decodeURIComponent(new URL("../../web/out", import.meta.url).pathname);
const csp = fs.readFileSync(path.join(root, "_headers"), "utf8").split("\n").find((l) => l.trim().startsWith("Content-Security-Policy:")).trim().slice("Content-Security-Policy:".length).trim();
const tipos = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2", ".json": "application/json", ".txt": "text/plain", ".svg": "image/svg+xml", ".webp": "image/webp", ".png": "image/png", ".jpg": "image/jpeg", ".ico": "image/x-icon", ".webmanifest": "application/manifest+json" };
const porta = Number(process.env.PORTA ?? 4173);
const host = process.env.HOST ?? "localhost";
http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split("?")[0]); if (p.endsWith("/")) p += "index.html";
  const f = path.join(root, p);
  if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) {
    res.writeHead(404, { "Content-Type": tipos[".html"], "Content-Security-Policy": csp });
    return res.end(fs.readFileSync(path.join(root, "404.html")));
  }
  res.writeHead(200, { "Content-Type": tipos[path.extname(f)] || "application/octet-stream", "Content-Security-Policy": csp });
  fs.createReadStream(f).pipe(res);
}).listen(porta, host, () => console.log(`ok http://${host}:${porta}`));

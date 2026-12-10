// Teste da retentativa na abertura do Chrome: node --test ferramentas/conferencia/chrome.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { abreChrome } from "./chrome.mjs";

const pasta = fs.mkdtempSync(path.join(os.tmpdir(), "chrome-teste-"));
const contador = path.join(pasta, "n");

/** Um "Chrome" falso: falha nas primeiras `falhas` chamadas e depois escreve o DevToolsActivePort. */
function falso(falhas) {
  fs.writeFileSync(contador, "0");
  const f = path.join(pasta, `falso-${falhas}.sh`);
  fs.writeFileSync(f, `#!/bin/sh
n=$(( $(cat "${contador}") + 1 )); echo $n > "${contador}"
if [ $n -le ${falhas} ]; then exit 1; fi
for a in "$@"; do case "$a" in --user-data-dir=*) d="\${a#--user-data-dir=}";; esac; done
printf '9222\\n/devtools/browser/x\\n' > "$d/DevToolsActivePort"
sleep 30
`, { mode: 0o755 });
  return f;
}

test("um erro passageiro é superado na nova tentativa", async () => {
  const r = await abreChrome(falso(1), 3, 1000);
  assert.equal(r.porta, "9222");
  assert.equal(fs.readFileSync(contador, "utf8").trim(), "2");
  r.chrome.kill();
});

test("falha em todas as tentativas continua sendo erro", async () => {
  await assert.rejects(abreChrome(falso(99), 3, 1000), /o Chrome não abriu/);
  assert.equal(fs.readFileSync(contador, "utf8").trim(), "3");
});

test("executável inexistente é erro, sem derrubar o processo", async () => {
  await assert.rejects(abreChrome("/nao/existe", 2, 500), /o Chrome não abriu/);
});

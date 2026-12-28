// node --test agendador/
import assert from "node:assert/strict";
import { test } from "node:test";

import { URL_ROTINA, pedirAtualizacao } from "./agendador.mjs";

test("pede a rotina na main, publicando", async () => {
  const pedidos = [];
  await pedirAtualizacao("chave", async (url, opcoes) => {
    pedidos.push({ url, opcoes });
    return { ok: true, status: 204 };
  });
  assert.equal(pedidos.length, 1);
  assert.equal(pedidos[0].url, URL_ROTINA);
  assert.equal(pedidos[0].opcoes.method, "POST");
  assert.equal(pedidos[0].opcoes.headers.Authorization, "Bearer chave");
  assert.deepEqual(JSON.parse(pedidos[0].opcoes.body), { ref: "main", inputs: { publicar: "true" } });
});

test("falha alto quando o GitHub recusa", async () => {
  await assert.rejects(pedirAtualizacao("chave", async () => ({ ok: false, status: 401 })), /HTTP 401/);
});

test("sem chave, nem tenta", async () => {
  await assert.rejects(pedirAtualizacao("", async () => assert.fail("não devia pedir")), /GITHUB_TOKEN/);
});

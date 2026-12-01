import { describe, expect, it } from "vitest";

import { chavesDoSite, destinoSemAnterior, mesmaPagina, posicaoDaPagina } from "./historico";

describe("posição da página na visita", () => {
  it("começa em zero na primeira página aberta", () => {
    expect(posicaoDaPagina(undefined, -1)).toBe(0);
  });

  it("uma página nova vem depois da anterior", () => {
    expect(posicaoDaPagina(undefined, 0)).toBe(1);
    expect(posicaoDaPagina(null, 4)).toBe(5);
  });

  it("ao voltar, avançar ou recarregar, vale a posição guardada", () => {
    expect(posicaoDaPagina(0, 3)).toBe(0);
    expect(posicaoDaPagina(2, -1)).toBe(2);
  });

  it("ignora um valor guardado que não faz sentido", () => {
    expect(posicaoDaPagina(-1, 1)).toBe(2);
    expect(posicaoDaPagina("3", 1)).toBe(2);
    expect(posicaoDaPagina(1.5, 1)).toBe(2);
  });
});

describe("chaves do site no histórico", () => {
  it("deixa de fora as do Next.js", () => {
    expect(chavesDoSite({ __NA: true, __PRIVATE_NEXTJS_INTERNALS_TREE: [], posicao: 1, volta: null })).toEqual({
      posicao: 1,
      volta: null,
    });
    expect(chavesDoSite(null)).toEqual({});
  });
});

describe("mesma página", () => {
  it("compara sem a barra do fim", () => {
    expect(mesmaPagina("/senador/ana", "/senador/ana/")).toBe(true);
    expect(mesmaPagina("/", "/")).toBe(true);
    expect(mesmaPagina("/senador/ana/", "/senador/ana/2025/")).toBe(false);
    expect(mesmaPagina(undefined, "/")).toBe(false);
  });
});

describe("sem página anterior", () => {
  it("da comparação, vai ao perfil do senador da esquerda", () => {
    expect(destinoSemAnterior("/comparar/", "?a=alan-rick&b=cleitinho")).toBe("/senador/alan-rick/");
  });

  it("de outra página, ou com um endereço estranho, vai à inicial", () => {
    expect(destinoSemAnterior("/senador/alan-rick/", "?a=cleitinho")).toBe("/");
    expect(destinoSemAnterior("/comparar/", "")).toBe("/");
    expect(destinoSemAnterior("/comparar/", "?a=../fora")).toBe("/");
  });
});

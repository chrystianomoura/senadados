import { describe, expect, it } from "vitest";

import { comOrigem, lerOrigemPerfil, voltaPara, type Destino } from "./volta";

const destinos: Destino[] = [{ slug: "alan-rick", nome: "Alan Rick", anoPadrao: 2026, anos: [2026, 2025] }];

describe("origem no endereço", () => {
  it("lê o senador e o ano de onde a pessoa veio", () => {
    expect(lerOrigemPerfil("?de=alan-rick")).toEqual({ slug: "alan-rick", ano: null });
    expect(lerOrigemPerfil("?de=alan-rick&ano=2025")).toEqual({ slug: "alan-rick", ano: 2025 });
    expect(lerOrigemPerfil("?de=alan-rick&ano=abc")).toEqual({ slug: "alan-rick", ano: null });
    expect(lerOrigemPerfil("")).toBeNull();
    expect(lerOrigemPerfil("?ano=2025")).toBeNull();
  });

  it("leva a origem junto para a página ao lado", () => {
    expect(comOrigem("/verificacoes/", { slug: "alan-rick", ano: 2025 })).toBe("/verificacoes/?de=alan-rick&ano=2025");
    expect(comOrigem("/verificacoes/", { slug: "alan-rick", ano: null })).toBe("/verificacoes/?de=alan-rick");
    expect(comOrigem("/verificacoes/", null)).toBe("/verificacoes/");
  });
});

describe("botão Voltar", () => {
  it("volta ao perfil, no ano em que a pessoa estava", () => {
    expect(voltaPara({ slug: "alan-rick", ano: null }, destinos)).toEqual({
      href: "/senador/alan-rick/",
      texto: "Voltar ao perfil",
      descricao: "Voltar ao perfil de Alan Rick",
    });
    expect(voltaPara({ slug: "alan-rick", ano: 2025 }, destinos).href).toBe("/senador/alan-rick/2025/");
  });

  it("usa o ano padrão quando o pedido não existe no perfil", () => {
    expect(voltaPara({ slug: "alan-rick", ano: 2019 }, destinos).href).toBe("/senador/alan-rick/");
  });

  it("volta ao início sem origem ou com um senador que não está no site", () => {
    for (const origem of [null, { slug: "fulano", ano: null }, { slug: "../fora", ano: null }]) {
      expect(voltaPara(origem, destinos)).toEqual({
        href: "/",
        texto: "Voltar ao início",
        descricao: "Voltar à página inicial",
      });
    }
  });
});

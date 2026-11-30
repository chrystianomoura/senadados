import { describe, expect, it } from "vitest";

import { anoDaComparacao, guias, lerOrigem, linkDeVolta, resumir, textoFatia } from "./comparar";
import { NBSP } from "./formato";
import type { Perfil } from "./types";

// Perfis inventados, só com o que a comparação lê.
function perfil(nome: string, extra: Partial<Perfil> = {}): Perfil {
  return {
    codigo: 1, slug: nome.toLowerCase(), nome, tipo: "Titular", uf: "AC", partido: "X",
    quem_e: null, salario: null, cota: null, fornecedores: null, equipe: null, contato: null, moradia: null,
    ...extra,
  };
}

const cota = (total: number, categoria = "Locomoção, hospedagem e alimentação") => ({
  anos: [{
    ano: 2026, parcial: true, total_centavos: total,
    meses: [{ mes: 1, total_centavos: total / 2 }, { mes: 2, total_centavos: total / 2 }],
    categorias: [{ nome: categoria, nome_oficial: categoria, total_centavos: total }],
    maior_mes: { mes: 1, total_centavos: total / 2 },
  }],
});

const ANA = perfil("ANA", {
  salario: { ano: 2026, mes: 10, basica_centavos: 4636619, liquida_centavos: 3310000 },
  cota: cota(23_800_000),
  fornecedores: { anos: [{ ano: 2026, empresas: [], total_empresas: 41, agrupados: [] }] },
  equipe: { ano: 2026, pessoas: 18 },
  moradia: { anos: [{ ano: 2026, meses: [{ mes: "2026-01", auxilio_moradia: false, imovel_funcional: true }] }] },
});
const BRUNO = perfil("BRUNO", {
  salario: { ano: 2026, mes: 10, basica_centavos: 4636619, liquida_centavos: 2985000 },
  cota: cota(30_100_000, "Passagens dentro do Brasil"),
  fornecedores: { anos: [{ ano: 2026, empresas: [], total_empresas: 63, agrupados: [] }] },
  equipe: { ano: 2026, pessoas: 22 },
  moradia: { anos: [{ ano: 2026, meses: [{ mes: "2026-01", auxilio_moradia: true, imovel_funcional: false }] }] },
});

describe("comparação de dois senadores", () => {
  const g = guias(resumir(ANA, 2026), resumir(BRUNO, 2026), 2026);

  it("traz as seis guias do perfil, na ordem", () => {
    expect(g.map((x) => x.id)).toEqual(["salario", "verba", "categorias", "fornecedores", "equipe", "moradia"]);
  });

  it("diz quem tem mais, em palavras neutras", () => {
    const verba = g.find((x) => x.id === "verba")!;
    expect(verba.frase).toContain("Bruno usou");
    expect(verba.frase).toContain("a mais da verba");
    expect(verba.diferenca).toBe(`R$${NBSP}63${NBSP}mil`);
    expect(g.find((x) => x.id === "equipe")!.diferenca).toBe("4 pessoas");
    expect(JSON.stringify(g)).not.toMatch(/gastou|suspeit|irregular/i);
  });

  it("diz que o salário-base é igual quando é", () => {
    const sal = g.find((x) => x.id === "salario")!;
    expect(sal.frase).toContain(`Depois dos descontos, Ana recebe R$${NBSP}3.250,00 a mais que Bruno.`);
    expect(sal.frase).toContain("O salário-base é o mesmo para os dois");
  });

  it("mostra o salário-base em linha própria, sem juntar com um separador", () => {
    expect(g.find((x) => x.id === "salario")!.a).toMatchObject({
      sub: "depois dos descontos, em outubro",
      extra: `Salário-base: R$${NBSP}46.366,19`,
    });
  });

  it("diz quem tem o número maior, só onde o número é comparável", () => {
    const maior = Object.fromEntries(g.map((x) => [x.id, x.maior]));
    expect(maior).toEqual({
      salario: "a", verba: "b", categorias: null, fornecedores: "b", equipe: "b", moradia: null,
    });
  });

  it("compara categorias diferentes sem calcular diferença", () => {
    const cat = g.find((x) => x.id === "categorias")!;
    expect(cat.diferenca).toBeNull();
    expect(cat.frase).toContain("A categoria em que Ana mais usou a verba foi Locomoção");
  });

  it("empate não destaca ninguém", () => {
    const igual = guias(resumir(ANA, 2026), resumir({ ...ANA, nome: "ANA2", slug: "ana2" }, 2026), 2026);
    for (const guia of igual.filter((x) => ["salario", "verba", "fornecedores", "equipe"].includes(x.id))) {
      expect(guia.maior).toBeNull();
      expect(guia.diferenca).toBeNull();
      expect(guia.frase).toMatch(/mesmo|Os dois/);
    }
  });

  it("guarda o mês a mês e o maior mês só com dois meses ou mais", () => {
    expect(resumir(ANA, 2026).verba?.meses).toHaveLength(2);
    expect(resumir(ANA, 2026).verba?.maiorMes).toEqual({ mes: 1, total_centavos: 11_900_000 });
    const umMes = perfil("DUDA", { cota: { anos: [{ ...cota(100_000).anos[0], meses: [{ mes: 3, total_centavos: 100_000 }] }] } });
    expect(resumir(umMes, 2026).verba?.maiorMes).toBeNull();
  });

  it("calcula a fatia de cada categoria sobre o total do próprio senador", () => {
    expect(resumir(ANA, 2026).verba?.categorias[0]).toMatchObject({ nome: "Locomoção, hospedagem e alimentação", pct: 100 });
  });

  it("não compara o que um dos dois não tem: mostra 'sem dado' e não estima", () => {
    const sem = guias(resumir(ANA, 2026), resumir(perfil("CARLA"), 2026), 2026);
    for (const guia of sem) {
      expect(guia.b).toBeNull();
      expect(guia.diferenca).toBeNull();
      expect(guia.frase).toContain("Não há informação comprovada sobre Carla");
    }
  });

  it("ignora dado de outro ano", () => {
    expect(resumir(ANA, 2025).salario).toBeNull();
    expect(resumir(ANA, 2025).equipe).toBeNull();
  });

  it("resume a moradia", () => {
    expect(resumir(ANA, 2026).moradia).toEqual({ texto: "Imóvel funcional", imovel: 1, auxilio: 0, usados: 1, meses: 1 });
    expect(resumir(BRUNO, 2026).moradia?.texto).toBe("Auxílio-moradia");
  });
});

describe("concordância de número", () => {
  const um = perfil("JOANA", {
    fornecedores: { anos: [{ ano: 2026, empresas: [], total_empresas: 1, agrupados: [] }] },
    moradia: { anos: [{ ano: 2026, meses: [{ mes: "2026-01", auxilio_moradia: false, imovel_funcional: true }] }] },
  });
  const g = guias(resumir(um, 2026), resumir(ANA, 2026), 2026);
  const guia = (id: string) => g.find((x) => x.id === id)!;

  it("uma empresa 'teve', várias 'tiveram'", () => {
    expect(guia("fornecedores").a).toMatchObject({ principal: "1 empresa", sub: "teve notas reembolsadas" });
    expect(guia("fornecedores").b?.sub).toBe("tiveram notas reembolsadas");
  });

  it("moradia com um mês só fala em 'mês'", () => {
    expect(guia("moradia").a?.sub).toBe("Usou no mês");
    expect(guia("moradia").frase).toBe("Os dois usaram imóvel funcional em 1 mês.");
  });
});

describe("linguagem das frases", () => {
  const g = guias(resumir(ANA, 2026), resumir(BRUNO, 2026), 2026);
  const frase = (id: string) => g.find((x) => x.id === id)!.frase;

  it("cita os dois nomes e usa as palavras do perfil", () => {
    expect(frase("verba")).toBe(`Em 2026, Bruno usou R$${NBSP}63${NBSP}mil a mais da verba do mandato que Ana.`);
    expect(frase("fornecedores")).toBe("Ana teve notas reembolsadas de 41 empresas, e Bruno, de 63 empresas.");
    expect(frase("equipe")).toBe("O gabinete de Bruno tem 4 pessoas a mais que o de Ana.");
    expect(g.find((x) => x.id === "equipe")!.titulo).toBe("Quantas pessoas trabalham no gabinete?");
  });

  it("quando os meses são diferentes, diz quais são, em uma frase", () => {
    const umMes = perfil("RAUL", {
      cota: { anos: [{ ...cota(1_000_000).anos[0], meses: [{ mes: 3, total_centavos: 1_000_000 }] }] },
    });
    expect(guias(resumir(ANA, 2026), resumir(umMes, 2026), 2026).find((x) => x.id === "verba")!.frase).toBe(
      `Em 2026, Ana usou R$${NBSP}228${NBSP}mil a mais da verba do mandato que Raul.` +
        " Repare que os meses não são os mesmos: as notas de Ana vão de janeiro a fevereiro, e as de Raul são só de março.",
    );
  });

  it("diz a média como o perfil diz", () => {
    expect(g.find((x) => x.id === "verba")!.a?.sub).toBe(
      `Média de R$${NBSP}119${NBSP}mil por mês, de janeiro a fevereiro`,
    );
  });

  it("conta os meses de cada benefício de moradia", () => {
    const mes = (m: string, auxilio: boolean, imovel: boolean) => ({
      mes: `2026-${m}`, auxilio_moradia: auxilio, imovel_funcional: imovel,
    });
    const dois = perfil("LIA", {
      moradia: { anos: [{ ano: 2026, meses: [mes("01", false, true), mes("02", true, false), mes("03", true, false)] }] },
    });
    const nada = perfil("NINO", { moradia: { anos: [{ ano: 2026, meses: [] }] } });
    const m = guias(resumir(dois, 2026), resumir(nada, 2026), 2026).find((x) => x.id === "moradia")!;
    expect(m.frase).toBe(
      "Lia usou imóvel funcional em 1 de 3 meses e auxílio-moradia em 2 de 3 meses. Nino não usou nenhum benefício de moradia.",
    );
    expect(m.b?.sub).toBe("em nenhum mês do ano");
    expect(m.diferenca).toBe("3 meses de uso");
  });

  it("não repete a frase quando os dois têm o mesmo uso de moradia", () => {
    const nada = (nome: string) => perfil(nome, { moradia: { anos: [{ ano: 2026, meses: [] }] } });
    const moradia = (a: Perfil, b: Perfil) =>
      guias(resumir(a, 2026), resumir(b, 2026), 2026).find((x) => x.id === "moradia")!.frase;
    expect(moradia(nada("PIO"), nada("QUIM"))).toBe("Nenhum dos dois usou benefício de moradia.");
    expect(moradia(ANA, { ...ANA, nome: "ANA2" })).toBe("Os dois usaram imóvel funcional em 1 mês.");
  });

  it("compara categorias diferentes em duas frases claras", () => {
    expect(frase("categorias")).toBe(
      "A categoria em que Ana mais usou a verba foi Locomoção, hospedagem e alimentação (100% do total). " +
        "Já Bruno usou mais em Passagens dentro do Brasil (100% do total).",
    );
  });

  it("fala em nenhuma empresa quando não há", () => {
    const zero = perfil("OTO", { fornecedores: { anos: [{ ano: 2026, empresas: [], total_empresas: 0, agrupados: [] }] } });
    const f = guias(resumir(zero, 2026), resumir(ANA, 2026), 2026).find((x) => x.id === "fornecedores")!;
    expect(f.frase).toBe("Oto teve notas reembolsadas de nenhuma empresa, e Ana, de 41 empresas.");
  });
});

describe("texto da categoria", () => {
  it("diz que não há nota quando o senador não usou a categoria", () => {
    expect(textoFatia(undefined)).toBe("nenhuma nota");
  });

  it("não chama de 0% um valor que existe", () => {
    expect(textoFatia({ total: 200_000, pct: 0 })).toBe(`menos de 1% · R$${NBSP}2${NBSP}mil`);
    expect(textoFatia({ total: 3_500_000, pct: 9 })).toBe(`9% · R$${NBSP}35${NBSP}mil`);
  });
});

describe("voltar ao perfil", () => {
  const comDoisAnos = perfil("ANA", { cota: { anos: [2025, 2026].map((ano) => ({ ...cota(1_000_000).anos[0], ano })) } });
  const resumos = { 2025: [resumir(comDoisAnos, 2025, 2026)], 2026: [resumir(comDoisAnos, 2026, 2026)] };
  const volta = (busca: string) => linkDeVolta(lerOrigem(busca, 2026), resumos, 2026);

  it("só existe para quem veio de um perfil", () => {
    expect(volta("?a=ana&b=bruno")).toBeNull();
    expect(volta("?de=perfil")).toBeNull();
  });

  it("diz o nome e leva ao perfil", () => {
    expect(volta("?a=ana&de=perfil")).toEqual({ nome: "Ana", href: "/senador/ana/" });
  });

  it("volta ao mesmo ano em que a pessoa estava", () => {
    expect(volta("?a=ana&ano=2025&de=perfil")?.href).toBe("/senador/ana/2025/");
    expect(volta("?a=ana&ano=1999&de=perfil")?.href).toBe("/senador/ana/");
  });

  it("não cria link para um senador que não está na lista", () => {
    expect(volta("?a=ninguem&de=perfil")).toBeNull();
  });
});

describe("comparação no ano anterior", () => {
  const moradia = (...anos: number[]) => ({
    anos: anos.map((ano) => ({ ano, meses: [{ mes: `${ano}-01`, auxilio_moradia: false, imovel_funcional: true }] })),
  });
  // Verba de `meses` meses em cada ano pedido.
  const verbas = (...anos: [number, number][]) => ({
    anos: anos.map(([ano, meses]) => ({
      ...cota(1_000_000).anos[0], ano,
      meses: Array.from({ length: meses }, (_, i) => ({ mes: i + 1, total_centavos: 1 })),
    })),
  });
  const ELIS = perfil("ELIS", { ...ANA, nome: "ELIS", slug: "elis", cota: verbas([2025, 12], [2026, 11]), moradia: moradia(2025, 2026) });
  const FABIO = perfil("FABIO", { ...BRUNO, nome: "FABIO", slug: "fabio", cota: verbas([2025, 12], [2026, 11]), moradia: moradia(2025, 2026) });
  const em2025 = (p: Perfil) => resumir(p, 2025, 2026);

  it("não mostra salário nem gabinete, que só valem no ano dos dados", () => {
    const g = guias(em2025(ELIS), em2025(FABIO), 2025, 2026);
    expect(g.map((x) => x.id)).toEqual(["verba", "categorias", "fornecedores", "moradia"]);
    expect(g.find((x) => x.id === "verba")!.frase).not.toContain("Não há informação");
  });

  it("mostra o salário no ano anterior quando a folha é desse ano (começo do ano)", () => {
    const g = guias(resumir(ELIS, 2026, 2027), resumir(FABIO, 2026, 2027), 2026, 2027);
    expect(g.map((x) => x.id)).toContain("salario");
  });

  it("quem não tem a verba do ano anterior fica sem dado, inclusive na moradia", () => {
    const SEM = perfil("GIL", { cota: verbas([2026, 11]), moradia: moradia(2025, 2026) });
    expect(em2025(SEM)).toMatchObject({ temAno: false, verba: null, moradia: null });
    expect(resumir(SEM, 2026, 2026).moradia).not.toBeNull();
  });

  it("abre o ano dos dados quando é o que o perfil dos dois abre", () => {
    expect(anoDaComparacao(resumir(ELIS, 2026), resumir(FABIO, 2026), 2026)).toBe(2026);
  });

  it("abre o ano anterior, para os dois, se um deles ainda tem um mês só no ano atual", () => {
    const NOVO = perfil("HUGO", { cota: verbas([2025, 12], [2026, 1]) });
    expect(anoDaComparacao(resumir(ELIS, 2026), resumir(NOVO, 2026), 2026)).toBe(2025);
  });

  it("não volta um ano por causa de quem só tem o ano atual", () => {
    const SO_ATUAL = perfil("IARA", { cota: verbas([2026, 1]) });
    expect(anoDaComparacao(resumir(ELIS, 2026), resumir(SO_ATUAL, 2026), 2026)).toBe(2026);
  });
});

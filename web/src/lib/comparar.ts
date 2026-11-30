// Comparação de dois senadores (D021, D050): funções puras que resumem o perfil de um ano e montam, guia a
// guia, o que a tela mostra. Só usa dado provado: o que um dos dois não tem vira "sem informação" e nunca é
// estimado (D025). Sem julgamento: a frase diz "a mais", nunca "gastou demais" (D010). Linguagem simples e com
// as mesmas palavras do perfil do senador, para as duas páginas conversarem (D050).
import { anoPadrao, anosDisponiveis, enderecoDoAno } from "./anos";
import { distinguirPorCnpj, nomeMes, percentual, periodo, reais, reaisMil, tituloNome, usoTexto } from "./formato";
import type { MesTotal, Perfil } from "./types";

export interface Resumo {
  codigo: number;
  slug: string;
  nome: string;
  uf: string;
  partido: string;
  foto_url: string | null;
  /** O ano que o perfil deste senador abre (D048). */
  anoPadrao: number;
  /** O perfil dele tem este ano. Sem isso, nada deste ano aparece. */
  temAno: boolean;
  salario: { base: number; liquida: number; mes: number } | null;
  verba: {
    total: number;
    media: number;
    periodo: string;
    meses: MesTotal[];
    /** Só quando há dois meses ou mais: com um só, "o maior" não diz nada (D030). */
    maiorMes: MesTotal | null;
    categorias: { nome: string; total: number; pct: number }[];
  } | null;
  empresas: number | null;
  /** As três empresas que mais receberam (nome como o Senado publica). */
  maioresEmpresas: { cnpj: string; nome: string; total: number; detalhe?: string }[];
  equipe: number | null;
  moradia: { texto: string; imovel: number; auxilio: number; usados: number; meses: number } | null;
}

export interface Lado {
  principal: string;
  sub: string;
  /** Uma segunda informação, em linha própria. */
  extra?: string;
  /** Número para a barra, na mesma escala do outro senador. `null` quando não há barra. */
  num: number | null;
}

export interface Guia {
  id: "salario" | "verba" | "categorias" | "fornecedores" | "equipe" | "moradia";
  titulo: string;
  a: Lado | null;
  b: Lado | null;
  /** Quem tem o número maior. `null` quando empata, não há como medir ou os dois são de tipos diferentes. */
  maior: "a" | "b" | null;
  /** "R$ 63 mil", "4 pessoas"... ou `null` quando não há como medir a diferença. */
  diferenca: string | null;
  frase: string;
}

const plural = (n: number, um: string, varios: string) => `${n} ${n === 1 ? um : varios}`;
const empresas = (n: number) => (n === 0 ? "nenhuma empresa" : plural(n, "empresa", "empresas"));

/**
 * O que a comparação precisa de um perfil, para um ano. Dado que não vale para o ano fica `null`.
 *
 * Vale a mesma regra do perfil (D048): o ano anterior só existe para quem tem a verba dele comprovada.
 * Sem isso, quem talvez nem estivesse no mandato apareceria como "não usou" a moradia.
 */
export function resumir(p: Perfil, ano: number, anoDosDados: number = ano): Resumo {
  const temAno = anosDisponiveis(p, anoDosDados).includes(ano);
  const cota = p.cota?.anos.find((a) => a.ano === ano) ?? null;
  const meses = cota?.meses.map((m) => m.mes) ?? [];
  const nMeses = meses.length ? Math.max(...meses) - Math.min(...meses) + 1 : 1;
  const m = temAno ? (p.moradia?.anos.find((a) => a.ano === ano) ?? null) : null;
  const imovel = m?.meses.filter((x) => x.imovel_funcional).length ?? 0;
  const auxilio = m?.meses.filter((x) => x.auxilio_moradia).length ?? 0;
  const forn = p.fornecedores?.anos.find((a) => a.ano === ano) ?? null;
  return {
    codigo: p.codigo,
    slug: p.slug,
    nome: p.nome,
    uf: p.uf,
    partido: p.partido,
    foto_url: p.quem_e?.foto?.url ?? null,
    anoPadrao: anoPadrao(p, anoDosDados),
    temAno,
    salario:
      temAno && p.salario?.ano === ano
        ? { base: p.salario.basica_centavos, liquida: p.salario.liquida_centavos, mes: p.salario.mes }
        : null,
    verba: cota
      ? {
          total: cota.total_centavos,
          media: Math.round(cota.total_centavos / nMeses),
          periodo: periodo(meses),
          meses: cota.meses,
          maiorMes: cota.meses.length > 1 ? cota.maior_mes : null,
          categorias: cota.categorias.map((c) => ({
            nome: c.nome,
            total: c.total_centavos,
            pct: percentual(c.total_centavos, cota.total_centavos),
          })),
        }
      : null,
    empresas: forn?.total_empresas ?? null,
    maioresEmpresas: distinguirPorCnpj(forn?.empresas ?? [])
      .slice(0, 3)
      .map((e) => ({ cnpj: e.cnpj, nome: e.nome, total: e.total_centavos, detalhe: e.detalhe })),
    equipe: temAno && p.equipe?.ano === ano ? p.equipe.pessoas : null,
    moradia: m
      ? {
          texto:
            imovel > 0 && auxilio > 0
              ? "Imóvel e auxílio"
              : imovel > 0
                ? "Imóvel funcional"
                : auxilio > 0
                  ? "Auxílio-moradia"
                  : "Não usou",
          imovel,
          auxilio,
          usados: m.meses.filter((x) => x.imovel_funcional || x.auxilio_moradia).length,
          meses: m.meses.length,
        }
      : null,
  };
}

interface Textos {
  /** `{dif}` vira a diferença formatada. */
  maisA: string;
  maisB: string;
  igual: string;
}

/** Diferença, frase e quem tem o número maior, numa guia em que os dois têm um número comparável. */
function numerica(
  na: number,
  nb: number,
  formatar: (dif: number) => string,
  t: Textos,
): Pick<Guia, "diferenca" | "frase" | "maior"> {
  const dif = Math.abs(na - nb);
  if (dif === 0) return { diferenca: null, frase: t.igual, maior: null };
  const texto = formatar(dif);
  return na > nb
    ? { diferenca: texto, frase: t.maisA.replace("{dif}", texto), maior: "a" }
    : { diferenca: texto, frase: t.maisB.replace("{dif}", texto), maior: "b" };
}

function semDado(nomeA: string, nomeB: string, temA: boolean, temB: boolean): string {
  if (!temA && !temB) return "Não há informação comprovada sobre nenhum dos dois aqui.";
  const quem = temA ? nomeB : nomeA;
  return `Não há informação comprovada sobre ${quem} aqui, por isso não dá para comparar.`;
}

/**
 * O ano que a comparação abre: o dos dados, quando é o que o perfil dos dois abre; senão o anterior,
 * para os dois (nunca se compara um ano de um com outro ano do outro).
 */
export function anoDaComparacao(a: Resumo, b: Resumo, anoDosDados: number): number {
  return a.anoPadrao === anoDosDados && b.anoPadrao === anoDosDados ? anoDosDados : anoDosDados - 1;
}

/** O texto ao lado da barra de uma categoria. Um valor pequeno não vira "0%". */
export function textoFatia(c?: { total: number; pct: number }): string {
  if (!c) return "nenhuma nota";
  const parte = c.pct === 0 && c.total > 0 ? "menos de 1%" : `${c.pct}%`;
  return `${parte} · ${reaisMil(c.total)}`;
}

/** De qual perfil a pessoa veio. `ano` é `null` quando veio do ano que o perfil abre. */
export interface Origem {
  slug: string;
  ano: number | null;
}

/** Lê a origem no endereço de chegada (`?a=...&de=perfil`). Link compartilhado não tem origem. */
export function lerOrigem(busca: string, anoDosDados: number): Origem | null {
  const p = new URLSearchParams(busca);
  const slug = p.get("a");
  if (p.get("de") !== "perfil" || !slug) return null;
  const ano = Number(p.get("ano"));
  return { slug, ano: ano === anoDosDados || ano === anoDosDados - 1 ? ano : null };
}

/** O link de volta ao perfil de origem, no ano em que a pessoa estava. `null` se não há para onde voltar. */
export function linkDeVolta(
  origem: Origem | null,
  resumos: Record<number, Resumo[]>,
  anoDosDados: number,
): { nome: string; href: string } | null {
  if (!origem) return null;
  const r = resumos[origem.ano ?? anoDosDados]?.find((x) => x.slug === origem.slug);
  if (!r) return null;
  const href =
    origem.ano !== null && r.temAno ? enderecoDoAno(r.slug, origem.ano, r.anoPadrao) : `/senador/${r.slug}/`;
  return { nome: tituloNome(r.nome), href };
}

/**
 * As guias do perfil, lado a lado. Cada uma traz só o que foi provado para os dois. São seis no ano dos
 * dados; no anterior, salário e gabinete saem quando nenhum dos dois os tem, porque valem para um instante.
 */
export function guias(a: Resumo, b: Resumo, ano: number, anoDosDados: number = ano): Guia[] {
  const A = tituloNome(a.nome);
  const B = tituloNome(b.nome);
  const vazio = { diferenca: null, maior: null } as const;

  const salario = (): Guia => {
    const base = { id: "salario", titulo: "Quanto ganha?" } as const;
    const lado = (r: Resumo): Lado | null =>
      r.salario && {
        principal: reais(r.salario.liquida),
        sub: `depois dos descontos, em ${nomeMes(r.salario.mes)}`,
        extra: `Salário-base: ${reais(r.salario.base)}`,
        num: r.salario.liquida,
      };
    if (!a.salario || !b.salario) {
      return { ...base, a: lado(a), b: lado(b), ...vazio, frase: semDado(A, B, !!a.salario, !!b.salario) };
    }
    const n = numerica(a.salario.liquida, b.salario.liquida, reais, {
      maisA: `Depois dos descontos, ${A} recebe {dif} a mais que ${B}.`,
      maisB: `Depois dos descontos, ${B} recebe {dif} a mais que ${A}.`,
      igual: "Depois dos descontos, os dois recebem o mesmo valor.",
    });
    const complemento =
      a.salario.base === b.salario.base
        ? ` O salário-base é o mesmo para os dois: ${reais(a.salario.base)}.`
        : ` O salário-base de ${A} é ${reais(a.salario.base)}, e o de ${B}, ${reais(b.salario.base)}.`;
    return { ...base, a: lado(a), b: lado(b), ...n, frase: n.frase + complemento };
  };

  const verba = (): Guia => {
    const base = { id: "verba", titulo: "Quanto usou da verba do mandato?" } as const;
    const lado = (r: Resumo): Lado | null =>
      r.verba && {
        principal: reaisMil(r.verba.total),
        sub:
          r.verba.meses.length > 1
            ? `Média de ${reaisMil(r.verba.media)} por mês, ${r.verba.periodo}`
            : `Valor registrado ${r.verba.periodo}`,
        num: r.verba.total,
      };
    if (!a.verba || !b.verba) {
      return { ...base, a: lado(a), b: lado(b), ...vazio, frase: semDado(A, B, !!a.verba, !!b.verba) };
    }
    const n = numerica(a.verba.total, b.verba.total, reaisMil, {
      maisA: `Em ${ano}, ${A} usou {dif} a mais da verba do mandato que ${B}.`,
      maisB: `Em ${ano}, ${B} usou {dif} a mais da verba do mandato que ${A}.`,
      igual: `Em ${ano}, os dois usaram o mesmo valor da verba do mandato.`,
    });
    // Quando os totais são de meses diferentes, a frase só diz quais são. A média já aparece em cada lado.
    const cobre = (periodo: string) => (periodo.startsWith("em ") ? `são só de ${periodo.slice(3)}` : `vão ${periodo}`);
    const aviso =
      a.verba.periodo === b.verba.periodo
        ? ""
        : ` Repare que os meses não são os mesmos: as notas de ${A} ${cobre(a.verba.periodo)}, e as de ${B} ${cobre(b.verba.periodo)}.`;
    return { ...base, a: lado(a), b: lado(b), ...n, frase: n.frase + aviso };
  };

  const categorias = (): Guia => {
    const base = { id: "categorias", titulo: "Em que usou a verba?" } as const;
    const lado = (r: Resumo): Lado | null => {
      const maior = r.verba?.categorias[0];
      return maior ? { principal: maior.nome, sub: `${maior.pct}% do total`, num: maior.pct } : null;
    };
    const ma = a.verba?.categorias[0];
    const mb = b.verba?.categorias[0];
    if (!ma || !mb) {
      return { ...base, a: lado(a), b: lado(b), ...vazio, frase: semDado(A, B, !!ma, !!mb) };
    }
    const mesma = ma.nome === mb.nome;
    return {
      ...base,
      a: lado(a),
      b: lado(b),
      maior: null,
      diferenca: null,
      frase: mesma
        ? `A categoria em que os dois mais usaram a verba foi ${ma.nome}: ${ma.pct}% do total de ${A} e ${mb.pct}% do total de ${B}.`
        : `A categoria em que ${A} mais usou a verba foi ${ma.nome} (${ma.pct}% do total). Já ${B} usou mais em ${mb.nome} (${mb.pct}% do total).`,
    };
  };

  const contagem = (
    id: "fornecedores" | "equipe",
    titulo: string,
    na: number | null,
    nb: number | null,
    [um, varios]: [string, string],
    [subUm, subVarios]: [string, string],
    frases: { diferentes: (na: number, nb: number, dif: string) => string; iguais: (n: number) => string },
  ): Guia => {
    const lado = (n: number | null): Lado | null =>
      n !== null ? { principal: plural(n, um, varios), sub: n === 1 ? subUm : subVarios, num: n } : null;
    if (na === null || nb === null) {
      return { id, titulo, a: lado(na), b: lado(nb), ...vazio, frase: semDado(A, B, na !== null, nb !== null) };
    }
    const n = numerica(na, nb, (d) => plural(d, um, varios), { maisA: "", maisB: "", igual: "" });
    const frase = na === nb ? frases.iguais(na) : frases.diferentes(na, nb, n.diferenca!);
    return { id, titulo, a: lado(na), b: lado(nb), ...n, frase };
  };

  const moradia = (): Guia => {
    const base = { id: "moradia", titulo: "Usa moradia do Senado?" } as const;
    const lado = (r: Resumo): Lado | null =>
      r.moradia && {
        principal: r.moradia.texto,
        sub: r.moradia.usados === 0 ? "em nenhum mês do ano" : usoTexto(r.moradia.usados, r.moradia.meses),
        num: r.moradia.usados,
      };
    const quantos = (n: number, total: number) => {
      if (n !== total) return `${n} de ${plural(total, "mês", "meses")}`;
      return total === 1 ? "1 mês" : `todos os ${total} meses`;
    };
    /** "imóvel funcional em todos os 10 meses", ou "" para quem não usou nada. */
    const usos = (m: NonNullable<Resumo["moradia"]>) =>
      [
        m.imovel > 0 ? `imóvel funcional em ${quantos(m.imovel, m.meses)}` : "",
        m.auxilio > 0 ? `auxílio-moradia em ${quantos(m.auxilio, m.meses)}` : "",
      ]
        .filter(Boolean)
        .join(" e ");
    const descreve = (nome: string, uso: string) =>
      uso ? `${nome} usou ${uso}.` : `${nome} não usou nenhum benefício de moradia.`;
    /** Quando os dois têm o mesmo uso, uma frase só, sem repetir. */
    const frase = (ua: string, ub: string) => {
      if (ua !== ub) return `${descreve(A, ua)} ${descreve(B, ub)}`;
      return ua ? `Os dois usaram ${ua}.` : "Nenhum dos dois usou benefício de moradia.";
    };
    if (!a.moradia || !b.moradia) {
      return { ...base, a: lado(a), b: lado(b), ...vazio, frase: semDado(A, B, !!a.moradia, !!b.moradia) };
    }
    const dif = Math.abs(a.moradia.usados - b.moradia.usados);
    return {
      ...base,
      a: lado(a),
      b: lado(b),
      maior: null,
      diferenca: dif === 0 ? null : `${plural(dif, "mês", "meses")} de uso`,
      frase: frase(usos(a.moradia), usos(b.moradia)),
    };
  };

  return [
    salario(),
    verba(),
    categorias(),
    contagem(
      "fornecedores", "Quem vendeu ou prestou serviço?", a.empresas, b.empresas, ["empresa", "empresas"],
      ["teve notas reembolsadas", "tiveram notas reembolsadas"],
      {
        diferentes: (na, nb) => `${A} teve notas reembolsadas de ${empresas(na)}, e ${B}, de ${empresas(nb)}.`,
        iguais: (n) =>
          n === 0
            ? "Nenhum dos dois teve notas reembolsadas de empresas."
            : `Os dois tiveram notas reembolsadas de ${empresas(n)}.`,
      },
    ),
    contagem(
      "equipe", "Quantas pessoas trabalham no gabinete?", a.equipe, b.equipe, ["pessoa", "pessoas"],
      ["trabalha no gabinete, segundo o Senado", "trabalham no gabinete, segundo o Senado"],
      {
        diferentes: (na, nb, dif) =>
          na > nb
            ? `O gabinete de ${A} tem ${dif} a mais que o de ${B}.`
            : `O gabinete de ${B} tem ${dif} a mais que o de ${A}.`,
        iguais: () => "Os dois gabinetes têm o mesmo número de pessoas.",
      },
    ),
    moradia(),
  ].filter((g) => ano === anoDosDados || (g.id !== "salario" && g.id !== "equipe") || g.a || g.b);
}

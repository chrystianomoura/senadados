// A comparação de dois senadores (/comparar/), comparada com os arquivos de dados, sem tolerância.
//
// O fluxos.mjs abre a comparação de cada senador com o seguinte da lista, nos dois anos, e lê o que cada metade
// de cada cartão mostra (o número grande e a linha de baixo). `conferirLado` compara isso com o arquivo do
// senador pelas regras de exibição, escritas de novo aqui a partir do que o site diz fazer (D030, D048, D050), e
// não copiadas de web/src/lib/comparar.ts. Um valor em milhares tem de ser exatamente o arredondado.
//
// Limite: as frases que comparam os dois ("X usou R$ 63 mil a mais que Y") e a pílula da diferença não são
// conferidas aqui; o número de cada lado, de onde elas saem, é.
//
// `mutacoesComparacao` estraga o que foi lido, de vários jeitos, e o fluxos.mjs exige que cada um seja acusado.

const MESES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
const arred = (x) => Math.floor(x + 0.5);
const reais = (c) => {
  const s = Math.abs(c);
  const inteiro = Math.floor(s / 100).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return `${c < 0 ? "-" : ""}R$ ${inteiro},${String(s % 100).padStart(2, "0")}`;
};
const reaisMil = (c) =>
  Math.abs(c) < 100_000 ? reais(c) : `R$ ${arred(c / 100 / 1000).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".")} mil`;
const plural = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;
const periodo = (meses) => {
  if (!meses.length) return "";
  const a = Math.min(...meses), b = Math.max(...meses);
  return a === b ? `em ${MESES[a - 1]}` : `de ${MESES[a - 1]} a ${MESES[b - 1]}`;
};

/** Os anos que o perfil oferece (D048): com a verba provada, e o ano dos dados se houver algum dado de agora. */
function temAno(p, ano, anoDosDados) {
  const comCota = (p.cota?.anos ?? []).map((a) => a.ano);
  const deAgora = Boolean(p.salario || p.equipe || p.contato || p.moradia?.anos.some((a) => a.ano === anoDosDados));
  const anos = [anoDosDados, anoDosDados - 1].filter((x) => comCota.includes(x) || (x === anoDosDados && deAgora));
  return (anos.length ? anos : [anoDosDados]).includes(ano);
}

/** O que cada cartão deve mostrar deste senador neste ano: { id: { v, s } } ou null ("Sem informação"). */
export function esperado(p, ano, anoDosDados) {
  const tem = temAno(p, ano, anoDosDados);
  const cota = p.cota?.anos.find((a) => a.ano === ano) ?? null;
  const forn = p.fornecedores?.anos.find((a) => a.ano === ano) ?? null;
  const out = {};
  const sal = tem && p.salario?.ano === ano ? p.salario : null;
  out.salario = sal && {
    v: reais(sal.liquida_centavos),
    s: `depois dos descontos, em ${MESES[sal.mes - 1]}Salário-base: ${reais(sal.basica_centavos)}`,
  };
  if (cota) {
    const meses = cota.meses.map((m) => m.mes);
    const n = Math.max(...meses) - Math.min(...meses) + 1;
    out.verba = {
      v: reaisMil(cota.total_centavos),
      s: cota.meses.length > 1
        ? `Média de ${reaisMil(arred(cota.total_centavos / n))} por mês, ${periodo(meses)}`
        : `Valor registrado ${periodo(meses)}`,
    };
    const c = cota.categorias[0];
    const pct = cota.total_centavos > 0 ? arred((Math.max(c.total_centavos, 0) / cota.total_centavos) * 100) : 0;
    out.categorias = c ? { v: c.nome, s: `${pct}% do total` } : null;
  } else {
    out.verba = out.categorias = null;
  }
  out.fornecedores = forn && {
    v: plural(forn.total_empresas, "empresa", "empresas"),
    s: forn.total_empresas === 1 ? "teve notas reembolsadas" : "tiveram notas reembolsadas",
  };
  const eq = tem && p.equipe?.ano === ano ? p.equipe : null;
  out.equipe = eq && {
    v: plural(eq.pessoas, "pessoa", "pessoas"),
    s: eq.pessoas === 1 ? "trabalha no gabinete, segundo o Senado" : "trabalham no gabinete, segundo o Senado",
  };
  const m = tem ? (p.moradia?.anos.find((a) => a.ano === ano) ?? null) : null;
  if (m) {
    const imovel = m.meses.filter((x) => x.imovel_funcional).length;
    const auxilio = m.meses.filter((x) => x.auxilio_moradia).length;
    const usados = m.meses.filter((x) => x.imovel_funcional || x.auxilio_moradia).length;
    const total = m.meses.length;
    out.moradia = {
      v: imovel && auxilio ? "Imóvel e auxílio" : imovel ? "Imóvel funcional" : auxilio ? "Auxílio-moradia" : "Não usou",
      s: usados === 0
        ? "em nenhum mês do ano"
        : usados === total
          ? total === 1 ? "Usou no mês" : `Usou em todos os ${total} meses`
          : `Usou em ${usados} de ${total} meses`,
    };
  } else {
    out.moradia = null;
  }
  return out;
}

/** Erros de uma metade da comparação. `lido` = { id: { v, s } } como a tela mostra. */
export function conferirLado(p, ano, anoDosDados, lido) {
  const erros = [];
  const esp = esperado(p, ano, anoDosDados);
  for (const [id, e] of Object.entries(esp)) {
    const l = lido[id];
    // no ano anterior, salário e equipe saem da tela quando nenhum dos dois os tem (D050)
    if (!e) {
      if (l && l.v !== "Sem informação") erros.push(`${id} de ${p.nome} em ${ano} aparece sem dado: "${l.v}"`);
      continue;
    }
    if (!l) { erros.push(`${id} de ${p.nome} em ${ano} sumiu`); continue; }
    if (l.v !== e.v) erros.push(`${id} de ${p.nome} em ${ano}: tela "${l.v}", esperado "${e.v}"`);
    if (l.s !== e.s) erros.push(`${id} de ${p.nome} em ${ano}, linha de baixo: tela "${l.s}", esperado "${e.s}"`);
  }
  return erros;
}

/** Estragos no que a tela mostrou; cada um tem de ser acusado. */
export function mutacoesComparacao() {
  // Só vale estragar um cartão com dado; "Sem informação" (no ano anterior, por exemplo) não muda com o estrago,
  // e a amostra seguinte é usada. Um estrago que não muda o texto também passa para a amostra seguinte.
  const mexe = (id, campo, f) => (l) => {
    if (!l[id] || l[id].v === "Sem informação") return false;
    const antes = l[id][campo];
    l[id][campo] = f(antes);
    if (l[id][campo] === antes) return false;
  };
  const umAMais = (t) => t.replace(/\d+/, (n) => String(Number(n) + 1));
  return [
    ["um centavo no salário", mexe("salario", "v", (t) => t.replace(/(\d)$/, (d) => String((Number(d) + 1) % 10)))],
    ["mês do salário", mexe("salario", "s", (t) => t.replace(/em \S+?Salário/, "em marçoSalário"))],
    ["salário-base", mexe("salario", "s", (t) => t.replace(/(\d)$/, (d) => String((Number(d) + 1) % 10)))],
    ["um milhar na verba", mexe("verba", "v", umAMais)],
    ["média da verba", mexe("verba", "s", umAMais)],
    ["período da verba", mexe("verba", "s", (t) => t.replace(/ a \S+$/, " a dezembro"))],
    ["categoria trocada", mexe("categorias", "v", (t) => `${t}x`)],
    ["percentual da categoria", mexe("categorias", "s", umAMais)],
    ["número de empresas", mexe("fornecedores", "v", umAMais)],
    ["pessoas no gabinete", mexe("equipe", "v", umAMais)],
    ["moradia trocada", mexe("moradia", "v", (t) => (t === "Não usou" ? "Imóvel funcional" : "Não usou"))],
    ["meses de moradia", mexe("moradia", "s", (t) => (/\d/.test(t) ? umAMais(t) : "Usou em 1 de 2 meses"))],
    ["dado que aparece sem existir", (l) => { if (l.salario) return false; l.salario = { v: "R$ 1,00", s: "" }; }],
  ];
}

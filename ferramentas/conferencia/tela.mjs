// O que a página do perfil mostra, comparado com o arquivo de dados, campo a campo e pela regra de exibição.
//
// `lerTela` roda dentro da página e devolve tudo o que o perfil mostra (com as guias fechadas ou abertas, o texto
// está no HTML). `conferirTela` compara isso com o JSON do senador, sem tolerância: um valor mostrado em
// "R$ 431 mil" tem de ser exatamente o arredondado para milhares (menos de R$ 1.000 aparece por inteiro), e um
// valor por inteiro tem de bater no centavo. As regras de exibição foram escritas de novo aqui, a partir do que o
// site diz fazer (D030, D046), e não copiadas de web/src/lib/formato.ts.
//
// Quem usa: paginas.mjs, na primeira largura. `mutacoes` estraga o que foi lido de propósito, de vários jeitos,
// e o paginas.mjs exige que cada um seja acusado (o teste sabe falhar).

/** Roda dentro da página (não pode usar nada de fora): devolve o que o perfil mostra, em texto. */
export function lerTela() {
  const t = (e) => (e?.textContent ?? "").replace(/\s+/g, " ").trim();
  const q = (s, r = document) => r.querySelector(s);
  const qa = (s, r = document) => [...r.querySelectorAll(s)];
  const linha = (id, titulo) => qa(`#${id} .row`).find((r) => t(q("dt", r)) === titulo) ?? null;
  const barras = (id) =>
    qa(`#${id} .hb .r`).map((r) => ({
      nome: t(r.querySelector(".n").childNodes[0]),
      detalhe: t(q(".n small", r)) || null,
      valor: t(r.querySelector(".v").childNodes[0]),
      pct: t(q(".v small", r)),
    }));
  const dd = (id, titulo) => t(q("dd", linha(id, titulo) ?? document.createElement("div"))) || null;
  const contato = linha("q5", "Contato");
  return {
    ficha: Object.fromEntries(qa(".ficha dt").map((d) => [t(d), t(d.nextElementSibling)])),
    resumo: t(q(".sumhead h2")),
    cartoes: Object.fromEntries(
      qa(".sum .sc").map((c) => [t(q(".lb", c)), { n: t(q(".n", c)), s: qa(".s", c).map(t), chips: qa(".chip", c).map(t) }]),
    ),
    q1: { quanto: dd("q1", "Quanto"), resposta: t(q("#q1 .ans")) || null },
    q2: {
      quanto: dd("q2", "Quanto"),
      resposta: t(q("#q2 .ans")) || null,
      grafico: qa("#q2 .mc .b").map((b) => ({ top: b.classList.contains("top"), texto: t(q("em", b)) })),
      rotulos: qa("#q2 .mc .xl span").map(t),
      alerta: t(q("#q2 .note.alert b")) || null,
    },
    q3: { resposta: t(q("#q3 .ans")) || null, barras: barras("q3") },
    q4: {
      quanto: dd("q4", "Quanto"),
      barras: barras("q4"),
      negritos: qa("#q4 .note b").map(t),
      notas: qa("#q4 .src").map(t),
    },
    q5: {
      onde: dd("q5", "Onde fica"),
      contato: contato ? [...q("dd", contato).children].map(t) : null,
    },
    q7: { beneficios: qa("#q7 .ben2 .bn").map(t), periodo: t(q("#q7 .src")) || null },
    datas: qa(".law .meta").map(t),
  };
}

// --- regras de exibição, escritas de novo -------------------------------------------------------------------------
/**
 * Salário, equipe e contato valem agora: aparecem no ano dos dados e, quando a verba dele ainda não tem dois meses,
 * também na página do ano anterior, que é a que abre (D067).
 */
export function mostraDeAgora(p, ano, anoDosDados) {
  const meses = (a) => p.cota?.anos.find((x) => x.ano === a)?.meses.length;
  return ano === anoDosDados || (ano === anoDosDados - 1 && (meses(anoDosDados) ?? 0) < 2 && meses(ano) !== undefined);
}
const MESES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
const nomeMes = (m) => MESES[m - 1];
// O sinal vem antes do "R$" por inteiro ("-R$ 1.600,15") e depois dele em milhares ("R$ -2 mil"): os dois contam.
const MOEDA = /(-?)R\$\s*(-?)([\d.]+(?:,\d+)?)(\s*mil(?!h))?/;
const centavosDe = (s) => Math.round(Number(s.replace(/\./g, "").replace(",", ".")) * 100);
const lerMoeda = (texto) => {
  const m = texto?.match(MOEDA);
  return m ? { sinal: m[1] || m[2] ? -1 : 1, numero: m[3], mil: Boolean(m[4]) } : null;
};
/** Valor mostrado por inteiro ("R$ 46.366,19"): tem de bater no centavo, com o sinal. */
const cheio = (texto, c) => {
  const m = lerMoeda(texto);
  return Boolean(m) && !m.mil && m.sinal * centavosDe(m.numero) === c;
};
/** Valor mostrado em milhares ("R$ 431 mil"), ou por inteiro se for menos de R$ 1.000. */
const emMil = (texto, c) => {
  const m = lerMoeda(texto);
  if (!m) return false;
  if (Math.abs(c) < 100_000) return !m.mil && m.sinal * centavosDe(m.numero) === c;
  return m.mil && m.sinal * Number(m.numero.replace(/\./g, "")) === Math.round(c / 100_000);
};
const milharesDe = (c) => Math.round(c / 100_000);
const percentual = (parte, total) => (total <= 0 ? 0 : Math.round((Math.max(parte, 0) / total) * 100));
const periodoDe = (meses) => {
  const [a, b] = [Math.min(...meses), Math.max(...meses)];
  return a === b ? `em ${nomeMes(a)}` : `de ${nomeMes(a)} a ${nomeMes(b)}`;
};
const usoTexto = (n, total) => (n === 0 ? "Não usou em nenhum mês" : n === total ? (total === 1 ? "Usou no mês" : `Usou em todos os ${total} meses`) : `Usou em ${n} de ${total} meses`);
const usoCurto = (n, total) => (n === 0 ? "não usou" : n === total ? (total === 1 ? "usou no mês" : `usou nos ${total} meses`) : `usou em ${n} de ${total} meses`);
const junta = (t) => (t ?? "").replace(/\s+/g, " ").trim();
const maiuscula = (t) => t.charAt(0).toLocaleUpperCase("pt-BR") + t.slice(1);

/** Compara o que `lerTela` leu com o perfil `p` no ano `ano`. Devolve a lista de diferenças (vazia se tudo bate). */
export function conferirTela(p, ano, v, { dataReferencia, anoDosDados }) {
  const erros = [];
  const erro = (onde, mostrado, esperado) => erros.push(`${onde}: a tela mostra ${JSON.stringify(mostrado)} e o dado pede ${JSON.stringify(esperado)}`);
  const igual = (onde, mostrado, esperado) => {
    if (JSON.stringify(mostrado) !== JSON.stringify(esperado)) erro(onde, mostrado, esperado);
  };
  const valor = (onde, confere, texto, c) => {
    if (!confere(texto, c)) erro(onde, texto, `${c} centavos`);
  };

  const cota = p.cota?.anos.find((a) => a.ano === ano) ?? null;
  const deAgora = mostraDeAgora(p, ano, anoDosDados);
  const salario = p.salario && (deAgora || p.salario.ano === ano) ? p.salario : null;
  const moradia = p.moradia?.anos.find((a) => a.ano === ano) ?? null;
  const forn = p.fornecedores?.anos.find((a) => a.ano === ano) ?? null;
  const contato = deAgora ? p.contato : null;

  // identificação e data
  igual("mandato no cartão", v.ficha.Mandato ?? null, p.quem_e?.mandato ? `${p.quem_e.mandato.inicio} a ${p.quem_e.mandato.fim}` : null);
  const [d, m, a] = [dataReferencia.slice(8, 10), dataReferencia.slice(5, 7), dataReferencia.slice(0, 4)];
  for (const [i, texto] of v.datas.entries())
    if (!texto.startsWith(`Atualizado em ${d}/${m}/${a} `)) erro(`data "Atualizado em" nº ${i + 1}`, texto.slice(0, 40), `${d}/${m}/${a}`);

  // salário
  if (salario) {
    const mes = nomeMes(salario.mes);
    const q1 = v.q1.quanto?.match(/^(R\$ [\d.,]+) de salário-base e (R\$ [\d.,]+) depois dos descontos, em (\S+) de (\d{4})/);
    if (!q1) erro("salário na guia", v.q1.quanto?.slice(0, 80), "o molde de sempre");
    else {
      valor("salário-base na guia", cheio, q1[1], salario.basica_centavos);
      valor("salário depois dos descontos na guia", cheio, q1[2], salario.liquida_centavos);
      igual("mês do salário na guia", [q1[3], q1[4]], [mes, String(salario.ano)]);
    }
    valor("salário no cartão do senador", cheio, v.ficha["Salário"], salario.basica_centavos);
    const c = v.cartoes["Salário por mês"];
    valor("salário no resumo", cheio, c?.n, salario.basica_centavos);
    igual("mês do salário no resumo", c?.s[0], `salário-base de ${mes}${salario.ano === ano ? "" : ` de ${salario.ano}`}.`);
    valor("salário depois dos descontos no resumo", cheio, c?.s[1], salario.liquida_centavos);
    igual("resposta da guia do salário", v.q1.resposta, v.cartoes["Salário por mês"]?.n);
  } else {
    igual("salário sem dado", [v.ficha["Salário"] ?? null, v.cartoes["Salário por mês"] ?? null, v.q1.quanto], [null, null, null]);
  }

  // verba: total, período, média, gráfico, mês de maior uso
  if (cota) {
    const meses = cota.meses.map((x) => x.mes);
    const varios = meses.length > 1;
    const periodo = periodoDe(meses);
    const nMeses = Math.max(...meses) - Math.min(...meses) + 1;
    const media = Math.round(cota.total_centavos / nMeses);
    valor("verba no cartão do senador", emMil, v.ficha[`Verba ${cota.ano}`], cota.total_centavos);
    const c = v.cartoes["Verba do mandato usada"];
    valor("verba no resumo", emMil, c?.n, cota.total_centavos);
    if (varios) {
      const mm = c?.s[0]?.match(/^Média de (-?R\$ -?[\d.,]+(?: mil)?) por mês, (.+)\.$/);
      if (!mm) erro("média no resumo", c?.s[0], "Média de R$ … por mês, …");
      else {
        valor("média mensal no resumo", emMil, mm[1], media);
        igual("período no resumo", mm[2], periodo);
      }
    } else igual("período no resumo", c?.s[0], `Valor registrado ${periodo}.`);
    const q2 = v.q2.quanto?.match(/^(-?R\$ -?[\d.,]+(?: mil)?) (de .+ a .+|em .+) de (\d{4})(?:, uma média de (-?R\$ -?[\d.,]+(?: mil)?) por mês)?\./);
    if (!q2) erro("verba na guia", v.q2.quanto?.slice(0, 80), "o molde de sempre");
    else {
      valor("verba na guia", emMil, q2[1], cota.total_centavos);
      igual("período na guia", [q2[2], q2[3]], [periodo, String(cota.ano)]);
      if (varios) valor("média na guia", emMil, q2[4], media);
      else igual("sem média com um mês só", q2[4] ?? null, null);
    }
    igual("resposta da guia da verba", v.q2.resposta, c?.n);

    igual("quantidade de barras do gráfico", v.q2.grafico.length, cota.meses.length);
    igual("rótulos do gráfico", v.q2.rotulos, cota.meses.map((x) => nomeMes(x.mes).slice(0, 3)));
    for (const [i, x] of cota.meses.entries()) {
      const barra = v.q2.grafico[i];
      igual(`valor do mês ${nomeMes(x.mes)} no gráfico`, Number(barra?.texto.match(/(-?\d[\d.]*)\s*mil/)?.[1].replace(/\./g, "")), milharesDe(x.total_centavos));
      igual(`destaque do mês ${nomeMes(x.mes)} no gráfico`, barra?.top ?? null, varios && x.mes === cota.maior_mes.mes);
    }
    const maior = v.cartoes["Mês de maior uso da verba"];
    if (varios) {
      igual("mês de maior uso no resumo", maior?.n, maiuscula(nomeMes(cota.maior_mes.mes)));
      const mm = maior?.s[0]?.match(/^(-?R\$ -?[\d.,]+(?: mil)?): o maior valor (.+)\.$/);
      if (!mm) erro("valor do mês de maior uso", maior?.s[0], "R$ …: o maior valor …");
      else {
        valor("valor do mês de maior uso", emMil, mm[1], cota.maior_mes.total_centavos);
        igual("período do mês de maior uso", mm[2], periodo);
      }
      const al = v.q2.alerta?.match(/^Mês de maior uso: (\S+) de (\d{4}), (-?R\$ -?[\d.,]+(?: mil)?)\.$/);
      if (!al) erro("aviso do mês de maior uso", v.q2.alerta, "Mês de maior uso: … de …, R$ ….");
      else {
        igual("mês no aviso", [al[1], al[2]], [nomeMes(cota.maior_mes.mes), String(cota.ano)]);
        valor("valor no aviso", emMil, al[3], cota.maior_mes.total_centavos);
      }
    } else igual("mês de maior uso só com dois meses ou mais", [maior ?? null, v.q2.alerta], [null, null]);

    // categorias
    const topo = cota.categorias[0];
    igual("resposta da guia das categorias", v.q3.resposta, `${topo.nome}: ${percentual(topo.total_centavos, Math.max(cota.total_centavos, 1))}%`);
    igual("categorias: nomes e ordem", v.q3.barras.map((b) => b.nome), cota.categorias.map((x) => x.nome));
    for (const [i, x] of cota.categorias.entries()) {
      valor(`valor da categoria ${x.nome}`, emMil, v.q3.barras[i]?.valor, x.total_centavos);
      igual(`percentual da categoria ${x.nome}`, v.q3.barras[i]?.pct, `${percentual(x.total_centavos, cota.total_centavos)}% do total`);
    }
  } else {
    igual("verba sem dado", [v.ficha[`Verba ${ano}`] ?? null, v.cartoes["Verba do mandato usada"] ?? null, v.q2.grafico.length, v.q3.barras.length], [null, null, 0, 0]);
  }

  // fornecedores
  if (forn) {
    const todas = forn.empresas;
    const repetidos = new Map();
    for (const e of todas) repetidos.set(e.nome, (repetidos.get(e.nome) ?? 0) + 1);
    const total = cota?.ano === forn.ano ? cota.total_centavos : todas.reduce((s, e) => s + e.total_centavos, 0);
    if (todas.length > 0) {
      const intro = `Empresas que mais receberam em ${forn.ano}${forn.total_empresas > todas.length ? ` (as ${todas.length} com os maiores valores, de ${forn.total_empresas})` : ""}:`;
      if (!v.q4.quanto?.startsWith(intro)) erro("introdução das empresas", v.q4.quanto?.slice(0, 110), intro);
      igual("empresas: quantidade de linhas", v.q4.barras.length, todas.length);
      for (const [i, e] of todas.entries()) {
        const b = v.q4.barras[i];
        const onde = `empresa ${e.cnpj}`;
        igual(`nome da ${onde}`, b?.nome, junta(e.nome));
        igual(`detalhe do CNPJ da ${onde}`, b?.detalhe ?? null, repetidos.get(e.nome) > 1 ? `Registro (CNPJ) terminado em ${e.cnpj.split("/").pop()}` : null);
        valor(`valor da ${onde}`, emMil, b?.valor, e.total_centavos);
        igual(`percentual da ${onde}`, b?.pct, `${percentual(e.total_centavos, total)}% do total`);
      }
    } else if (!v.q4.quanto?.includes(`Nenhuma empresa recebeu reembolso em ${forn.ano}.`)) erro("sem empresas", v.q4.quanto?.slice(0, 100), `Nenhuma empresa recebeu reembolso em ${forn.ano}.`);
    const pf = forn.agrupados.find((g) => g.tipo === "pessoa_fisica");
    if (pf) {
      igual("pagamentos a pessoas: texto", v.q4.negritos.slice(0, 2), ["Pagamentos a pessoas (não a empresas)", `${pf.qtd_despesas} pagamentos feitos diretamente a pessoas`]);
      valor("pagamentos a pessoas: total", emMil, v.q4.negritos[2], pf.total_centavos);
    } else igual("pagamentos a pessoas sem dado", v.q4.negritos, []);
    const outros = forn.agrupados.filter((g) => g.tipo !== "pessoa_fisica");
    const qtd = outros.reduce((s, g) => s + g.qtd_despesas, 0);
    const soma = outros.reduce((s, g) => s + g.total_centavos, 0);
    const nota = v.q4.notas.find((n) => /não trazem?|não traz/.test(n)) ?? null;
    if (qtd > 0) {
      igual("outros pagamentos: quantidade", nota?.startsWith(qtd === 1 ? "Outro pagamento não traz" : `Outros ${qtd} pagamentos não trazem`), true);
      valor("outros pagamentos: total", emMil, nota?.match(/somando (-?R\$ -?[\d.,]+(?: mil)?)/)?.[1], soma);
    } else igual("outros pagamentos sem dado", nota, null);
  } else igual("fornecedores sem dado", [v.cartoes["Quem vendeu ou prestou serviço"] ?? null, v.q4.barras.length], [null, 0]);

  // gabinete: contato
  const mostraContato = Boolean(contato && (contato.endereco || contato.telefones.length || contato.email));
  igual("endereço do gabinete", v.q5.onde, contato?.endereco ? junta(contato.endereco) : null);
  const esperado = contato && (contato.telefones.length > 0 || contato.email) ? [...contato.telefones.map(junta), ...(contato.email ? [contato.email] : [])] : null;
  igual("telefones e e-mail do gabinete", v.q5.contato, esperado);
  if (!mostraContato) igual("contato sem dado", [v.q5.onde, v.q5.contato], [null, null]);

  // moradia
  if (moradia) {
    const total = moradia.meses.length;
    const imovel = moradia.meses.filter((x) => x.imovel_funcional).length;
    const auxilio = moradia.meses.filter((x) => x.auxilio_moradia).length;
    igual("moradia na guia: benefícios", v.q7.beneficios, [`Imóvel funcional ${usoTexto(imovel, total)}`, `Auxílio-moradia ${usoTexto(auxilio, total)}`]);
    const porMes = moradia.meses.map((x) => Number(x.mes.slice(5)));
    igual("moradia na guia: período", v.q7.periodo, total > 0 ? `Período analisado: ${periodoDe(porMes)} de ${moradia.ano}.` : `O Senado não registra uso de nenhum dos dois em ${moradia.ano}.`);
    igual("moradia no resumo", v.cartoes.Moradia?.chips, [`Imóvel funcional: ${usoCurto(imovel, total)}`, `Auxílio-moradia: ${usoCurto(auxilio, total)}`]);
  } else igual("moradia sem dado", [v.cartoes.Moradia ?? null, v.q7.beneficios.length], [null, 0]);
  return erros;
}

// --- o teste sabe falhar -----------------------------------------------------------------------------------------
const trocaDigito = (s) => s.replace(/\d/, (x) => String((Number(x) + 1) % 10));

/** (nome, função que estraga uma cópia do que foi lido). Cada uma precisa ser acusada por `conferirTela`. */
export function mutacoes() {
  return [
    ["o mandato com um ano a mais", ((v) => { v.ficha.Mandato = trocaDigito(v.ficha.Mandato); })],
    ["a data de atualização mudada", ((v) => { v.datas[0] = v.datas[0].replace(/\d{2}\/\d{2}\/\d{4}/, "01/01/2020"); })],
    ["o salário-base com um dígito trocado", ((v) => { v.ficha["Salário"] = trocaDigito(v.ficha["Salário"]); })],
    ["o salário depois dos descontos mudado no resumo", ((v) => { v.cartoes["Salário por mês"].s[1] = trocaDigito(v.cartoes["Salário por mês"].s[1]); })],
    ["o mês do salário trocado", ((v) => { v.cartoes["Salário por mês"].s[0] = "salário-base de janeiro."; })],
    ["a verba do cartão com um dígito trocado", ((v) => { const k = Object.keys(v.ficha).find((x) => x.startsWith("Verba ")); v.ficha[k] = trocaDigito(v.ficha[k]); })],
    ["a média mensal mudada", ((v) => { v.cartoes["Verba do mandato usada"].s[0] = v.cartoes["Verba do mandato usada"].s[0].replace(/\d+/, (x) => String(Number(x) + 1)); })],
    ["o valor de um mês no gráfico mudado", ((v) => { v.q2.grafico[0].texto = v.q2.grafico[0].texto.replace(/(\d[\d.]*)(?=\s*mil)/, (x) => String(Number(x.replace(/\./g, "")) + 1)); })],
    ["o destaque do maior mês no mês errado", ((v) => { for (const b of v.q2.grafico) b.top = !b.top; })],
    ["o rótulo de um mês do gráfico trocado", ((v) => { v.q2.rotulos[0] = "xyz"; })],
    ["um mês a menos no gráfico", ((v) => { v.q2.grafico.pop(); v.q2.rotulos.pop(); })],
    ["o mês de maior uso trocado no resumo", ((v) => { v.cartoes["Mês de maior uso da verba"].n = "Dezembro"; })],
    ["o valor do maior mês mudado no aviso", ((v) => { v.q2.alerta = v.q2.alerta.replace(/R\$ [\d.,]+/, (x) => trocaDigito(x)); })],
    ["o valor de uma categoria mudado", ((v) => { v.q3.barras[0].valor = trocaDigito(v.q3.barras[0].valor); })],
    ["duas categorias trocadas de lugar", ((v) => { [v.q3.barras[0], v.q3.barras[1]] = [v.q3.barras[1], v.q3.barras[0]]; })],
    ["o percentual de uma categoria mudado", ((v) => { v.q3.barras[0].pct = v.q3.barras[0].pct.replace(/\d+/, (x) => String(Number(x) + 1)); })],
    ["o nome de uma empresa mudado", ((v) => { v.q4.barras[0].nome += "x"; })],
    ["o valor de uma empresa mudado", ((v) => { v.q4.barras[0].valor = trocaDigito(v.q4.barras[0].valor); })],
    ["o percentual de uma empresa mudado", ((v) => { v.q4.barras[0].pct = v.q4.barras[0].pct.replace(/\d+/, (x) => String(Number(x) + 1)); })],
    ["duas empresas trocadas de lugar", ((v) => { [v.q4.barras[0], v.q4.barras[1]] = [v.q4.barras[1], v.q4.barras[0]]; })],
    ["a quantidade de pagamentos a pessoas mudada", ((v) => { v.q4.negritos[1] = trocaDigito(v.q4.negritos[1]); })],
    ["o total de pagamentos a pessoas mudado", ((v) => { v.q4.negritos[2] = trocaDigito(v.q4.negritos[2]); })],
    ["o endereço do gabinete mudado", ((v) => { v.q5.onde += "."; })],
    ["um dígito de um telefone trocado", ((v) => { v.q5.contato[0] = trocaDigito(v.q5.contato[0]); })],
    ["o e-mail mudado", ((v) => { v.q5.contato[v.q5.contato.length - 1] = v.q5.contato[v.q5.contato.length - 1].replace(/\./, ","); })],
    ["um telefone a menos", ((v) => { v.q5.contato.splice(0, 1); })],
    ["o uso da moradia mudado", ((v) => { v.q7.beneficios[0] = v.q7.beneficios[0].replace(/\d+/, (x) => String(Number(x) + 1)); })],
    ["o período da moradia mudado", ((v) => { v.q7.periodo = v.q7.periodo.replace("janeiro", "fevereiro"); })],
  ];
}

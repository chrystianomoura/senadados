// O que a página inicial, "Verificações" e "Sobre os dados" mostram, comparado com os arquivos de dados.
//
// `lerOutras` roda dentro da página e devolve o que ela mostra, em texto. `conferirOutras` compara com
// web/dados/, campo a campo. As regras de exibição (nome com iniciais maiúsculas, "S/Partido" como "Sem Partido",
// o nome de cada conferência, a linha mais recente de cada uma, a frase dos motivos) foram escritas de novo aqui,
// a partir do que o site diz fazer, e não copiadas de web/src/. A comparação de dois senadores é montada no
// navegador a partir da escolha da pessoa e é conferida pelo fluxos.mjs.
//
// Quem usa: paginas.mjs, na primeira largura. `mutacoesOutras` estraga o que foi lido de propósito, e o
// paginas.mjs exige que cada uma seja acusada (o teste sabe falhar).

/** Roda dentro da página (não pode usar nada de fora). */
export function lerOutras() {
  const t = (e) => (e?.textContent ?? "").replace(/\s+/g, " ").trim();
  const qa = (s, r = document) => [...r.querySelectorAll(s)];
  const linhas = (tabela) =>
    tabela ? qa("tbody tr", tabela).map((tr) => [t(tr.querySelector("th")), ...qa("td", tr).map(t)]) : [];
  const [principal, cota] = qa("main table");
  return {
    caminho: location.pathname,
    contagem: t(document.querySelector(".contagem")),
    cartoes: qa(".grade li a").map((a) => ({
      href: a.getAttribute("href"),
      nome: t(a.querySelector(".info b")),
      partido: t(a.querySelector(".selo.partido")),
      uf: t(a.querySelector(".selo.uf")),
      suplente: Boolean(a.querySelector(".selo.sup")),
    })),
    lead: t(document.querySelector("main .lead")),
    tabela: linhas(principal),
    cota: linhas(cota),
    motivos: qa(".motivos li").map(t),
    deOnde: t(document.querySelector("#de-onde + p")),
  };
}

// --- regras de exibição, escritas de novo -------------------------------------------------------------------------
const PARTICULAS = new Set(["de", "da", "do", "das", "dos", "e"]);
const titulo = (nome) =>
  nome
    .toLocaleLowerCase("pt-BR")
    .split(/\s+/)
    .filter(Boolean)
    .map((p, i) => (i > 0 && PARTICULAS.has(p) ? p : p.charAt(0).toLocaleUpperCase("pt-BR") + p.slice(1)))
    .join(" ");
const partido = (sigla) => (sigla.trim().toLowerCase() === "s/partido" ? "Sem Partido" : sigla);
const data = (iso) => `${iso.slice(8, 10)}/${iso.slice(5, 7)}/${iso.slice(0, 4)}`;
const NOMES = {
  cota: "Verba do mandato (cota)",
  salario: "Salário",
  equipe: "Equipe do gabinete",
  moradia: "Moradia",
  contato_endereco: "Endereço do gabinete",
  contato_telefones: "Telefones do gabinete",
  contato_email: "E-mail do gabinete",
  perfil_foto: "Foto do senador",
  perfil_mandato: "Mandato do senador",
};
const nomeDe = (v) => NOMES[v] ?? v;
const senadores = (n) => (n === 1 ? "1 senador" : `${n} senadores`);

function inicio(lido, { lista }) {
  const erros = [];
  if (lido.contagem !== `${lista.length} senadores em exercício`) erros.push(`início: contagem "${lido.contagem}" para ${lista.length}`);
  if (lido.cartoes.length !== lista.length) erros.push(`início: ${lido.cartoes.length} cartões para ${lista.length} senadores`);
  const porEndereco = new Map(lido.cartoes.map((c) => [c.href, c]));
  for (const s of lista) {
    const c = porEndereco.get(`/senador/${s.slug}/`);
    if (!c) { erros.push(`início: falta o cartão de ${s.nome}`); continue; }
    if (c.nome !== titulo(s.nome)) erros.push(`início: nome "${c.nome}" para ${s.nome}`);
    if (c.partido !== partido(s.partido)) erros.push(`início: partido "${c.partido}" para ${s.nome} (${s.partido})`);
    if (c.uf !== s.uf) erros.push(`início: estado "${c.uf}" para ${s.nome} (${s.uf})`);
    if (c.suplente !== (s.tipo !== "Titular")) erros.push(`início: selo de suplente errado para ${s.nome} (${s.tipo})`);
  }
  return erros;
}

function verificacoes(lido, { meta, verif }) {
  const erros = [];
  if (!lido.lead.includes(`com os dados de ${data(meta.data_referencia)}`)) erros.push(`verificações: data da abertura "${lido.lead.slice(0, 160)}"`);
  // a linha mais recente de cada conferência, na ordem fixa da página
  const recente = new Map();
  for (const r of verif.resumo) if (!recente.has(r.verificacao) || r.ano > recente.get(r.verificacao).ano) recente.set(r.verificacao, r);
  const ordem = Object.keys(NOMES);
  const pos = (v) => (ordem.includes(v) ? ordem.indexOf(v) : ordem.length);
  const esperado = [...recente.values()]
    .sort((a, b) => pos(a.verificacao) - pos(b.verificacao))
    .map((r) => [`${nomeDe(r.verificacao)} (${r.ano})`, ...[r.identicos, r.explicados, r.pendentes, r.ocultos].map(String)]);
  if (JSON.stringify(lido.tabela) !== JSON.stringify(esperado))
    erros.push(`verificações: a tabela difere dos dados (tela ${JSON.stringify(lido.tabela).slice(0, 200)})`);
  const cota = verif.resumo
    .filter((r) => r.verificacao === "cota")
    .sort((a, b) => b.ano - a.ano)
    .map((r) => [String(r.ano), String(r.identicos), String(r.explicados), String(r.ocultos)]);
  if (JSON.stringify(lido.cota) !== JSON.stringify(cota)) erros.push(`verificações: a tabela da verba ano a ano difere dos dados`);
  const motivos = [...verif.motivos]
    .sort((a, b) => pos(a.verificacao) - pos(b.verificacao) || b.ano - a.ano)
    .map((m) => {
      const situacao = m.situacao === "pendente" ? (m.qtd === 1 ? "pendente" : "pendentes") : m.qtd === 1 ? "oculto" : "ocultos";
      return `${nomeDe(m.verificacao)}, ${m.ano}: ${senadores(m.qtd)} ${situacao}, porque ${m.motivo}.`;
    });
  if (JSON.stringify(lido.motivos) !== JSON.stringify(motivos))
    erros.push(`verificações: os motivos diferem dos dados (tela ${JSON.stringify(lido.motivos).slice(0, 200)})`);
  return erros;
}

function sobre(lido, { meta }) {
  const [primeiro, ultimo] = meta.anos.split("-");
  const frase = `Os dados desta versão são de ${data(meta.data_referencia)} e cobrem ${primeiro} e ${ultimo}; o ano de ${ultimo} ainda não terminou.`;
  return lido.deOnde.includes(frase) ? [] : [`sobre os dados: esperado "${frase}", tela "${lido.deOnde.slice(0, 160)}"`];
}

/** Erros da página lida contra os dados. `dados` = { meta, lista, verif }. */
export function conferirOutras(lido, dados) {
  if (lido.caminho === "/") return inicio(lido, dados);
  if (lido.caminho === "/verificacoes/") return verificacoes(lido, dados);
  if (lido.caminho === "/sobre-os-dados/") return sobre(lido, dados);
  return [];
}

/** Estragos de propósito no que a tela mostrou; cada um tem de ser acusado. [página, nome, estraga] */
export function mutacoesOutras() {
  return [
    ["/", "um cartão a menos", (l) => { l.cartoes.pop(); }],
    ["/", "nome trocado num cartão", (l) => { l.cartoes[0].nome += "x"; }],
    ["/", "partido trocado", (l) => { l.cartoes[1].partido = "XYZ"; }],
    ["/", "estado trocado", (l) => { l.cartoes[2].uf = "ZZ"; }],
    ["/", "selo de suplente invertido", (l) => { l.cartoes[3].suplente = !l.cartoes[3].suplente; }],
    ["/", "contagem trocada", (l) => { l.contagem = l.contagem.replace(/^\d+/, (n) => String(Number(n) + 1)); }],
    ["/verificacoes/", "um número da tabela", (l) => { l.tabela[0][1] = String(Number(l.tabela[0][1]) + 1); }],
    ["/verificacoes/", "ano da tabela", (l) => { l.tabela[0][0] = l.tabela[0][0].replace(/\d{4}/, "1999"); }],
    ["/verificacoes/", "linha da verba ano a ano", (l) => { l.cota[0][1] = "0"; }],
    ["/verificacoes/", "motivo trocado", (l) => { l.motivos[0] = l.motivos[0].replace(/\d+ senador/, "99 senador"); }],
    ["/verificacoes/", "data da abertura", (l) => { l.lead = l.lead.replace(/\d{2}\/\d{2}\/\d{4}/, "01/01/2020"); }],
    ["/sobre-os-dados/", "data dos dados", (l) => { l.deOnde = l.deOnde.replace(/\d{2}\/\d{2}\/\d{4}/, "01/01/2020"); }],
    ["/sobre-os-dados/", "anos cobertos", (l) => { l.deOnde = l.deOnde.replace(/(\d{4}) e (\d{4})/, "2010 e 2011"); }],
  ];
}

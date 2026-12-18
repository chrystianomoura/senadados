// Lado do site do teste de paridade (formatacao.py): lê uma lista de valores em centavos (JSON, na entrada
// padrão) e escreve, para cada um, o que web/src/lib/formato.ts mostraria. Não conhece nenhuma regra da conferência.
import { milhares, reais, reaisMil } from "../../web/src/lib/formato.ts";

const entrada = JSON.parse(await new Promise((ok) => {
  let s = "";
  process.stdin.on("data", (d) => (s += d)).on("end", () => ok(s));
}));
// O gráfico mensal escreve o número sem formatação (React: String), seguido de "mil" (perguntas.tsx).
console.log(JSON.stringify(entrada.map((c) => ({ c, reais: reais(c), reaisMil: reaisMil(c), grafico: `${String(milhares(c))} mil` }))));

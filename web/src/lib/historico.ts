// Posição de cada página dentro da visita ao site, para a seta de voltar do perfil saber se existe uma
// página anterior aqui mesmo (D055). Zero é a primeira que a pessoa abriu; sem essa conta, voltar poderia
// jogá-la para fora do site.

/**
 * A posição da página que acabou de aparecer: a que o histórico do navegador já guardava (voltar, avançar
 * ou recarregar) ou, numa página nova, a seguinte à anterior. Antes da primeira página, `anterior` é -1.
 */
export function posicaoDaPagina(guardada: unknown, anterior: number): number {
  return typeof guardada === "number" && Number.isInteger(guardada) && guardada >= 0 ? guardada : anterior + 1;
}

/** O que o histórico do navegador guarda do site, sem as chaves internas do Next.js (começam por `__`). */
export function chavesDoSite(estado: unknown): Record<string, unknown> {
  if (!estado || typeof estado !== "object") return {};
  return Object.fromEntries(Object.entries(estado).filter(([chave]) => !chave.startsWith("__")));
}

/** Os dois endereços são da mesma página? A barra do fim não conta. */
export function mesmaPagina(a: unknown, b: string): boolean {
  const limpo = (x: string) => x.replace(/\/+$/, "") || "/";
  return typeof a === "string" && limpo(a) === limpo(b);
}

/**
 * Para onde a seta leva quando não há página anterior no site: da comparação, ao perfil do senador da
 * esquerda; de qualquer outra, à página inicial. Só aceita um endereço no formato dos senadores.
 */
export function destinoSemAnterior(caminho: string, busca: string): string {
  const a = new URLSearchParams(busca).get("a");
  return mesmaPagina(caminho, "/comparar/") && a && /^[a-z0-9-]+$/.test(a) ? `/senador/${a}/` : "/";
}

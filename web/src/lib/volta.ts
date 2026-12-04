// A seta de voltar das páginas "Sobre os dados" e "Verificações" (D052, D055). Quem chegou por um perfil volta a
// ele, no ano em que estava; os demais voltam à página inicial. O perfil avisa de onde a pessoa vem pelo
// endereço (`?de=alan-rick&ano=2025`).
import { enderecoDoAno } from "./anos";

/** O que o botão precisa saber de cada senador (montado no build). */
export interface Destino {
  slug: string;
  nome: string;
  anoPadrao: number;
  anos: number[];
}

export interface OrigemPerfil {
  slug: string;
  ano: number | null;
}

/** Lê a origem no endereço de chegada. Sem `de`, não há origem. */
export function lerOrigemPerfil(busca: string): OrigemPerfil | null {
  const p = new URLSearchParams(busca);
  const slug = p.get("de");
  if (!slug) return null;
  const ano = Number(p.get("ano"));
  return { slug, ano: Number.isInteger(ano) && ano > 0 ? ano : null };
}

/** O endereço de uma página levando junto a origem, se houver. */
export function comOrigem(href: string, origem: OrigemPerfil | null): string {
  if (!origem) return href;
  const p = new URLSearchParams({ de: origem.slug });
  if (origem.ano !== null) p.set("ano", String(origem.ano));
  return `${href}?${p.toString()}`;
}

/**
 * Para onde o botão leva e o que ele diz. Só aceita um senador que está no site: o endereço que veio de fora
 * nunca vira destino por si só.
 */
export function voltaPara(origem: OrigemPerfil | null, destinos: Destino[]) {
  const d = origem ? destinos.find((x) => x.slug === origem.slug) : undefined;
  if (!origem || !d) return { href: "/", texto: "Voltar ao início", descricao: "Voltar à página inicial" };
  const ano = origem.ano !== null && d.anos.includes(origem.ano) ? origem.ano : d.anoPadrao;
  return {
    href: enderecoDoAno(d.slug, ano, d.anoPadrao),
    texto: "Voltar ao perfil",
    descricao: `Voltar ao perfil de ${d.nome}`,
  };
}

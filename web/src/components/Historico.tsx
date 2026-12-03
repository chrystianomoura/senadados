"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";

import { chavesDoSite, destinoSemAnterior, posicaoDaPagina } from "@/lib/historico";

/** A posição da última página vista nesta visita (-1 antes da primeira) e o endereço dela. */
let ultima = -1;
let endereco: string | null = null;

/**
 * Anota no histórico do navegador a posição de cada página e de qual página se veio (D055). Fica no layout
 * e não desenha nada.
 */
export function AnotaHistorico() {
  const caminho = usePathname();
  useEffect(() => {
    const guardadas = chavesDoSite(window.history.state);
    const nova = guardadas.posicao === undefined;
    ultima = posicaoDaPagina(guardadas.posicao, ultima);
    // Leva junto o que já está lá, inclusive as chaves do Next.js: sem elas, voltar a esta página a
    // recarregaria inteira, e a pessoa perderia o ponto em que estava.
    if (nova) window.history.replaceState({ ...window.history.state, posicao: ultima, anterior: endereco }, "");
    endereco = caminho;
  }, [caminho]);
  return null;
}

/**
 * A seta de voltar (D055), no perfil e na comparação: leva à página anterior dentro do site, no ponto em que
 * a pessoa estava.
 * Quem abriu a página direto por um endereço vai à página inicial; na comparação, ao perfil do senador da
 * esquerda.
 */
export function SetaVoltar() {
  const router = useRouter();
  return (
    <Link
      className="seta"
      href="/"
      aria-label="Voltar"
      title="Voltar"
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        const guardada = chavesDoSite(window.history.state).posicao;
        if ((typeof guardada === "number" ? guardada : ultima) > 0) {
          e.preventDefault();
          window.history.back();
          return;
        }
        const destino = destinoSemAnterior(window.location.pathname, window.location.search);
        if (destino !== "/") {
          e.preventDefault();
          router.push(destino);
        }
      }}
    >
      <DesenhoSeta />
    </Link>
  );
}

/** O desenho da seta, o mesmo em todas as páginas que têm volta (D055, D052). */
export function DesenhoSeta() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M19 12H5M11 18l-6-6 6-6" />
    </svg>
  );
}

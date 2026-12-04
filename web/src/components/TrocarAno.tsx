"use client";

import Link from "next/link";
import { useLayoutEffect, useRef } from "react";

import { chavesDoSite } from "@/lib/historico";

/** Onde o título do resumo estava na tela quando a pessoa pediu o outro ano. */
let alturaAntes: number | null = null;
/** O que o site anotou no histórico sobre a página que deu lugar ao outro ano (D055): posição e origem. */
let anotacoes: Record<string, unknown> | null = null;

/**
 * Botão que troca o ano do perfil (D048) sem tirar a pessoa do lugar. Cada ano é uma página, e por padrão a
 * navegação volta ao topo; aqui o resumo reaparece na mesma altura em que estava. A altura é medida pelo
 * título do resumo, e não pela rolagem, porque o cartão acima muda de tamanho de um ano para o outro.
 *
 * O outro ano **substitui** a página no histórico, em vez de somar uma (D055, 03/12/2026): a seta de voltar e
 * o gesto de voltar do aparelho saem do perfil de uma vez. O Next.js grava o histórico de novo ao trocar, sem
 * o que o site anotou ali; as anotações da página substituída voltam logo depois, para a seta saber de onde a
 * pessoa veio.
 */
export function TrocarAno({ href, ano }: { href: string; ano: number }) {
  const link = useRef<HTMLAnchorElement>(null);

  useLayoutEffect(() => {
    if (anotacoes) {
      const guardar = anotacoes;
      anotacoes = null;
      const devolve = () => window.history.replaceState({ ...window.history.state, ...guardar }, "");
      devolve();
      // Se o Next.js gravar o histórico depois deste ponto, as anotações voltam de novo.
      setTimeout(() => {
        if (chavesDoSite(window.history.state).posicao !== guardar.posicao) devolve();
      }, 0);
    }
    const resumo = link.current?.closest(".sumhead");
    if (alturaAntes === null || !resumo) return;
    window.scrollBy({ top: resumo.getBoundingClientRect().top - alturaAntes, behavior: "instant" });
    alturaAntes = null;
  }, []);

  return (
    <Link
      ref={link}
      href={href}
      scroll={false}
      replace
      className="ver-ano"
      onClick={(e) => {
        // Abrir em outra aba (com tecla de atalho) não muda esta página.
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        alturaAntes = e.currentTarget.closest(".sumhead")?.getBoundingClientRect().top ?? null;
        anotacoes = chavesDoSite(window.history.state);
      }}
    >
      Ver os dados de {ano} →
    </Link>
  );
}

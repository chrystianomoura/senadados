"use client";

import Link from "next/link";
import { useLayoutEffect, useRef } from "react";

/** Onde o título do resumo estava na tela quando a pessoa pediu o outro ano. */
let alturaAntes: number | null = null;

/**
 * Botão que troca o ano do perfil (D048) sem tirar a pessoa do lugar. Cada ano é uma página, e por padrão a
 * navegação volta ao topo; aqui o resumo reaparece na mesma altura em que estava. A altura é medida pelo
 * título do resumo, e não pela rolagem, porque o cartão acima muda de tamanho de um ano para o outro.
 */
export function TrocarAno({ href, ano }: { href: string; ano: number }) {
  const link = useRef<HTMLAnchorElement>(null);

  useLayoutEffect(() => {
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
      className="ver-ano"
      onClick={(e) => {
        // Abrir em outra aba (com tecla de atalho) não muda esta página.
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        alturaAntes = e.currentTarget.closest(".sumhead")?.getBoundingClientRect().top ?? null;
      }}
    >
      Ver os dados de {ano} →
    </Link>
  );
}

import type { Metadata } from "next";

/** Endereço do site publicado (D003): os links de compartilhamento precisam do endereço completo. */
export const SITE = "https://senadados.pages.dev";

// A imagem que aparece ao compartilhar um link (WhatsApp, redes, e-mail), a mesma para todo o site (D062).
// Gerada por ferramentas/marca/gerar_compartilhamento.mjs.
const IMAGEM = {
  url: "/compartilhamento.png",
  width: 1200,
  height: 630,
  alt: "senadados: o que o Senado publica sobre cada senador, de forma simples.",
};

/**
 * Título, descrição e o cartão de compartilhamento de uma página. `titulo` nulo é a página inicial. O título do
 * cartão é o mesmo da aba ("Nome · Senadados"): o Next.js não o copia sozinho para o cartão.
 */
export function compartilhar(titulo: string | null, descricao: string, caminho: string): Metadata {
  const completo = titulo ? `${titulo} · Senadados` : "Senadados";
  return {
    ...(titulo ? { title: titulo } : {}),
    description: descricao,
    openGraph: {
      type: "website",
      siteName: "Senadados",
      locale: "pt_BR",
      url: caminho,
      title: completo,
      description: descricao,
      images: [IMAGEM],
    },
    twitter: { card: "summary_large_image", title: completo, description: descricao, images: [IMAGEM.url] },
  };
}

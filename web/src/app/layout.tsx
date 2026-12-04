import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

import localFont from "next/font/local";

import { AnotaHistorico } from "@/components/Historico";
import { SITE, compartilhar } from "@/lib/compartilhar";

import "./globals.css";

// Fontes hospedadas no próprio site (nenhuma visita contata o Google): D029 e D046. Os arquivos são os mesmos
// dos pacotes do Fontsource, mas carregados pelo next/font: ele avisa o navegador para baixá-los logo no começo
// e cria uma fonte reserva com as mesmas medidas, então o texto não muda de largura quando a fonte chega.
// Só o subconjunto latino: cobre o português e todos os nomes dos dados (as setas → e ↗ nunca vieram das fontes).
const fraunces = localFont({
  src: "../../node_modules/@fontsource-variable/fraunces/files/fraunces-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--fonte-serif",
  fallback: ["Georgia", "serif"],
  adjustFontFallback: "Times New Roman",
});
const hanken = localFont({
  src: "../../node_modules/@fontsource-variable/hanken-grotesk/files/hanken-grotesk-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--fonte-sans",
  fallback: ["system-ui", "sans-serif"],
});
const bricolage = localFont({
  src: "../../node_modules/@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-wght-normal.woff2",
  weight: "200 800",
  variable: "--fonte-marca",
  fallback: ["sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: "Senadados", template: "%s · Senadados" },
  ...compartilhar(
    null,
    "Os valores que o Senado publica sobre os senadores em exercício, explicados para qualquer pessoa.",
    "/",
  ),
  // Os arquivos ficam em public/ e são gerados por ferramentas/marca/gerar_icones.mjs (D029).
  applicationName: "Senadados",
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: { url: "/apple-touch-icon.png", sizes: "180x180" },
  },
  // o nome embaixo do ícone na tela de início do iPhone
  other: { "apple-mobile-web-app-title": "Senadados" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#faf7f2",
};

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" className={`${fraunces.variable} ${hanken.variable} ${bricolage.variable}`}>
      <body>
        <a className="pular" href="#conteudo">
          Pular para o conteúdo
        </a>
        <AnotaHistorico />
        {children}
      </body>
    </html>
  );
}

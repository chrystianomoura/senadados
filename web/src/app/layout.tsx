import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

import { AnotaHistorico } from "@/components/Historico";

// Fontes hospedadas no próprio site (nenhuma visita contata o Google): D029 e D046.
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/fraunces";
import "@fontsource-variable/hanken-grotesk";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Senadados", template: "%s · Senadados" },
  description:
    "Os valores que o Senado publica sobre os senadores em exercício, explicados para qualquer pessoa.",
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
    <html lang="pt-BR">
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

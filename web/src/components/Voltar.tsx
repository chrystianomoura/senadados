"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";

import { DesenhoSeta } from "@/components/Historico";
import { chavesDoSite, mesmaPagina } from "@/lib/historico";
import { comOrigem, lerOrigemPerfil, voltaPara, type Destino, type OrigemPerfil } from "@/lib/volta";

/** A origem da página que está aberta, para o link entre "Sobre os dados" e "Verificações" levá-la junto. */
let origemAtual: OrigemPerfil | null = null;

/**
 * A seta de voltar de "Sobre os dados" e "Verificações" (D052), no cabeçalho, com o mesmo desenho da seta do
 * perfil e da comparação (D055). Leva ao perfil de onde a pessoa veio ou à página inicial.
 */
export function Voltar({ destinos }: { destinos: Destino[] }) {
  const [origem, setOrigem] = useState<OrigemPerfil | null>(null);

  useEffect(() => {
    // A origem chega no endereço e passa para o histórico do navegador, para sobreviver a recarregar a
    // página sem ir junto no endereço que a pessoa copia.
    const doEndereco = lerOrigemPerfil(window.location.search);
    const guardada = (window.history.state as { volta?: OrigemPerfil } | null)?.volta;
    const atual = doEndereco ?? guardada ?? null;
    origemAtual = atual;
    setOrigem(atual);
    if (!doEndereco) return;
    // Logo depois, e não já: na primeira página o Next.js ainda não está acompanhando o histórico, e
    // tirar as chaves dele faria o "voltar" recarregar a página inteira.
    const depois = setTimeout(() => {
      window.history.replaceState(
        { ...chavesDoSite(window.history.state), volta: doEndereco },
        "",
        window.location.pathname + window.location.hash,
      );
    }, 0);
    return () => clearTimeout(depois);
  }, []);

  const volta = voltaPara(origem, destinos);
  return (
    <Link
      className="seta"
      href={volta.href}
      title={volta.descricao}
      aria-label={volta.descricao}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        // Se a página de antes é o próprio destino, volta no histórico: a pessoa reaparece no mesmo
        // ponto, e a seta do perfil não a traz de volta para cá (D055).
        if (mesmaPagina(chavesDoSite(window.history.state).anterior, volta.href)) {
          e.preventDefault();
          window.history.back();
        }
      }}
    >
      <DesenhoSeta />
    </Link>
  );
}

/** Link para a página ao lado que não perde o caminho de volta ao perfil. */
export function LinkComOrigem({ href, children }: { href: string; children: ReactNode }) {
  const router = useRouter();
  return (
    <Link
      href={href}
      onClick={(e) => {
        if (!origemAtual || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        router.push(comOrigem(href, origemAtual));
      }}
    >
      {children}
    </Link>
  );
}

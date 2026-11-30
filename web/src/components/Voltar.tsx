"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";

import { comOrigem, lerOrigemPerfil, voltaPara, type Destino, type OrigemPerfil } from "@/lib/volta";

/** A origem da página que está aberta, para o link entre "Sobre os dados" e "Verificações" levá-la junto. */
let origemAtual: OrigemPerfil | null = null;

/** Botão "Voltar", centralizado, no alto e no fim da página (D052). */
export function Voltar({ destinos }: { destinos: Destino[] }) {
  const [origem, setOrigem] = useState<OrigemPerfil | null>(null);

  useEffect(() => {
    // Como na comparação (D050): a origem chega no endereço e passa para o histórico do navegador, para
    // sobreviver a recarregar a página sem ir junto no endereço que a pessoa copia.
    const doEndereco = lerOrigemPerfil(window.location.search);
    const guardada = (window.history.state as { volta?: OrigemPerfil } | null)?.volta;
    const atual = doEndereco ?? guardada ?? null;
    if (doEndereco) {
      window.history.replaceState({ volta: doEndereco }, "", window.location.pathname + window.location.hash);
    }
    origemAtual = atual;
    setOrigem(atual);
  }, []);

  const volta = voltaPara(origem, destinos);
  return (
    <p className="volta">
      <Link href={volta.href} title={volta.descricao} aria-label={volta.descricao}>
        ← {volta.texto}
      </Link>
    </p>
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

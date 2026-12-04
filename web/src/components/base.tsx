import Link from "next/link";

import { CabecalhoTopo } from "./CabecalhoTopo";
import { SetaVoltar } from "./Historico";
import { NomeMarca } from "./NomeMarca";
import { Voltar } from "./Voltar";
import type { Destino } from "@/lib/volta";

/** A marca no cabeçalho: o nome, que leva à página inicial. */
function Marca() {
  return (
    <Link className="wm" href="/" aria-label="senadados, página inicial">
      <NomeMarca />
    </Link>
  );
}

/**
 * `voltar` põe a seta de voltar à esquerda da marca (nas páginas de senador e na comparação, D055). `volta`
 * põe a mesma seta em "Sobre os dados" e "Verificações", que volta ao perfil de onde a pessoa veio (D052).
 */
export function Cabecalho({ voltar = false, volta }: { voltar?: boolean; volta?: Destino[] }) {
  return (
    <CabecalhoTopo>
      <div className="in">
        {volta ? <Voltar destinos={volta} /> : voltar ? <SetaVoltar /> : null}
        <Marca />
      </div>
    </CabecalhoTopo>
  );
}

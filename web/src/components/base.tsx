import Link from "next/link";

import { CabecalhoTopo } from "./CabecalhoTopo";
import { SetaVoltar } from "./Historico";
import { NomeMarca } from "./NomeMarca";

/** A marca no cabeçalho: o nome, que leva à página inicial. */
function Marca() {
  return (
    <Link className="wm" href="/" aria-label="senadados, página inicial">
      <NomeMarca />
    </Link>
  );
}

/** `voltar` põe a seta de voltar à esquerda da marca (nas páginas de senador e na comparação, D055). */
export function Cabecalho({ voltar = false }: { voltar?: boolean }) {
  return (
    <CabecalhoTopo>
      <div className="in">
        {voltar ? <SetaVoltar /> : null}
        <Marca />
      </div>
    </CabecalhoTopo>
  );
}

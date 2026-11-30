import Link from "next/link";

import { Cabecalho } from "@/components/base";
import { Rodape } from "@/components/Rodape";

export default function NaoEncontrada() {
  return (
    <>
      <Cabecalho />
      <main id="conteudo" className="erro">
        <h1>Página não encontrada</h1>
        <p>
          Não achamos essa página. O Senadados só mostra os senadores em exercício; quem deixa o
          mandato sai do site. <Link href="/">Ver a lista de senadores</Link>.
        </p>
      </main>
      <Rodape />
    </>
  );
}

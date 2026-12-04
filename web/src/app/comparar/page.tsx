import type { Metadata } from "next";

import { Cabecalho } from "@/components/base";
import { Rodape } from "@/components/Rodape";
import { Comparador } from "@/components/Comparador";
import { compartilhar } from "@/lib/compartilhar";
import { resumir } from "@/lib/comparar";
import { lista, metadados, perfil } from "@/lib/dados";
import { dataBr } from "@/lib/formato";

export const metadata: Metadata = compartilhar(
  "Comparar senadores",
  "Coloque dois senadores lado a lado e veja, pergunta por pergunta, o que o Senado publica sobre cada um.",
  "/comparar/",
);

// Comparação de dois senadores, lado a lado (D021, D050).
export default function Comparar() {
  const meta = metadados();
  const ano = Number(meta.data_referencia.slice(0, 4));
  const perfis = lista()
    .map((s) => perfil(s.slug))
    .sort((x, y) => x.nome.localeCompare(y.nome, "pt-BR"));
  // O ano dos dados e o anterior (D048), na mesma ordem de senadores.
  const resumos = Object.fromEntries(
    [ano, ano - 1].map((a) => [a, perfis.map((p) => resumir(p, a, ano))]),
  );
  // Começa com dois senadores que têm as seis respostas, para a primeira tela já mostrar tudo.
  const completos = resumos[ano].filter(
    (r) => r.salario && r.verba && r.empresas !== null && r.equipe !== null && r.moradia,
  );
  const inicial: [string, string] = [
    (completos[0] ?? resumos[ano][0]).slug,
    (completos[1] ?? resumos[ano][1]).slug,
  ];

  return (
    <>
      <Cabecalho voltar />
      <main id="conteudo" className="comp">
        <h1>
          Compare <mark>dois senadores</mark>
        </h1>
        <Comparador
          resumos={resumos}
          anoDosDados={ano}
          atualizadoEm={dataBr(meta.data_referencia)}
          inicial={inicial}
        />
      </main>
      <Rodape />
    </>
  );
}

import type { Metadata } from "next";

import { Cabecalho } from "@/components/base";
import { PerfilPagina } from "@/components/PerfilPagina";
import { compartilhar } from "@/lib/compartilhar";
import { metadados, perfil, slugs } from "@/lib/dados";
import { anoPadrao } from "@/lib/anos";
import { tituloNome } from "@/lib/formato";

type Props = { params: Promise<{ slug: string }> };

// Só existem as páginas dos senadores em exercício (D026); qualquer outro endereço dá 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return slugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = perfil(slug);
  return compartilhar(
    tituloNome(p.nome),
    `Salário, uso da verba, gabinete e moradia de ${tituloNome(p.nome)}, com os valores que o Senado publica.`,
    `/senador/${slug}/`,
  );
}

export default async function PaginaDoSenador({ params }: Props) {
  const { slug } = await params;
  const dados = perfil(slug);
  const meta = metadados();
  const ano = anoPadrao(dados, Number(meta.data_referencia.slice(0, 4)));
  return (
    <>
      <Cabecalho voltar />
      <PerfilPagina perfil={dados} dataReferencia={meta.data_referencia} ano={ano} />
    </>
  );
}

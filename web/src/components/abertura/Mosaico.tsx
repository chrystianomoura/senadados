"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { FotoSenador } from "../FotoSenador";
import { NomeMarca } from "../NomeMarca";
import { tituloNome } from "@/lib/formato";
import type { ItemLista } from "@/lib/types";

const QTD = 12;

/** Os retratos já sorteados nesta visita. Fica fora do componente para sobreviver à ida a um perfil. */
let sorteados: ItemLista[] = [];

/** Embaralha uma cópia da lista (Fisher-Yates). */
function embaralhar<T>(itens: T[]): T[] {
  const c = [...itens];
  for (let i = c.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [c[i], c[j]] = [c[j], c[i]];
  }
  return c;
}

/**
 * Abertura da home: o nome do projeto, o que ele é e um mosaico de retratos oficiais, cada um com link
 * para o perfil. Os retratos mudam a cada visita (ou ao recarregar), mas continuam os mesmos quando a
 * pessoa volta de um perfil. O servidor gera só os quadros vazios (para o HTML bater e nenhuma foto
 * baixar à toa) e o navegador sorteia e preenche logo depois de carregar.
 */
export function AberturaMosaico({ senadores }: { senadores: ItemLista[] }) {
  const [amostra, setAmostra] = useState<ItemLista[]>(() => sorteados);
  useEffect(() => {
    if (sorteados.length === 0) {
      const comFoto = senadores.filter((s) => s.foto_url);
      sorteados = embaralhar(comFoto.length >= QTD ? comFoto : senadores).slice(0, QTD);
    }
    setAmostra(sorteados);
  }, [senadores]);

  return (
    <section className="ab ab-b ab-grid2" aria-labelledby="titulo-abertura">
      <div>
        <h1 id="titulo-abertura" className="ab-nome">
          <NomeMarca />
        </h1>
        <p className="ab-lead">
          O que o Senado publica sobre cada senador, <mark className="ab-m">de forma simples</mark>.
        </p>
        <ul className="ab-itens" aria-label="O que você encontra">
          <li>Quanto ganha</li>
          <li>Quanto usou da verba</li>
          <li>Em que usou a verba</li>
          <li>Quem vendeu ou prestou serviço</li>
          <li>Equipe e contato do gabinete</li>
          <li>Se usa moradia do Senado</li>
        </ul>
        <p className="ab-sub">
          <span>A fonte é sempre o Senado.</span>
          <span>O senadados só confere e explica.</span>
          <b>Só mostramos o que se comprova.</b>
        </p>
      </div>
      <div>
        <div className="mosaico">
          {Array.from({ length: QTD }, (_, i) => amostra[i]).map((s, i) =>
            s ? (
              <Link
                key={s.slug}
                href={`/senador/${s.slug}/`}
                className="m"
                aria-label={`Ver o perfil de ${tituloNome(s.nome)}`}
                title={tituloNome(s.nome)}
              >
                <FotoSenador codigo={s.codigo} url={s.foto_url} nome={s.nome} rotulo="" urgente />
              </Link>
            ) : (
              <div key={i} className="m" aria-hidden="true" />
            ),
          )}
        </div>
        <p className="ab-dica">
          <span className="toque">Toque</span>
          <span className="clique">Clique</span> numa foto para ver o perfil.
        </p>
      </div>
    </section>
  );
}

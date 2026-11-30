const PERFIS = [
  {
    nome: "LinkedIn",
    href: "https://www.linkedin.com/in/chrystiano-moura-805553441",
    desenho:
      "M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z",
  },
  {
    nome: "GitHub",
    href: "https://github.com/chrystianomoura",
    desenho:
      "M12 .3C5.37.3 0 5.67 0 12.3c0 5.3 3.44 9.8 8.2 11.39.6.11.82-.26.82-.58v-2.23c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.34-1.76-1.34-1.76-1.09-.74.08-.73.08-.73 1.21.09 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.31 3.5 1 .1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.65 1.66.24 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.61-2.8 5.63-5.48 5.92.43.37.82 1.1.82 2.22v3.29c0 .32.22.7.83.58A12 12 0 0 0 24 12.3C24 5.67 18.63.3 12 .3z",
  },
];

/** Rodapé com a autoria do projeto e os perfis de quem o mantém (D054). */
export function Rodape() {
  return (
    <footer className="rodape">
      <p>© Chrystiano Moura</p>
      <ul>
        {PERFIS.map((p) => (
          <li key={p.nome}>
            <a
              href={p.href}
              title={p.nome}
              aria-label={`${p.nome} de Chrystiano Moura`}
              rel="noopener noreferrer"
              target="_blank"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d={p.desenho} />
              </svg>
            </a>
          </li>
        ))}
      </ul>
    </footer>
  );
}

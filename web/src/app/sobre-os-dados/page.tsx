import type { Metadata } from "next";

import { Cabecalho } from "@/components/base";
import { Rodape } from "@/components/Rodape";
import { LinkComOrigem } from "@/components/Voltar";
import { compartilhar } from "@/lib/compartilhar";
import { destinos, metadados } from "@/lib/dados";
import { dataBr } from "@/lib/formato";

export const metadata: Metadata = compartilhar(
  "Sobre os dados",
  "De onde vêm os dados do Senadados, o que as palavras significam e como pesquisar mais.",
  "/sobre-os-dados/",
);

const PORTAL = "https://www12.senado.leg.br/transparencia";
const SENADORES = `${PORTAL}/sen/senadores`;
const PESSOAS = `${PORTAL}/rh/HP-recursos-humanos`;
const DADOS_ABERTOS = "https://www12.senado.leg.br/dados-abertos";
const CATALOGO = `${DADOS_ABERTOS}/conjuntos?portal=Administrativo&grupo=senadores`;
const PERGUNTAS = `${PORTAL}/perguntas-frequentes-1/sobre-os-senadores`;
const LEGISLACAO = "https://www25.senado.leg.br/web/atividade/legislacao";

/** Dia em que as frases do Senado citadas aqui foram lidas nas páginas dele. Muda junto com elas. */
const FRASES_LIDAS_EM = "03/12/2026";

const FONTES = [
  {
    oque: "Verba do mandato e quem vendeu ou prestou serviço",
    onde: "Nas planilhas de despesas que o Senado publica, nota por nota. O total é conferido com o resumo que o Senado publica de cada senador.",
    href: CATALOGO,
  },
  {
    oque: "Salário",
    onde: "Na folha de pagamento que o Senado publica todo mês. A ligação com cada senador é feita pela página de identificação no portal.",
    href: PESSOAS,
  },
  {
    oque: "Equipe do gabinete",
    onde: "No resumo da página de cada senador, conferido com a lista de servidores do Senado.",
    href: SENADORES,
  },
  {
    oque: "Endereço, telefones e e-mail do gabinete",
    onde: "Na página de cada senador, conferida com os dados abertos do Senado.",
    href: SENADORES,
  },
  {
    oque: "Moradia",
    onde: "Na página de benefícios de cada senador, mês a mês, e nas listas de moradia do Senado.",
    href: SENADORES,
  },
  {
    oque: "Foto, mandato, partido e estado",
    onde: "Nas duas listas de senadores em exercício que o Senado publica.",
    href: DADOS_ABERTOS,
  },
];

interface Palavra {
  termo: string;
  explicacao: string;
  senado?: { frase: string; pagina: string; href: string };
}

const PALAVRAS: Palavra[] = [
  {
    termo: "Verba do mandato (cota ou CEAPS)",
    explicacao:
      "Dinheiro que o Senado devolve ao senador por despesas do trabalho no mandato. Não é salário. CEAPS é a sigla de Cota para o Exercício da Atividade Parlamentar dos Senadores.",
    senado: {
      frase: "para o custeio mensal das atividades que desempenham no Senado Federal",
      pagina: "Perguntas frequentes (texto de 2013)",
      href: `${PERGUNTAS}/o-que-e-ceaps`,
    },
  },
  {
    termo: "Salário-base",
    explicacao:
      "O valor do salário no mês antes dos descontos. Na folha de pagamento, o Senado chama esse valor de “remuneração básica”. “Depois dos descontos” é o que resta na folha normal do mês. O 13º e as diárias pagos em folha separada não entram.",
  },
  {
    termo: "Equipe do gabinete",
    explicacao:
      "O número de pessoas que o resumo do Senado conta no gabinete: servidores comissionados, efetivos e requisitados. Estagiários, terceirizados e quem trabalha nos escritórios de apoio não entram.",
  },
  {
    termo: "Escritório de apoio",
    explicacao: "Escritório do senador no estado que ele representa. O Senadados não mostra dados desses escritórios.",
    senado: {
      frase:
        "Escritórios regionais localizados nos Estados representados pelos parlamentares e que prestam apoio às atividades das senadoras e senadores da República.",
      pagina: "Catálogo de dados abertos",
      href: CATALOGO,
    },
  },
  {
    termo: "Imóvel funcional e auxílio-moradia",
    explicacao: "Os dois benefícios de moradia. O Senadados mostra em quais meses cada um foi usado.",
    senado: {
      frase:
        "Imóveis funcionais ocupados por parlamentares em Brasília e pagamento de auxílio-moradia aos parlamentares que declinam do imóvel funcional.",
      pagina: "Catálogo de dados abertos",
      href: CATALOGO,
    },
  },
  {
    termo: "Mandato",
    explicacao: "O período para o qual o senador foi eleito. O site mostra o ano em que começa e o ano em que termina.",
    senado: {
      frase: "O mandato de um Senador tem duração de oito anos",
      pagina: "Perguntas frequentes (texto de 2013)",
      href: `${PERGUNTAS}/qual-a-duracao-do-mandato-dos-parlamentares`,
    },
  },
  {
    termo: "Titular e suplente",
    explicacao: "Titular é quem foi eleito para a vaga. Suplente é quem assume a vaga quando o titular se afasta.",
    senado: {
      frase: "cada senador é eleito com dois suplentes",
      pagina: "Perguntas frequentes (texto de 2014)",
      href: `${PERGUNTAS}/2.-como-os-senadores-sao-eleitos`,
    },
  },
  {
    termo: "CNPJ",
    explicacao: "O número de registro de uma empresa. Cada CNPJ conta como uma empresa na lista de quem recebeu.",
  },
  {
    termo: "Sem categoria",
    explicacao:
      "Despesas que o Senado não classificou em nenhum tipo. Elas entram no total do Senadados, mas o resumo da página do Senado não as conta.",
  },
];

// Sobre os dados (escopo.md, tela 4.4): de onde vêm os dados, o que as palavras significam, o que o site não
// faz, como pesquisar mais e como citar. As frases do Senado são copiadas sem alteração, com a página de
// origem; o resto é explicação do Senadados. Sem lei, limite ou regra (D024).
export default function PaginaSobreOsDados() {
  const meta = metadados();
  const atualizado = dataBr(meta.data_referencia);
  const [primeiro, ultimo] = meta.anos.split("-");
  const paraVoltar = destinos();

  return (
    <>
      <Cabecalho volta={paraVoltar} />
      <main id="conteudo" className="verif sobre">
        <h1>
          Sobre os <mark>dados</mark>
        </h1>
        <p className="aviso-verif">
          <b>Verificamos se as bases do Senado concordam entre si.</b>
          <span>
            <b>Não auditamos os dados</b> e não dizemos se algo está dentro ou fora da lei.
          </span>
        </p>
        <nav className="sobre-indice" aria-label="Nesta página">
          <a href="#de-onde">De onde vêm</a>
          <a href="#palavras">O que as palavras significam</a>
          <a href="#nao-faz">O que não fazemos</a>
          <a href="#pesquisar">Pesquisar mais</a>
          <a href="#citar">Como citar</a>
        </nav>

        <h2 id="de-onde" className="centro">De onde vêm os dados</h2>
        <p>
          Tudo vem do próprio Senado Federal. Os dados desta versão são de <b>{atualizado}</b> e cobrem{" "}
          <b>
            {primeiro} e {ultimo}
          </b>
          ; o ano de {ultimo} ainda não terminou. Salário, equipe e contato mostram a situação na data dos
          dados. Uma rotina automática busca os dados do Senado uma vez por dia e só publica se todas as
          conferências passarem; quando uma falha, o site continua com os dados anteriores. Só entram os senadores em exercício.
        </p>
        <ul className="sobre-cartoes">
          {FONTES.map((f) => (
            <li key={f.oque}>
              <h3>{f.oque}</h3>
              <p>{f.onde}</p>
              <a href={f.href} rel="noopener noreferrer" target="_blank">
                Ver no Senado ↗
              </a>
            </li>
          ))}
        </ul>
        <p>
          Antes de aparecer, cada informação é conferida. <LinkComOrigem href="/verificacoes/">Veja o resultado das conferências</LinkComOrigem>.
        </p>

        <h2 id="palavras">O que as palavras significam</h2>
        <p>
          A explicação é do Senadados. Quando há uma frase do próprio Senado, ela aparece destacada, copiada sem
          alteração (lida em {FRASES_LIDAS_EM}).
        </p>
        <dl className="sobre-palavras">
          {PALAVRAS.map((p) => (
            <div key={p.termo}>
              <dt>{p.termo}</dt>
              <dd>
                <p>{p.explicacao}</p>
                {p.senado ? (
                  <figure>
                    <figcaption>Nas palavras do Senado</figcaption>
                    <blockquote cite={p.senado.href}>“{p.senado.frase}”</blockquote>
                    <a href={p.senado.href} rel="noopener noreferrer" target="_blank">
                      {p.senado.pagina} ↗
                    </a>
                  </figure>
                ) : null}
              </dd>
            </div>
          ))}
        </dl>

        <h2 id="nao-faz">O que o Senadados não faz</h2>
        <ul>
          <li>
            <b>Não diz se algo está dentro ou fora da lei.</b> Mostra valores e ajuda a entendê-los.
          </li>
          <li>
            <b>Não audita o Senado.</b> Confere se as publicações dele concordam entre si, e não se estão certas.
          </li>
          <li>
            <b>Não mostra tudo o que o Senado paga.</b> A verba é só o que é devolvido pela cota. Viagens
            oficiais, correios e outros gastos ficam de fora.
          </li>
          <li>
            <b>Não faz estimativas.</b> O que não se comprova não aparece.
          </li>
          <li>
            <b>Não mostra nomes de assessores nem CPF.</b> Pagamentos a pessoas aparecem somados, sem nomes.
          </li>
          <li>
            <b>Não é um site oficial.</b> É uma leitura independente dos dados oficiais.
          </li>
        </ul>

        <h2 id="pesquisar">Como pesquisar mais</h2>
        <ul>
          <li>
            <a href={PORTAL} rel="noopener noreferrer" target="_blank">
              Portal da Transparência do Senado ↗
            </a>
            : as páginas de cada senador, com as notas das despesas.
          </li>
          <li>
            <a href={DADOS_ABERTOS} rel="noopener noreferrer" target="_blank">
              Dados abertos do Senado ↗
            </a>
            : as planilhas para baixar.
          </li>
          <li>
            <a href={LEGISLACAO} rel="noopener noreferrer" target="_blank">
              Legislação no portal do Senado ↗
            </a>
            : as normas publicadas.
          </li>
          <li>
            <a href={`${PORTAL}/formtransparencia`} rel="noopener noreferrer" target="_blank">
              Serviço de Informação ao Cidadão ↗
            </a>
            : para pedir ao Senado uma informação que você não achou.
          </li>
        </ul>

        <section className="sobre-fim">
          <h2 id="citar">Como citar</h2>
          <p>O Senado pede que a origem dos dados seja citada. Você pode copiar um destes modelos.</p>
          <h3>Citando o Senadados</h3>
          <p className="sobre-citacao">
            Senadados. Dados do Senado Federal atualizados em {atualizado}. Disponível em: [endereço da página].
            Acesso em: [dia do acesso].
          </p>
          <h3>Citando o dado original</h3>
          <p className="sobre-citacao">
            Senado Federal. Portal da Transparência e dados abertos. Disponível em: [endereço da página do Senado].
            Acesso em: [dia do acesso].
          </p>
        </section>
      </main>
      <Rodape />
    </>
  );
}

// Despertador da atualização diária (D066): às 3h43 de Brasília, pede ao GitHub para rodar a rotina
// publicando. Não faz mais nada: coleta, conferências e publicação continuam no GitHub Actions.
export const URL_ROTINA =
  "https://api.github.com/repos/chrystianomoura/senadados/actions/workflows/atualizacao-diaria.yml/dispatches";

export async function pedirAtualizacao(token, buscar = fetch) {
  if (!token) throw new Error("falta o segredo GITHUB_TOKEN");
  const resposta = await buscar(URL_ROTINA, {
    method: "POST",
    headers: {
      Accept: "application/vnd.github+json",
      Authorization: `Bearer ${token}`,
      "User-Agent": "senadados-agendador",
      "X-GitHub-Api-Version": "2022-11-28",
    },
    body: JSON.stringify({ ref: "main", inputs: { publicar: "true" } }),
  });
  // A falha precisa aparecer no painel da Cloudflare. A reserva do GitHub continua valendo.
  if (!resposta.ok) throw new Error(`o GitHub recusou o pedido: HTTP ${resposta.status}`);
}

export default {
  async scheduled(_controller, env) {
    await pedirAtualizacao(env.GITHUB_TOKEN);
  },
};

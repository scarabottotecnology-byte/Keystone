import type { PostMeta } from "../posts";

export const meta: PostMeta = {
  slug: "como-saber-se-a-empresa-da-lucro",
  title: "Como saber se a empresa dá lucro (e por que o caixa engana)",
  seoTitle: "Como Saber se a Empresa Dá Lucro | Keystone",
  description:
    "Dinheiro na conta não é lucro. Veja a conta mensal que mostra o resultado real da empresa. Peça o diagnóstico da Keystone.",
  date: "2026-12-25",
  readingTime: "2 min de leitura",
  category: "Gestão",
  author: "Keystone",
  service: {
    slug: "gestao-e-indicadores",
    label: "Quero saber se minha empresa dá lucro",
  },
  faq: [
    {
      q: "Por que a empresa tem lucro e não tem dinheiro?",
      a: "Porque o lucro considera a venda quando ela acontece, e o caixa só quando o dinheiro entra. Vendas a prazo, estoque, parcelas de dívida e retiradas dos sócios explicam a diferença.",
    },
    {
      q: "Preciso de um sistema para isso?",
      a: "Para começar, não. Uma planilha alimentada todo mês com disciplina já mostra o resultado.",
    },
  ],
};

export default function Post() {
  return (
    <>
      <p>
        Saldo positivo no banco pode ser adiantamento de cliente, imposto que ainda não venceu ou
        fornecedor que ainda não foi pago. Para saber se há lucro, é preciso montar o resultado do
        mês.
      </p>
      <h2>A conta, em cinco linhas</h2>
      <ul>
        <li>Vendas do mês, recebidas ou não.</li>
        <li>Menos impostos sobre a venda, taxas de cartão e comissões.</li>
        <li>Menos o custo do que foi vendido.</li>
        <li>Menos as despesas fixas, incluindo o pró-labore.</li>
        <li>Menos juros. O que sobra, depois do imposto sobre o lucro, é o resultado.</li>
      </ul>
      <h2>Três erros que escondem prejuízo</h2>
      <ul>
        <li>Misturar gasto pessoal com o da empresa.</li>
        <li>Não lançar 13º e férias mês a mês.</li>
        <li>Calcular preço só em cima do custo da compra.</li>
      </ul>
      <p>
        Depois do resultado, olhe a{" "}
        <a href="/blog/precificacao-e-margem-de-contribuicao">margem de cada produto</a> para saber
        o que sustenta a empresa.
      </p>
    </>
  );
}

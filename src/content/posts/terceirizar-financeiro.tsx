import type { PostMeta } from "../posts";

export const meta: PostMeta = {
  slug: "o-que-terceirizar-no-financeiro",
  title: "Contas a pagar e receber atrasadas: o que dá para terceirizar no financeiro",
  seoTitle: "Contas a Pagar e Receber: o que Terceirizar | Keystone",
  description:
    "Boleto vencido, cliente sem cobrança e saldo que não bate? Veja o que um BPO financeiro assume. Atendimento online no Brasil.",
  date: "2026-12-25",
  readingTime: "2 min de leitura",
  category: "Financeiro",
  author: "Keystone",
  service: {
    slug: "bpo-financeiro",
    label: "Quero terceirizar meu financeiro",
  },
  faq: [
    {
      q: "Quem autoriza os pagamentos?",
      a: "A decisão continua na empresa. O combinado recomendado é o prestador preparar os pagamentos e o dono aprovar no banco.",
    },
    {
      q: "BPO financeiro é a mesma coisa que contabilidade?",
      a: "Não. O BPO cuida da rotina de pagar, receber e conciliar. A contabilidade faz a escrituração e as demonstrações.",
    },
  ],
};

export default function Post() {
  return (
    <>
      <p>
        Quando o dono é o financeiro, a rotina fica para depois do cliente, da equipe e do
        fornecedor. O resultado é juros por atraso e venda que ninguém cobrou.
      </p>
      <h2>O que costuma ser terceirizado</h2>
      <ul>
        <li>Agenda de contas a pagar.</li>
        <li>Emissão de cobranças e acompanhamento de quem não pagou.</li>
        <li>Conciliação de banco e cartão.</li>
        <li>Fluxo de caixa projetado e relatório mensal.</li>
      </ul>
      <h2>O que continua com você</h2>
      <p>Aprovar pagamentos, definir preço, dar desconto e decidir investimento.</p>
      <h2>Sinais de que chegou a hora</h2>
      <ul>
        <li>Você não sabe quanto vai ter em caixa daqui a 30 dias.</li>
        <li>O extrato não bate com o controle.</li>
        <li>O financeiro para quando uma pessoa falta.</li>
      </ul>
      <p>
        Conheça o <a href="/servicos/bpo-financeiro">BPO financeiro da Keystone</a>.
      </p>
    </>
  );
}

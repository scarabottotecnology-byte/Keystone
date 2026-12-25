import type { PostMeta } from "../posts";

export const meta: PostMeta = {
  slug: "mei-estourou-o-limite",
  title: "MEI estourou o limite de faturamento: o que fazer agora",
  seoTitle: "MEI Estourou o Limite em 2026: o que Fazer | Keystone",
  description:
    "Passou de R$ 81 mil em 2026? Veja os prazos, o novo teto de 2027 e quando voltar ao MEI. Atendimento no ABC e online.",
  date: "2026-12-25",
  readingTime: "2 min de leitura",
  category: "MEI e abertura",
  author: "Keystone",
  service: {
    slug: "abertura-de-empresas",
    label: "Quero ajuda para sair do MEI",
  },
  faq: [
    {
      q: "Qual é o limite do MEI em 2027?",
      a: "R$ 110 mil por ano em 2027 e R$ 140 mil a partir de 2028, conforme a Lei Complementar 238/2026. Para 2026, o limite continua em R$ 81 mil.",
    },
    {
      q: "Fui desenquadrado em 2026. Posso voltar ao MEI?",
      a: "Quem faturou mais de R$ 97.200 e até R$ 110 mil em 2026 e comunicou o desenquadramento pode pedir o reenquadramento entre 4 e 29 de janeiro de 2027, no Portal do Simples Nacional. Confira também as demais condições do regime.",
    },
  ],
};

export default function Post() {
  return (
    <>
      <p>
        Vender mais é bom. O problema é crescer sem avisar a Receita: o imposto pode ser cobrado de
        forma retroativa, com juros. A primeira conta é somar tudo o que a empresa faturou em 2026.
      </p>
      <h2>Os dois cenários de 2026</h2>
      <ul>
        <li>
          <strong>Até R$ 97.200</strong> (excesso de até 20%): o desenquadramento vale a partir do
          ano seguinte, e há imposto complementar sobre o excesso.
        </li>
        <li>
          <strong>Acima de R$ 97.200</strong>: o desenquadramento retroage a janeiro do ano do
          excesso, ou à abertura, e os impostos são recalculados.
        </li>
      </ul>
      <p>
        Quem abriu o MEI durante 2026 tem limite proporcional aos meses de atividade, e a conta
        muda.
      </p>
      <h2>O que mudou para 2027</h2>
      <p>
        A Lei Complementar 238/2026 elevou o teto para R$ 110 mil em 2027. Parte de quem foi
        desenquadrado em 2026 pode voltar, com pedido em janeiro. A janela informada pela Receita
        termina no dia 29.
      </p>
      <h2>O que fazer esta semana</h2>
      <ul>
        <li>Somar as vendas do ano, com e sem nota.</li>
        <li>Conferir se a comunicação de desenquadramento precisa ser feita.</li>
        <li>Comparar o custo como microempresa: anexo do Simples, pró-labore e folha.</li>
        <li>
          Ajustar o preço, porque o imposto como microempresa é maior que o valor fixo do MEI.
        </li>
      </ul>
      <p>
        A Keystone faz essa conta com os seus números e cuida da passagem de MEI para microempresa.
      </p>
    </>
  );
}

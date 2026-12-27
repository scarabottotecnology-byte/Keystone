import type { PostMeta } from "../posts";

export const meta: PostMeta = {
  slug: "certidao-positiva-o-que-fazer",
  title: "Sua certidão saiu positiva? Veja como regularizar",
  seoTitle: "Certidão Positiva: o que Fazer para Regularizar | Keystone",
  description:
    "CND negada trava crédito, contrato e licitação. Veja como achar a pendência e regularizar. Atendimento online no Brasil.",
  date: "2026-12-25",
  readingTime: "2 min de leitura",
  category: "Regularização",
  author: "Keystone",
  service: {
    slug: "regularizacao-fiscal",
    label: "Quero regularizar minha empresa",
  },
  faq: [
    {
      q: "Parcelamento libera certidão?",
      a: "Com o parcelamento em dia, a exigibilidade fica suspensa e pode ser emitida a Certidão Positiva com Efeitos de Negativa, que tem os mesmos efeitos da negativa (art. 206 do CTN).",
    },
    {
      q: "Quanto tempo vale a certidão federal?",
      a: "Em regra, 180 dias a partir da emissão. Estaduais e municipais têm prazos próprios.",
    },
  ],
};

export default function Post() {
  return (
    <>
      <p>
        A descoberta costuma vir na pior hora: no pedido de empréstimo, no cadastro de um cliente
        grande ou na licitação. A certidão não sai, e o negócio para.
      </p>
      <h2>1. Descubra o que está pendente</h2>
      <p>
        Para débitos federais, consulte o relatório de situação fiscal no e-CAC. Ele separa o que
        está na Receita Federal e o que já foi para a dívida ativa, na PGFN. Estado, município e
        FGTS são consultados em seus próprios portais.
      </p>
      <h2>2. Separe erro de dívida</h2>
      <ul>
        <li>
          <strong>Declaração não entregue</strong>: entregue a declaração que falta.
        </li>
        <li>
          <strong>Pagamento não localizado</strong>: confira código e período da guia.
        </li>
        <li>
          <strong>Débito de fato</strong>: avalie pagar, parcelar ou contestar.
        </li>
      </ul>
      <h2>3. Parcele só o que cabe no caixa</h2>
      <p>
        Parcelamento atrasado pode ser cancelado e a pendência volta. Antes de aderir, coloque a
        parcela no fluxo de caixa junto com os impostos do mês.
      </p>
      <h2>4. Não deixe vencer de novo</h2>
      <p>
        Certidão tem validade. O <a href="/servicos/keystone-vigia">Keystone Vigia</a> acompanha as
        datas e avisa antes.
      </p>
    </>
  );
}

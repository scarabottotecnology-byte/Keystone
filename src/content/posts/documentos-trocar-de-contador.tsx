import type { PostMeta } from "../posts";

export const meta: PostMeta = {
  slug: "documentos-para-pedir-ao-contador-antigo",
  title: "Vai trocar de contador? Veja os documentos e acessos para pedir",
  seoTitle: "Documentos para Pedir ao Trocar de Contador | Keystone",
  description:
    "Checklist de documentos, arquivos e senhas para pedir ao contador antigo e não ficar com buraco na contabilidade. Peça proposta.",
  date: "2026-12-25",
  readingTime: "2 min de leitura",
  category: "Troca de contador",
  author: "Keystone",
  service: {
    slug: "contabilidade-mensal",
    label: "Quero uma proposta de contabilidade",
  },
  faq: [
    {
      q: "O contador pode reter documentos se eu dever honorários?",
      a: "O Código de Ética do contador (NBC PG 01) veda a retenção abusiva de livros, documentos e arquivos para forçar pagamento. A dívida continua existindo e deve ser cobrada pelos meios próprios.",
    },
    {
      q: "Preciso assinar um distrato?",
      a: "Sim, formalize o encerramento. A Resolução CFC 1.590/2020 trata do contrato e do distrato de serviços contábeis, que deve definir como e quando os documentos serão devolvidos.",
    },
  ],
};

export default function Post() {
  return (
    <>
      <p>
        A troca costuma dar errado em um ponto: ninguém anota o que precisa ser entregue. Use esta
        lista antes de assinar o distrato.
      </p>
      <h2>Contábil e fiscal</h2>
      <ul>
        <li>Balancetes, razão, diário e balanço dos últimos exercícios.</li>
        <li>Declarações transmitidas e seus recibos.</li>
        <li>Guias de impostos pagas e parcelamentos em andamento.</li>
      </ul>
      <h2>Folha</h2>
      <ul>
        <li>Fichas de empregados, holerites, férias e rescisões.</li>
        <li>Recibos do eSocial e comprovantes de FGTS e INSS.</li>
      </ul>
      <h2>Acessos</h2>
      <ul>
        <li>Portais da prefeitura e do estado, e emissor de nota fiscal.</li>
        <li>Procurações eletrônicas ativas, para revogar as que não forem mais necessárias.</li>
        <li>Certificado digital e suas senhas, que são da empresa.</li>
      </ul>
      <h2>Combine a data de corte</h2>
      <p>
        Escreva no distrato qual é o último mês de responsabilidade de cada escritório e quem
        entrega as declarações desse mês. É isso que evita multa por obrigação que ficou sem dono.
        Veja também <a href="/trocar-de-contabilidade">como fazemos a troca</a>.
      </p>
    </>
  );
}

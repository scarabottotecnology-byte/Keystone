import type { PostMeta } from "../posts";

export const meta: PostMeta = {
  slug: "certificado-digital-vencendo",
  title: "Certificado digital vencendo: o que para na empresa e como evitar",
  seoTitle: "Certificado Digital Vencendo: o que Fazer | Keystone",
  description:
    "Certificado vencido pode travar nota fiscal e e-CAC. Veja como renovar a tempo e controlar os prazos. Atendemos o ABC e online.",
  date: "2026-12-25",
  readingTime: "2 min de leitura",
  category: "Prazos",
  author: "Keystone",
  service: {
    slug: "keystone-vigia",
    label: "Quero que vigiem os meus prazos",
  },
  faq: [
    {
      q: "Qual a validade do certificado digital?",
      a: "O tipo A1, um arquivo instalado no computador, vale 1 ano. O A3, em cartão, token ou nuvem, pode ter validade maior, conforme o que foi contratado.",
    },
    {
      q: "Posso renovar depois de vencido?",
      a: "Depois de vencido, o certificado não serve mais e é preciso emitir outro, o que pode exigir nova validação. Renove antes.",
    },
  ],
};

export default function Post() {
  return (
    <>
      <p>
        O certificado digital é a assinatura da empresa nos sistemas do governo. Quando vence, o
        problema aparece no meio da operação.
      </p>
      <h2>O que pode parar</h2>
      <ul>
        <li>Emissão de nota fiscal eletrônica.</li>
        <li>Envio de eSocial e declarações.</li>
        <li>Acesso a serviços do e-CAC e assinatura de documentos.</li>
      </ul>
      <h2>Como renovar sem susto</h2>
      <ul>
        <li>Anote a data de validade e comece 30 dias antes.</li>
        <li>Escolha uma certificadora credenciada na ICP-Brasil.</li>
        <li>
          Depois de emitir, instale no emissor de notas e nos demais sistemas. Esquecer essa etapa é
          comum.
        </li>
        <li>Guarde a senha com quem responde pela empresa, não apenas com um funcionário.</li>
      </ul>
      <h2>Certificado é só um dos vencimentos</h2>
      <p>
        Alvará, licença sanitária, certidões e AVCB também têm data. O{" "}
        <a href="/servicos/keystone-vigia">Keystone Vigia</a> reúne tudo em um calendário com
        alertas 60, 30, 15 e 7 dias antes.
      </p>
    </>
  );
}

import { createFileRoute, Link } from "@tanstack/react-router";
import { Banner } from "@/components/site/banner";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { LeadForm } from "@/components/site/lead-form";
import {
  ServiceHero,
  ServiceSection,
  ServiceProblemList,
  ServiceFeatureGrid,
  ServiceStepGrid,
  ServiceFaqList,
} from "@/components/site/service-page";
import { SITE_URL, WHATSAPP_NUMBER, absoluteUrl, seo } from "@/lib/site";

const PATH = "/contabilidade-online";

const faq = [
  {
    q: "Quanto custa uma contabilidade online?",
    a: "Depende do regime, do número de notas e de funcionários e dos serviços contratados. Mande os dados básicos e respondemos com proposta em até 1 dia útil.",
  },
  {
    q: "A Keystone atende empresas de qualquer estado?",
    a: "Sim. O atendimento é digital e atendemos empresas de todo o Brasil: documentos, relatórios e conversas são online, com um responsável fixo.",
  },
  {
    q: "Quais empresas a Keystone atende?",
    a: "Empresas do Simples Nacional e do Lucro Presumido, com foco em prestadores de serviço: agências de marketing, agências de emprego, escritórios de engenharia e de advocacia, entre outros.",
  },
  {
    q: "Como ficam a nota fiscal de serviço e o ISS em cada cidade?",
    a: "O ISS é um imposto municipal: as regras de nota, alíquota e retenção variam por cidade. Cuidamos da apuração e das retenções conforme o município onde a sua empresa está estabelecida.",
  },
  {
    q: "Consigo abrir uma empresa online com a Keystone?",
    a: "Sim. Cuidamos da abertura: escolha do regime tributário, contrato social, CNPJ, inscrição municipal, licenças exigidas na sua cidade e o enquadramento do CNAE.",
  },
  {
    q: "Já tenho contador. Dá para trocar sem complicação?",
    a: "Dá. Conduzimos a transição com você: comunicação com o contador atual, repasse de documentos e histórico fiscal, e início da operação sem obrigação perdida no meio do caminho.",
  },
];

function schema() {
  const url = absoluteUrl(PATH);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#servico`,
        name: "Contabilidade digital para todo o Brasil",
        serviceType: "Contabilidade online",
        description:
          "Contabilidade, abertura de empresas, fiscal, departamento pessoal e BPO financeiro online para empresas de todo o Brasil.",
        url,
        provider: { "@id": `${SITE_URL}/#organizacao` },
        areaServed: { "@type": "Country", name: "Brasil" },
        inLanguage: "pt-BR",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Início", item: absoluteUrl("/") },
          { "@type": "ListItem", position: 2, name: "Contabilidade online", item: url },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
}

export const Route = createFileRoute("/contabilidade-online")({
  head: () => ({
    ...seo(PATH, {
      title: "Contabilidade Online e Digital para Empresas | Keystone",
      description:
        "Contabilidade online: abertura de CNPJ, impostos, folha e BPO financeiro para empresas de todo o Brasil. Peça proposta.",
      ogTitle: "Contabilidade digital para todo o Brasil — Keystone",
    }),
    scripts: [{ type: "application/ld+json", children: JSON.stringify(schema()) }],
  }),
  component: ContabilidadeOnlinePage,
});

function ContabilidadeOnlinePage() {
  return (
    <div className="min-h-screen bg-navy text-cream">
      <SiteHeader />
      <main>
        <ServiceHero
          kicker="Contabilidade digital para todo o Brasil"
          title="Contabilidade online"
          titleAccent="para quem quer número, não só guia."
          description="Cuidamos da contabilidade, dos impostos, da folha e do financeiro de empresas do Simples Nacional e do Lucro Presumido em todo o Brasil, com atendimento digital e explicação clara de cada número."
        />
        <Banner
          image="online"
          title="De onde você estiver,"
          titleEm="seus números em dia."
          text="Conte sua situação e receba proposta em até 1 dia útil."
          cta="Pedir proposta"
          to="/contato"
          priority
        />

        <ServiceSection
          eyebrow="Para quem"
          title="Empresas que"
          titleEm="cresceram"
          intro="Prestadores de serviço que passaram do ponto em que a contabilidade só emite guia e precisam entender margem, caixa e imposto."
        >
          <ServiceProblemList
            items={[
              "Agências de marketing e de emprego que vivem de projeto e contrato recorrente.",
              "Escritórios de engenharia e de advocacia.",
              "Empresas do Simples Nacional perto do limite, avaliando o Lucro Presumido.",
              "Quem vai abrir empresa e quer começar no regime tributário certo.",
              "Quem já tem contador, mas não recebe explicação sobre o próprio caixa.",
            ]}
          />
        </ServiceSection>

        <ServiceSection
          eyebrow="Serviços"
          title="O que fazemos para empresas de"
          titleEm="todo o Brasil"
          tone="navy-mid"
        >
          <ServiceFeatureGrid
            items={[
              {
                title: "Keystone Vigia",
                desc: "Controle de vencimentos: alvará, licença sanitária, certidão negativa, certificado digital e prazos de imposto.",
              },
              {
                title: "Contabilidade mensal",
                desc: "Fechamento, balancete e demonstrações no prazo, com leitura gerencial do resultado.",
              },
              {
                title: "Abertura de empresa",
                desc: "CNPJ, inscrição municipal e alvará na prefeitura, com o regime tributário definido desde o início.",
              },
              {
                title: "Fiscal e tributário",
                desc: "Apuração de Simples, Presumido, ISS municipal e retenções, com revisão do enquadramento.",
              },
              {
                title: "Departamento pessoal",
                desc: "Folha, admissões, rescisões, férias e eSocial.",
              },
              {
                title: "BPO financeiro",
                desc: "Contas a pagar e a receber, conciliação bancária e fluxo de caixa.",
              },
              {
                title: "Controladoria e indicadores",
                desc: "DRE gerencial, margem por cliente e projeção de caixa para decidir com número.",
              },
            ]}
          />
          <p className="mt-10 text-center text-[15px] text-cream-dim">
            Conheça o{" "}
            <Link
              to="/servicos/$slug"
              params={{ slug: "keystone-vigia" }}
              className="text-gold underline"
            >
              Keystone Vigia
            </Link>{" "}
            e o{" "}
            <Link
              to="/servicos/$slug"
              params={{ slug: "bpo-financeiro" }}
              className="text-gold underline"
            >
              BPO financeiro
            </Link>
            . Veja todos os{" "}
            <Link to="/servicos" className="text-gold underline">
              serviços
            </Link>{" "}
            ou como funciona a{" "}
            <Link to="/trocar-de-contabilidade" className="text-gold underline">
              troca de contabilidade
            </Link>
            .
          </p>
        </ServiceSection>

        <ServiceSection
          eyebrow="Como funciona"
          title="Tudo"
          titleEm="online"
          intro="Documentos, relatórios e reuniões acontecem a distância, com um responsável fixo pela sua empresa, em qualquer estado."
        >
          <ServiceStepGrid
            steps={[
              {
                title: "Diagnóstico sem custo",
                desc: "Entendemos a situação contábil e fiscal da empresa antes de qualquer proposta.",
              },
              {
                title: "Proposta clara",
                desc: "Escopo e valor por escrito, sem cobrança surpresa.",
              },
              {
                title: "Início da operação",
                desc: "Assumimos as obrigações a partir da data combinada, sem prazo perdido.",
              },
            ]}
          />
        </ServiceSection>

        <ServiceSection
          eyebrow="Perguntas frequentes"
          title="Contabilidade"
          titleEm="online"
          align="center"
          tone="navy-mid"
        >
          <ServiceFaqList items={faq} />
        </ServiceSection>

        <section className="border-t border-border-sub bg-navy py-24">
          <div className="mx-auto max-w-2xl px-8">
            <div className="text-center">
              <h2 className="section-title">
                Fale com um contador <em>online</em>
              </h2>
              <p className="mt-5 text-[15px] leading-relaxed text-cream-dim">
                Conte sobre sua empresa. Retornamos em até 24 horas úteis.
              </p>
            </div>
            {WHATSAPP_NUMBER ? (
              <div className="mt-8 text-center">
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Olá! Quero uma proposta de contabilidade.")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold"
                >
                  Chamar no WhatsApp
                </a>
              </div>
            ) : null}
            <div className="mt-10">
              <LeadForm
                origem="Contabilidade online"
                submitLabel="Quero falar com a Keystone"
                successTitle="Recebido."
                successDescription="Nossa equipe retornará em até 24 horas úteis."
                fields={[
                  { name: "nome", label: "Nome completo", type: "text", required: true },
                  { name: "email", label: "E-mail", type: "email", required: true },
                  { name: "empresa", label: "Empresa", type: "text", required: true },
                  { name: "telefone", label: "Telefone / WhatsApp", type: "tel" },
                  {
                    name: "mensagem",
                    label: "Mensagem",
                    type: "text",
                    placeholder: "Ex.: Agência, Simples Nacional, quero trocar de contador.",
                  },
                ]}
              />
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

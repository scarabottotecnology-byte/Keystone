import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { getService } from "@/content/services";
import { LeadForm } from "@/components/site/lead-form";
import { ServiceHero, ServiceSections, ServiceCTA } from "@/components/site/service-page";
import { AREAS_ATENDIDAS, SITE_URL, absoluteUrl, seo } from "@/lib/site";
import type { ServiceContent } from "@/content/services";
import { bannerSrc } from "@/components/site/banner";
import { posts } from "@/content/posts";

const IMAGEM_DO_SERVICO: Record<string, string> = {
  "keystone-vigia": "controladoria-pme-por-onde-comecar",
  "contabilidade-mensal": "documentos-para-pedir-ao-contador-antigo",
  "abertura-de-empresas": "mei-estourou-o-limite",
  "alteracao-e-encerramento": "certificado-digital-vencendo",
  "bpo-financeiro": "o-que-terceirizar-no-financeiro",
  "fiscal-e-tributario": "precificacao-e-margem-de-contribuicao",
  "regularizacao-fiscal": "certidao-positiva-o-que-fazer",
  "gestao-e-indicadores": "como-saber-se-a-empresa-da-lucro",
};

const PAGINAS_DE_PRAZO = [
  "contabilidade-mensal",
  "fiscal-e-tributario",
  "departamento-pessoal",
  "regularizacao-fiscal",
];

// Dados estruturados do serviço (schema.org): o Google e as buscas com IA leem
// o que é o serviço, quem presta e as perguntas frequentes, com a navegação
// Início > Serviços > serviço.
function serviceSchema(s: ServiceContent) {
  const url = absoluteUrl(`/servicos/${s.slug}`);
  const faq = s.sections.flatMap((sec) => (sec.kind === "faq" ? sec.items : []));
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#servico`,
        name: s.name,
        serviceType: s.name,
        description: s.seoDescription,
        url,
        provider: { "@id": `${SITE_URL}/#organizacao` },
        areaServed: AREAS_ATENDIDAS,
        inLanguage: "pt-BR",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Início", item: absoluteUrl("/") },
          { "@type": "ListItem", position: 2, name: "Serviços", item: absoluteUrl("/servicos") },
          { "@type": "ListItem", position: 3, name: s.name, item: url },
        ],
      },
      ...(faq.length
        ? [
            {
              "@type": "FAQPage",
              mainEntity: faq.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            },
          ]
        : []),
    ],
  };
}

export const Route = createFileRoute("/servicos/$slug")({
  loader: ({ params }) => {
    const service = getService(params.slug);
    if (!service) throw notFound();
    return service;
  },
  head: ({ loaderData }) =>
    loaderData
      ? {
          ...seo(`/servicos/${loaderData.slug}`, {
            title: loaderData.seoTitle,
            description: loaderData.seoDescription,
          }),
          scripts: [
            { type: "application/ld+json", children: JSON.stringify(serviceSchema(loaderData)) },
          ],
        }
      : {},
  notFoundComponent: ServiceNotFound,
  component: ServiceDetail,
});

function ServiceNotFound() {
  return (
    <div className="min-h-screen bg-navy text-cream">
      <SiteHeader />
      <main className="flex min-h-[60vh] flex-col items-center justify-center px-6 pt-32 text-center">
        <span className="eyebrow mx-auto">Serviço não encontrado</span>
        <h1 className="section-title mt-6">Essa página não existe.</h1>
        <Link to="/servicos" className="btn-gold mt-9">
          Ver todos os serviços
        </Link>
      </main>
      <SiteFooter />
    </div>
  );
}

function ServiceDetail() {
  const service = Route.useLoaderData();

  const artigos = posts.filter((p) => p.meta.service.slug === service.slug).slice(0, 4);

  return (
    <div className="min-h-screen bg-navy text-cream">
      <SiteHeader />
      <main>
        <ServiceHero
          cta={
            service.leadForm
              ? { label: service.leadForm.submitLabel, to: "#diagnostico-vigia" }
              : undefined
          }
          kicker={service.kicker}
          title={service.titlePrefix}
          titleAccent={service.titleAccent}
          description={service.heroDescription}
        />
        <img
          src={bannerSrc(IMAGEM_DO_SERVICO[service.slug] ?? "servicos")}
          alt=""
          width={1600}
          height={720}
          className="h-[220px] w-full border-t border-border-sub object-cover object-[72%_center] md:h-[460px]"
        />

        <ServiceSections sections={service.sections} />

        {PAGINAS_DE_PRAZO.includes(service.slug) ? (
          <p className="border-t border-border-sub px-8 py-10 text-center text-[15px] text-cream-dim">
            Para não perder prazo de imposto, certidão ou licença, conheça o{" "}
            <Link
              to="/servicos/$slug"
              params={{ slug: "keystone-vigia" }}
              className="text-gold underline"
            >
              Keystone Vigia
            </Link>
            .
          </p>
        ) : null}

        {artigos.length > 0 ? (
          <section className="border-t border-border-sub px-8 py-16">
            <div className="mx-auto max-w-3xl">
              <h2 className="font-display text-2xl font-medium text-cream">Leia no blog</h2>
              <ul className="mt-6 space-y-3 text-[15px]">
                {artigos.map(({ meta }) => (
                  <li key={meta.slug}>
                    <Link
                      to="/blog/$slug"
                      params={{ slug: meta.slug }}
                      className="text-gold underline underline-offset-4"
                    >
                      {meta.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ) : null}

        {service.leadForm ? (
          <section id="diagnostico-vigia" className="border-t border-border-sub bg-navy-mid py-24">
            <div className="mx-auto max-w-2xl px-8">
              <h2 className="section-title text-center">
                <em>{service.cta.title}</em>
              </h2>
              <p className="mb-10 mt-5 text-center text-[15px] leading-relaxed text-cream-dim">
                {service.cta.description}
              </p>
              <LeadForm
                origem={service.leadForm.origem}
                submitLabel={service.leadForm.submitLabel}
                successTitle="Pedido recebido"
                successDescription="Entraremos em contato para levantar os dados do diagnóstico."
                fields={[
                  { name: "nome", label: "Nome completo", type: "text", required: true },
                  { name: "email", label: "E-mail", type: "email", required: true },
                  { name: "empresa", label: "Empresa", type: "text", required: true },
                  { name: "telefone", label: "Telefone / WhatsApp", type: "tel", required: true },
                  { name: "mensagem", label: "Setor e regime tributário", type: "text" },
                ]}
              />
            </div>
          </section>
        ) : (
          <ServiceCTA title={service.cta.title} description={service.cta.description} />
        )}
      </main>
      <SiteFooter />
    </div>
  );
}

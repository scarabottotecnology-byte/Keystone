import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/site-header";
import { Banner } from "@/components/site/banner";
import { Hero } from "@/components/site/hero";
import { Ganhos } from "@/components/site/ganhos";
import { Frentes } from "@/components/site/frentes";
import { Fundador } from "@/components/site/fundador";
import { ContactForm } from "@/components/site/contact-form";
import { ParaQuem } from "@/components/site/para-quem";
import { Metodologia } from "@/components/site/metodologia";
import { Faq, faqs } from "@/components/site/faq";
import { SiteFooter } from "@/components/site/site-footer";
import { seo } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => ({
    ...seo("/", {
      title: "Contabilidade para Pequenas e Médias Empresas | Keystone",
      description:
        "Contabilidade, fiscal, folha e BPO financeiro. Santo André, ABC, Grande SP e online. Peça sua proposta.",
      ogTitle: "Keystone | Contabilidade e Controladoria",
      ogDescription:
        "Contabilidade em dia e números para decidir. Peça sua proposta em até 1 dia útil.",
    }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
    ],
  }),
  component: Landing,
});

function Landing() {
  return (
    <div className="min-h-screen bg-navy text-cream">
      <SiteHeader />
      <main>
        <Hero />
        <Banner
          image="home"
          title="Sua empresa em ordem,"
          titleEm="do imposto ao caixa."
          text="Contabilidade, folha, financeiro e controle de vencimentos com um responsável fixo, para Santo André, ABC, Grande São Paulo e online."
          cta="Ver serviços"
          to="/servicos"
          priority
        />
        <Ganhos />
        <Frentes />
        <ParaQuem />
        <Fundador />
        <Metodologia />
        <Banner
          image="blog"
          title="Dúvida sobre MEI, certidão"
          titleEm="ou contador?"
          text="Respostas diretas no blog da Keystone, com o caminho para resolver."
          cta="Ler o blog"
          to="/blog"
        />
        <ContactForm />
        <Faq />
      </main>
      <SiteFooter />
    </div>
  );
}

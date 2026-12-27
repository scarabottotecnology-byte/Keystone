import { createFileRoute, Link } from "@tanstack/react-router";
import {
  BookOpenCheck,
  Building2,
  DoorClosed,
  Wallet,
  Landmark,
  Users,
  ShieldCheck,
  UserRound,
  LineChart,
  BellRing,
  ArrowRight,
} from "lucide-react";
import { bannerSrc } from "@/components/site/banner";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { seo } from "@/lib/site";

export const Route = createFileRoute("/servicos/")({
  head: () =>
    seo("/servicos", {
      title: "Terceirizar Contabilidade e Financeiro | Keystone",
      description:
        "Contabilidade, BPO financeiro, fiscal, folha e Keystone Vigia. Santo André, ABC, Grande SP e online. Peça proposta.",
      ogTitle: "Serviços | Keystone Contabilidade",
      ogDescription:
        "Dez serviços de contabilidade e conformidade para empresas do Simples Nacional e Lucro Presumido.",
    }),
  component: ServicosIndex,
});

const services = [
  {
    slug: "keystone-vigia",
    Icon: BellRing,
    name: "Keystone Vigia — Conformidade e Vencimentos",
    desc: "Serviço de entrada: assinatura mensal que vigia vencimentos e obrigações. Contrate sozinho ou combinado com os demais.",
    tags: ["Alvarás", "Certidões", "Prazos fiscais", "A partir de R$ 297/mês"],
  },
  {
    slug: "contabilidade-mensal",
    Icon: BookOpenCheck,
    name: "Contabilidade mensal",
    desc: "Escrituração, balancete, demonstrações e obrigações acessórias.",
    tags: ["Balancete", "DRE", "ECD e ECF", "DEFIS"],
  },
  {
    slug: "abertura-de-empresas",
    Icon: Building2,
    name: "Abertura de empresas",
    desc: "Escolha do regime e do CNAE, contrato social, CNPJ, inscrições e alvarás.",
    tags: ["CNPJ", "Contrato social", "Alvará", "Conselhos"],
  },
  {
    slug: "alteracao-e-encerramento",
    Icon: DoorClosed,
    name: "Alteração e encerramento",
    desc: "Entrada e saída de sócios, mudanças cadastrais e baixa sem pendências.",
    tags: ["Alteração contratual", "Distrato", "Baixa"],
  },
  {
    slug: "bpo-financeiro",
    Icon: Wallet,
    name: "BPO financeiro",
    desc: "Contas a pagar e a receber, conciliação, fluxo de caixa e DRE gerencial.",
    tags: ["Contas a pagar", "Conciliação", "Fluxo de caixa"],
  },
  {
    slug: "fiscal-e-tributario",
    Icon: Landmark,
    name: "Fiscal e planejamento tributário",
    desc: "Apuração do Simples e do Presumido, retenções e comparação de regimes.",
    tags: ["DAS", "IRPJ e CSLL", "Reforma tributária"],
  },
  {
    slug: "departamento-pessoal",
    Icon: Users,
    name: "Departamento pessoal e folha",
    desc: "Admissão, folha, férias, 13º, rescisão e eSocial.",
    tags: ["Folha", "eSocial", "Rescisão"],
  },
  {
    slug: "regularizacao-fiscal",
    Icon: ShieldCheck,
    name: "Regularização e parcelamentos",
    desc: "Declarações em atraso, intimações, malha fina, certidões e parcelamentos.",
    tags: ["Intimações", "Certidões", "Parcelamento"],
  },
  {
    slug: "imposto-de-renda",
    Icon: UserRound,
    name: "Imposto de renda dos sócios",
    desc: "IRPF, carnê-leão e ganho de capital, alinhados aos lucros da empresa.",
    tags: ["IRPF", "Carnê-leão", "Ganho de capital"],
  },
  {
    slug: "gestao-e-indicadores",
    Icon: LineChart,
    name: "Gestão e indicadores",
    desc: "Precificação, ponto de equilíbrio, orçamento e painel mensal.",
    tags: ["Precificação", "Orçamento", "Indicadores"],
  },
];

function ServicosIndex() {
  return (
    <div className="min-h-screen bg-navy text-cream">
      <SiteHeader />
      <main>
        <section className="relative overflow-hidden px-8 pb-16 pt-36 lg:pt-44">
          <div className="relative z-10 mx-auto max-w-[1400px] text-center">
            <h1 className="section-title mx-auto max-w-3xl">
              Serviços de contabilidade para a rotina inteira da sua empresa.
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-cream-dim">
              Contrate um serviço ou deixe a rotina fiscal, contábil, de pessoal e financeira com a
              mesma equipe.
            </p>
          </div>
        </section>

        <img
          src={bannerSrc("servicos")}
          alt=""
          width={1600}
          height={720}
          className="h-[220px] w-full border-t border-border-sub object-cover object-[68%_center] md:h-[460px]"
        />

        <section className="border-t border-border-sub pb-24">
          <div className="mx-auto max-w-[1400px] px-8 pt-16">
            <div className="grid gap-px bg-border-sub md:grid-cols-2 lg:grid-cols-3">
              {services.map(({ slug, Icon, name, desc, tags }) => (
                <Link
                  key={slug}
                  to="/servicos/$slug"
                  params={{ slug }}
                  className={`group flex flex-col bg-navy-card p-10 transition-colors hover:bg-navy-light ${
                    slug === "keystone-vigia" ? "md:col-span-2 lg:col-span-3" : ""
                  }`}
                >
                  <div className="mb-6 flex h-11 w-11 items-center justify-center border border-border transition-colors group-hover:border-gold group-hover:bg-gold-dim">
                    <Icon className="h-5 w-5 text-gold" strokeWidth={1.5} />
                  </div>
                  <h2 className="font-display text-[22px] font-medium text-cream group-hover:text-gold-light">
                    {name}
                  </h2>
                  <p className="mt-3 flex-1 text-[13px] font-light leading-relaxed text-cream-dim">
                    {desc}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {tags.map((t) => (
                      <span
                        key={t}
                        className="border border-border-sub px-2.5 py-1 text-[10px] uppercase tracking-[0.1em] text-cream-mute"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="mt-7 flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-gold">
                    Ver detalhes
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-border-sub bg-navy-mid py-16">
          <div className="mx-auto flex max-w-[1400px] flex-col items-center gap-6 px-8 text-center lg:flex-row lg:justify-between lg:text-left">
            <div>
              <span className="eyebrow lg:mx-0">Já tem contador?</span>
              <h2 className="mt-4 font-display text-2xl font-medium text-cream">
                Dá pra trocar sem perder prazo nem histórico.
              </h2>
            </div>
            <Link to="/trocar-de-contabilidade" className="btn-gold shrink-0">
              Ver como funciona a troca
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

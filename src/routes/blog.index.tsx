import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { bannerSrc } from "@/components/site/banner";
import { posts } from "@/content/posts";
import { ArrowRight } from "lucide-react";
import { seo } from "@/lib/site";

export const Route = createFileRoute("/blog/")({
  head: () =>
    seo("/blog", {
      title: "Dúvidas sobre Impostos, Contador e Financeiro | Blog Keystone",
      description:
        "Respostas práticas sobre MEI, certidão, certificado digital, troca de contador e financeiro, para empresas do ABC e de todo o Brasil.",
      ogTitle: "Blog Keystone",
      ogDescription: "Respostas práticas para quem tem empresa.",
    }),
  component: BlogIndex,
});

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("pt-BR", {
    month: "short",
    year: "numeric",
  });
}

// Derivada dos posts reais: evita mostrar categoria sem nenhum artigo.
const categories = ["Todos", ...new Set(posts.map((p) => p.meta.category))];

function BlogIndex() {
  const [activeCategory, setActiveCategory] = useState("Todos");
  const filteredPosts =
    activeCategory === "Todos" ? posts : posts.filter((p) => p.meta.category === activeCategory);
  const [featured, ...rest] = filteredPosts;

  return (
    <div className="min-h-screen bg-navy text-cream">
      <SiteHeader />
      <main>
        <section className="relative overflow-hidden px-8 pb-12 pt-36 lg:pb-24 lg:pt-48">
          <img
            src={bannerSrc("blog")}
            alt=""
            width={1600}
            height={720}
            className="absolute inset-0 h-full w-full object-cover object-right opacity-30 md:opacity-100"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-r from-navy from-30% via-navy/60 via-55% to-transparent to-75%"
          />
          <div className="relative mx-auto max-w-[1400px]">
            <span className="eyebrow">Blog Keystone</span>
            <h1
              className="mt-7 font-display text-cream"
              style={{
                fontSize: "clamp(44px,6vw,76px)",
                fontWeight: 300,
                lineHeight: 1.05,
                letterSpacing: "-0.01em",
              }}
            >
              Problemas da sua empresa,
              <br />
              <em className="italic text-gold-light">com solução</em>
            </h1>
            <p className="mt-6 max-w-2xl font-accent text-lg italic text-cream-dim">
              Imposto, prazo, certidão, contador e caixa explicados em linguagem direta, com o
              caminho para resolver.
            </p>
          </div>
        </section>

        <div className="mx-auto max-w-[1400px] px-8 pb-20">
          {/* Category filters */}
          <div className="mb-10 flex flex-wrap gap-3">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={c === activeCategory}
                onClick={() => setActiveCategory(c)}
                className={`border px-5 py-2 text-[11px] font-medium uppercase tracking-[0.18em] transition-colors ${
                  c === activeCategory
                    ? "border-gold text-gold-light"
                    : "border-border-sub text-cream-mute hover:border-gold hover:text-gold-light"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          {!featured && (
            <p className="py-16 text-center text-sm text-cream-mute">
              Nenhum artigo nesta categoria ainda.
            </p>
          )}

          {/* Featured */}
          {featured && (
            <Link
              to="/blog/$slug"
              params={{ slug: featured.meta.slug }}
              className="group mb-px grid gap-px bg-border-sub md:grid-cols-2"
            >
              <div className="relative min-h-[260px] bg-navy-light md:min-h-[360px]">
                <img
                  src={bannerSrc(featured.meta.slug)}
                  alt=""
                  width={1600}
                  height={720}
                  className="absolute inset-0 h-full w-full object-cover object-[72%_center]"
                />
                <div className="absolute left-6 top-6 bg-gold px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-navy">
                  Destaque
                </div>
              </div>
              <div className="flex flex-col justify-center bg-navy-card p-14">
                <div className="text-[10px] uppercase tracking-[0.18em] text-gold">
                  {featured.meta.category} · {featured.meta.readingTime}
                </div>
                <h2 className="mt-4 font-display text-3xl font-medium leading-tight text-cream transition-colors group-hover:text-gold-light">
                  {featured.meta.title}
                </h2>
                <p className="mt-4 text-sm font-light leading-relaxed text-cream-dim">
                  {featured.meta.description}
                </p>
                <span className="btn-gold mt-7 self-start">
                  Ler artigo
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          )}

          {/* Grid */}
          {rest.length > 0 && (
            <div className="mt-px grid gap-px bg-border-sub md:grid-cols-2 lg:grid-cols-3">
              {rest.map(({ meta }) => (
                <Link
                  key={meta.slug}
                  to="/blog/$slug"
                  params={{ slug: meta.slug }}
                  className="group flex flex-col bg-navy-card transition-colors hover:bg-navy-light"
                >
                  <img
                    src={bannerSrc(meta.slug)}
                    alt=""
                    width={1600}
                    height={720}
                    loading="lazy"
                    className="aspect-[16/9] w-full border-b border-border-sub object-cover object-[72%_center]"
                  />
                  <div className="px-7 pb-5 pt-6 text-[10px] uppercase tracking-[0.18em] text-gold">
                    {meta.category} · {meta.readingTime}
                  </div>
                  <h3 className="px-7 pb-3.5 font-display text-[22px] font-medium leading-snug text-cream group-hover:text-gold-light">
                    {meta.title}
                  </h3>
                  <p className="flex-1 px-7 pb-5 text-[13px] font-light leading-relaxed text-cream-mute">
                    {meta.description}
                  </p>
                  <div className="flex items-center justify-between border-t border-border-sub px-7 py-4">
                    <span className="text-[11px] tracking-wide text-cream-mute">
                      {formatDate(meta.date)}
                    </span>
                    <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-gold">
                      Ler →
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>

        <section className="border-t border-border-sub bg-navy-mid py-20">
          <div className="mx-auto max-w-[1400px] px-8">
            <h2 className="section-title" style={{ fontSize: "clamp(32px,4vw,52px)" }}>
              Prefere que a gente <em>resolva?</em>
            </h2>
            <p className="mt-5 max-w-2xl text-[15px] font-light text-cream-dim">
              Contabilidade, BPO financeiro, regularização e controle de vencimentos para empresas
              de Santo André, ABC, Grande São Paulo e online.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/contato" className="btn-gold">
                Pedir proposta
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link to="/servicos" className="btn-ghost">
                Ver serviços
              </Link>
              <Link to="/diagnostico" className="btn-ghost">
                Diagnóstico grátis
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

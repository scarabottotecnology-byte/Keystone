import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { bannerSrc } from "@/components/site/banner";
import { getPost, posts } from "@/content/posts";
import { absoluteUrl, canonical, SITE_URL, WHATSAPP_NUMBER } from "@/lib/site";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = getPost(params.slug);
    if (!post) throw notFound();
    return { meta: post.meta };
  },
  head: ({ loaderData }) =>
    loaderData
      ? {
          meta: [
            {
              // Sufixo da marca só quando cabe nos ~60 caracteres que o Google mostra.
              title:
                loaderData.meta.seoTitle ??
                (loaderData.meta.title.length <= 48
                  ? `${loaderData.meta.title} | Keystone`
                  : loaderData.meta.title),
            },
            { name: "description", content: loaderData.meta.description },
            { property: "og:title", content: loaderData.meta.title },
            { property: "og:description", content: loaderData.meta.description },
            { property: "og:type", content: "article" },
            {
              property: "og:image",
              content: absoluteUrl(`/banners/og/${loaderData.meta.slug}.png`),
            },
            {
              name: "twitter:image",
              content: absoluteUrl(`/banners/og/${loaderData.meta.slug}.png`),
            },
            { property: "og:image:width", content: "1200" },
            { property: "og:image:height", content: "540" },
            { property: "og:url", content: absoluteUrl(`/blog/${loaderData.meta.slug}`) },
            { property: "article:published_time", content: loaderData.meta.date },
          ],
          links: [canonical(`/blog/${loaderData.meta.slug}`)],
          scripts: [
            {
              type: "application/ld+json",
              children: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "BlogPosting",
                headline: loaderData.meta.title,
                description: loaderData.meta.description,
                datePublished: loaderData.meta.date,
                author: { "@id": `${SITE_URL}/#organizacao` },
                publisher: { "@id": `${SITE_URL}/#organizacao` },
                mainEntityOfPage: absoluteUrl(`/blog/${loaderData.meta.slug}`),
                inLanguage: "pt-BR",
              }),
            },
            {
              type: "application/ld+json",
              children: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "BreadcrumbList",
                itemListElement: [
                  ["Início", "/"],
                  ["Blog", "/blog"],
                  [loaderData.meta.title, `/blog/${loaderData.meta.slug}`],
                ].map(([name, path], i) => ({
                  "@type": "ListItem",
                  position: i + 1,
                  name,
                  item: absoluteUrl(path),
                })),
              }),
            },
            ...(loaderData.meta.faq
              ? [
                  {
                    type: "application/ld+json",
                    children: JSON.stringify({
                      "@context": "https://schema.org",
                      "@type": "FAQPage",
                      mainEntity: loaderData.meta.faq.map((f) => ({
                        "@type": "Question",
                        name: f.q,
                        acceptedAnswer: { "@type": "Answer", text: f.a },
                      })),
                    }),
                  },
                ]
              : []),
          ],
        }
      : {},
  notFoundComponent: NotFound,
  errorComponent: NotFound,
  component: PostPage,
});

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

function PostCta({ service, title }: { service: { slug: string; label: string }; title: string }) {
  return (
    <aside className="mt-14 border border-border bg-navy-card p-8">
      <h2 className="font-display text-2xl font-medium text-cream">
        Quer resolver isso na sua empresa?
      </h2>
      <p className="mt-3 text-sm font-light text-cream-dim">
        Conte sua situação. Respondemos com proposta em até 1 dia útil.
      </p>
      <div className="mt-6 flex flex-wrap gap-4">
        <Link to="/contato" className="btn-gold">
          {service.label}
        </Link>
        {WHATSAPP_NUMBER ? (
          <a
            className="btn-ghost"
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Olá! Li o artigo "${title}" e quero ajuda.`)}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Falar no WhatsApp
          </a>
        ) : null}
        <Link to="/servicos/$slug" params={{ slug: service.slug }} className="btn-ghost">
          Ver o serviço
        </Link>
      </div>
    </aside>
  );
}

function NotFound() {
  return (
    <div className="min-h-screen bg-navy text-cream">
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-8 py-40 text-center">
        <h1 className="section-title">
          Artigo <em>não encontrado</em>
        </h1>
        <p className="mt-4 text-cream-dim">
          Esse conteúdo pode ter sido movido ou ainda não foi publicado.
        </p>
        <Link to="/blog" className="btn-ghost mt-8 inline-flex">
          ← Voltar para o blog
        </Link>
      </main>
      <SiteFooter />
    </div>
  );
}

function PostPage() {
  const { slug } = Route.useParams();
  const post = getPost(slug);
  if (!post) return <NotFound />;
  const { meta, default: Body } = post;
  // Primeiro os artigos que levam ao mesmo serviço.
  const sameService = (p: (typeof posts)[number]) =>
    Number(p.meta.service.slug === meta.service.slug);
  const others = posts
    .filter((p) => p.meta.slug !== slug)
    .sort((a, b) => sameService(b) - sameService(a))
    .slice(0, 2);

  return (
    <div className="min-h-screen bg-navy text-cream">
      <SiteHeader />
      <main>
        <article>
          <header className="border-b border-border-sub px-8 pb-16 pt-36 lg:pt-48">
            <div className="mx-auto max-w-3xl">
              <Link
                to="/blog"
                className="text-[11px] font-medium uppercase tracking-[0.2em] text-gold hover:text-gold-light"
              >
                ← Blog Keystone
              </Link>
              <h1
                className="mt-7 font-display text-cream"
                style={{
                  fontSize: "clamp(34px,4.5vw,58px)",
                  fontWeight: 400,
                  lineHeight: 1.15,
                  letterSpacing: "-0.01em",
                }}
              >
                {meta.title}
              </h1>
              <div className="mt-7 flex flex-wrap gap-3 text-[11px] uppercase tracking-[0.18em] text-cream-mute">
                <span className="text-gold">{meta.category}</span>
                <span aria-hidden>·</span>
                <span>{formatDate(meta.date)}</span>
                <span aria-hidden>·</span>
                <span>{meta.readingTime}</span>
                <span aria-hidden>·</span>
                <span>{meta.author}</span>
              </div>
            </div>
          </header>

          <div className="mx-auto max-w-3xl px-8 py-12 md:py-20">
            <img
              src={bannerSrc(meta.slug)}
              alt=""
              width={1600}
              height={720}
              className="mb-12 aspect-[16/9] w-full border border-border-sub object-cover object-[72%_center]"
            />
            <div className="post-body text-[16px] leading-[1.85] text-cream-dim">
              <Body />
              {meta.faq && (
                <>
                  <h2>Perguntas frequentes</h2>
                  {meta.faq.map((f) => (
                    <div key={f.q}>
                      <h3>{f.q}</h3>
                      <p>{f.a}</p>
                    </div>
                  ))}
                </>
              )}
            </div>
            <PostCta service={meta.service} title={meta.title} />
          </div>
        </article>

        {others.length > 0 && (
          <section className="border-t border-border-sub bg-navy-mid">
            <div className="mx-auto max-w-[1400px] px-8 py-20">
              <span className="eyebrow">Continue lendo</span>
              <div className="mt-8 grid gap-px bg-border-sub md:grid-cols-2">
                {others.map(({ meta: m }) => (
                  <Link
                    key={m.slug}
                    to="/blog/$slug"
                    params={{ slug: m.slug }}
                    className="group bg-navy-card p-10 transition-colors hover:bg-navy-light"
                  >
                    <div className="text-[10px] uppercase tracking-[0.18em] text-gold">
                      {m.category} · {m.readingTime}
                    </div>
                    <h3 className="mt-3 font-display text-2xl font-medium text-cream group-hover:text-gold-light">
                      {m.title}
                    </h3>
                    <p className="mt-3 text-[13px] font-light text-cream-dim">{m.description}</p>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}

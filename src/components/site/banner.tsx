import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

/** Ilustrações em public/banners, geradas por scripts/gerar_banners.py. */
export const bannerSrc = (name: string) => `/banners/${name}.svg`;

/** Faixa com ilustração: texto à esquerda no computador, abaixo da imagem no celular. */
export function Banner({
  image,
  title,
  titleEm,
  text,
  cta,
  to,
  priority = false,
}: {
  image: string;
  title: string;
  titleEm: string;
  text: string;
  cta: string;
  to: "/contato" | "/servicos" | "/diagnostico" | "/blog";
  priority?: boolean;
}) {
  return (
    <section className="relative border-y border-border-sub bg-navy">
      <img
        src={bannerSrc(image)}
        alt=""
        width={1600}
        height={720}
        loading={priority ? "eager" : "lazy"}
        className="aspect-[4/3] w-full object-cover object-[72%_center] md:absolute md:inset-0 md:aspect-auto md:h-full"
      />
      <div className="relative mx-auto max-w-[1400px] px-8 py-10 md:py-28">
        <div className="md:max-w-[46%]">
          <h2 className="section-title" style={{ fontSize: "clamp(32px,3.6vw,52px)" }}>
            {title} <em>{titleEm}</em>
          </h2>
          <p className="mt-5 text-[15px] leading-relaxed text-cream-dim">{text}</p>
          <Link to={to} className="btn-gold mt-8 inline-flex">
            {cta}
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}

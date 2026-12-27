import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { fotoUrl } from "./fotos";

/** Foto do Pexels; a ilustração em public/banners aparece se a foto não carregar. */
export function Foto({
  name,
  className,
  priority = false,
}: {
  name: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <img
      src={fotoUrl(name)}
      alt=""
      width={1600}
      height={720}
      loading={priority ? "eager" : "lazy"}
      style={{ background: `url(/banners/${name}.svg) center / cover` }}
      className={`object-cover brightness-[.85] ${className ?? ""}`}
    />
  );
}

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
      <Foto
        name={image}
        priority={priority}
        className="aspect-[4/3] w-full md:absolute md:inset-0 md:aspect-auto md:h-full"
      />
      <div
        aria-hidden
        className="absolute inset-0 hidden bg-gradient-to-r from-navy from-30% via-navy/85 via-50% to-navy/10 md:block"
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

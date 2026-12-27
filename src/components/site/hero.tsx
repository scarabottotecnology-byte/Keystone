import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Foto } from "./banner";

// Exemplo ilustrativo: para onde vão R$ 100 mil vendidos. `de` e `ate` em % da barra.
const cascata = [
  { nome: "Você vendeu", valor: "R$ 100.000", de: 0, ate: 100, tom: "bg-cream/85" },
  { nome: "Impostos", valor: "− R$ 9.500", de: 90.5, ate: 100, tom: "bg-red-bright" },
  { nome: "Custo do que vendeu", valor: "− R$ 48.000", de: 42.5, ate: 90.5, tom: "bg-red-bright" },
  { nome: "Folha e despesas", valor: "− R$ 31.000", de: 11.5, ate: 42.5, tom: "bg-red-bright" },
];

export function Hero() {
  return (
    <section
      id="hero"
      className="relative isolate flex overflow-hidden bg-navy px-6 pb-16 pt-28 md:px-8 lg:min-h-[100svh] lg:items-center lg:pb-16 lg:pt-28"
    >
      <Foto name="home" priority className="hero-foto absolute inset-0 -z-20 h-full w-full" />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-b from-navy/80 via-navy/85 to-navy lg:bg-gradient-to-r lg:from-navy lg:via-navy/85 lg:to-navy/45"
      />
      <div className="mx-auto grid w-full max-w-[1400px] gap-12 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-16">
        <div className="min-w-0">
          <h1 className="font-display text-cream">
            <span className="hero-entra block font-sans text-[11px] font-semibold uppercase leading-relaxed tracking-[0.22em] text-gold">
              Contabilidade em Santo André, ABC e online
            </span>
            <span
              className="hero-entra mt-5 block font-semibold leading-[0.92] tracking-[-0.02em]"
              style={{ fontSize: "clamp(56px, 7.6vw, 112px)", animationDelay: "0.1s" }}
            >
              Vendeu muito.
              <br />
              <em className="font-medium italic text-gold">E sobrou?</em>
            </span>
          </h1>
          <p
            className="hero-entra mt-6 max-w-xl text-lg leading-relaxed text-cream md:text-xl"
            style={{ animationDelay: "0.25s" }}
          >
            Fechamos o mês no prazo e mostramos quanto sua empresa realmente ganhou.
          </p>
          <div
            className="hero-entra mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4"
            style={{ animationDelay: "0.35s" }}
          >
            <Link to="/contato" className="btn-gold justify-center">
              Pedir proposta
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
            </Link>
            <Link to="/diagnostico" className="btn-ghost justify-center">
              Fazer diagnóstico grátis
            </Link>
          </div>
          <p className="mt-4 text-xs text-cream-dim">
            Resposta em até 1 dia útil. Sem compromisso.
          </p>
        </div>

        <figure className="min-w-0 border border-gold/30 bg-navy/75 p-5 shadow-2xl backdrop-blur-md sm:p-8">
          <ul className="grid gap-4">
            {cascata.map((l, i) => (
              <li key={l.nome}>
                <div className="flex items-baseline justify-between gap-3 text-[13px]">
                  <span className="text-cream-dim">{l.nome}</span>
                  <span className="font-semibold tabular-nums text-cream">{l.valor}</span>
                </div>
                <div className="relative mt-2 h-2.5 bg-cream/10">
                  <span
                    className={`hero-barra absolute inset-y-0 ${l.tom}`}
                    style={{
                      left: `${l.de}%`,
                      width: `${l.ate - l.de}%`,
                      animationDelay: `${0.4 + i * 0.35}s`,
                    }}
                  />
                </div>
              </li>
            ))}
          </ul>
          <div
            className="hero-entra mt-6 border-t border-gold/30 pt-5"
            style={{ animationDelay: "1.8s" }}
          >
            <p className="text-sm text-gold">Sobrou de verdade</p>
            <p
              className="font-display font-semibold leading-none tabular-nums text-gold"
              style={{ fontSize: "clamp(52px, 6vw, 84px)" }}
            >
              R$ 11.500
            </p>
          </div>
          <figcaption className="mt-4 text-[11px] leading-relaxed text-cream-mute">
            Exemplo ilustrativo. O resultado muda conforme o regime tributário e a operação.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

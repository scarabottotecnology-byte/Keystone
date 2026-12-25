import { Reveal, RevealGroup, RevealItem } from "@/components/site/reveal";
import { KeystoneMonogram } from "@/components/site/keystone-monogram";

export function Fundador() {
  return (
    <section id="sobre" className="border-t border-border-sub py-28">
      <div className="mx-auto grid max-w-[1400px] gap-16 px-6 md:px-8 lg:grid-cols-[1fr_1.15fr] lg:gap-24">
        <Reveal>
          <h2 className="section-title">
            Quem cuida dos <em>seus números</em>
          </h2>

          <div className="mt-10 flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center border border-border">
              <KeystoneMonogram size={28} />
            </div>
            <div>
              <p className="font-display text-xl font-medium text-cream">Jefferson Scarabotto</p>
              <p className="text-[11px] uppercase tracking-[0.2em] text-cream-mute">
                Fundador da Keystone
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal>
          <div className="space-y-4 text-[15px] font-light leading-relaxed text-cream-dim">
            <p>
              A Keystone existe para levar esse mesmo rigor a empresas que não têm, e nem precisam
              ter, um departamento de controladoria. Você recebe a rotina contábil de um escritório
              e uma leitura de resultado todo mês.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

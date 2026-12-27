import { CalendarDays } from "lucide-react";

const obligations = [
  { when: "5º dia útil", what: "Pagamento da folha" },
  { when: "Dia 20", what: "DAS do Simples Nacional" },
  { when: "Dia 20", what: "FGTS e contribuição previdenciária" },
  { when: "Último dia útil", what: "DCTFWeb" },
  { when: "Trimestral", what: "IRPJ e CSLL do Lucro Presumido" },
  { when: "Todo mês", what: "Fechamento e relatório para você" },
];

export function AgendaDoMes() {
  return (
    <section className="bg-navy px-6 py-16 md:px-8 md:py-24">
      <div className="mx-auto grid max-w-[1400px] gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-center lg:gap-20">
        <div>
          <h2 className="section-title">
            O que acontece <em>todo mês</em> na sua empresa
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-cream-dim">
            A Keystone une a rotina de um escritório de contabilidade (fiscal, folha e BPO
            financeiro) à controladoria praticada em grandes grupos. Você deixa de só pagar imposto
            e passa a decidir preço, contratação e investimento com números confiáveis.
          </p>
        </div>
        <div className="border border-border bg-navy-card">
          <div className="flex items-center gap-3 border-b border-border-sub px-6 py-5">
            <CalendarDays aria-hidden className="h-5 w-5 shrink-0 text-gold" strokeWidth={1.5} />
            <p className="text-sm font-semibold text-cream">Agenda que passa a ser nossa</p>
          </div>
          <ul className="divide-y divide-border-sub">
            {obligations.map((o) => (
              <li
                key={o.what}
                className="grid grid-cols-[5.5rem_1fr_auto] items-center gap-3 px-5 py-4 text-[13px] sm:grid-cols-[7.5rem_1fr_auto] sm:gap-4 sm:px-6"
              >
                <span className="text-cream-mute">{o.when}</span>
                <span className="text-cream">{o.what}</span>
                <span className="border border-border-sub px-2 py-1 text-[11px] text-gold">
                  Cuidamos
                </span>
              </li>
            ))}
          </ul>
          <p className="border-t border-border-sub px-6 py-4 text-[11px] leading-relaxed text-cream-mute">
            Datas gerais. Mudam em feriados e conforme o município, e conferimos a cada competência.
          </p>
        </div>
      </div>
    </section>
  );
}

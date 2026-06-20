"use client";

import { FormulaStrip } from "@/components/product/formula-strip";
import { RevealOnScroll } from "@/components/ui/reveal-on-scroll";

const statements = [
  {
    index: "01",
    title: "Full INCI disclosure",
    body: "Every ingredient listed in order of concentration. Chemical names included — because that's what actually goes on your skin.",
  },
  {
    index: "02",
    title: "Exact percentages",
    body: "Active concentrations published on every label. If it's 2% salicylic acid, we say 2% — not 'salicylic acid complex.'",
  },
  {
    index: "03",
    title: "Plain-language explanations",
    body: "Each ingredient comes with a clear explanation of what it does and why it's in the formula. Science, translated.",
  },
];

export function HowDifferent() {
  return (
    <section className="border-t border-line bg-paper py-16 md:py-24">
      <div className="page-container">
        <RevealOnScroll>
          <div className="max-w-2xl">
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
              07 — Philosophy
            </p>
            <h2 className="mt-3 font-display text-3xl md:text-4xl lg:text-5xl">
              Transparency, not opacity
            </h2>
            <p className="mt-4 text-muted-foreground">
              Three principles that guide every formula we make.
            </p>
          </div>
        </RevealOnScroll>

        <div className="mt-12 grid gap-0 md:grid-cols-3 md:gap-8">
          {statements.map((item, index) => (
            <RevealOnScroll key={item.title} delay={index * 0.1}>
              <div className="border-t border-line py-10 md:border-t-0 md:py-0 md:pt-0">
                <span className="font-mono text-[10px] text-moss">
                  {item.index}
                </span>
                <h3 className="mt-3 font-display text-xl md:text-2xl">
                  {item.title}
                </h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">
                  {item.body}
                </p>
                {index < statements.length - 1 && (
                  <FormulaStrip variant="divider" className="mt-10 md:hidden" />
                )}
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}

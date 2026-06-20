"use client";

import { Truck, RotateCcw, ShieldCheck, FlaskConical, Star } from "lucide-react";
import { homeStats, pressLogos } from "@/lib/home-content";
import { RevealOnScroll } from "@/components/ui/reveal-on-scroll";

const items = [
  {
    icon: FlaskConical,
    label: "Full INCI disclosure",
    detail: "Every ingredient, every label",
  },
  {
    icon: Truck,
    label: "Free shipping $50+",
    detail: "On all domestic orders",
  },
  {
    icon: RotateCcw,
    label: "30-day returns",
    detail: "Hassle-free policy",
  },
  {
    icon: ShieldCheck,
    label: "Secure checkout",
    detail: "Encrypted & protected",
  },
];

export function TrustBar() {
  return (
    <section className="border-b border-line bg-paper">
      <RevealOnScroll>
        <div className="border-b border-line bg-stone px-5 py-5 sm:px-6 md:px-8">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 md:flex-row">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-0.5" aria-hidden>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-3.5 w-3.5 fill-clay text-clay"
                  />
                ))}
              </div>
              <p className="text-sm text-ink">
                <span className="font-mono text-base">{homeStats.avgRating}</span>
                <span className="text-muted-foreground">
                  {" "}
                  from {homeStats.reviewCount.toLocaleString()} verified reviews
                </span>
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-8 md:gap-10">
              {pressLogos.map((logo) => (
                <span
                  key={logo.name}
                  className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground/60 transition-colors hover:text-ink"
                  title={logo.name}
                >
                  {logo.abbr}
                </span>
              ))}
            </div>
          </div>
        </div>
      </RevealOnScroll>

      <div className="editorial-grid mx-auto max-w-7xl px-5 sm:px-6 md:px-0">
        <div className="grid divide-y divide-line md:grid-cols-4 md:divide-x md:divide-y-0">
          {items.map(({ icon: Icon, label, detail }) => (
            <RevealOnScroll key={label} className="h-full">
              <div className="flex h-full items-start gap-4 bg-paper px-6 py-8 md:px-8">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line bg-stone">
                  <Icon className="h-4 w-4 text-moss" aria-hidden />
                </div>
                <div>
                  <p className="text-sm font-medium text-ink">{label}</p>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    {detail}
                  </p>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}

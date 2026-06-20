"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { products } from "@/lib/data";
import { beforeAfterCases, modelImages } from "@/lib/home-content";
import { RevealOnScroll } from "@/components/ui/reveal-on-scroll";
import { WatchFilmButton } from "@/components/product/product-video-modal";

const caseImages = [
  modelImages.ritual,
  modelImages.lifestyle,
  modelImages.routine,
];

export function HomeSeeAction() {
  const featured = products.find((p) => p.slug === "barrier-repair-moisturizer")!;

  return (
    <section className="border-t border-line bg-ink">
      <div className="page-container">
        <RevealOnScroll>
          <div className="flex flex-col gap-6 border-b border-paper/10 py-16 md:flex-row md:items-end md:justify-between md:py-20">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-moss">
                06 — Results
              </p>
              <h2 className="mt-3 font-display text-3xl text-paper md:text-5xl">
                See it in action
              </h2>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-paper/60">
                Real routines, disclosed formulas. Individual results vary —
                every case shows the product and timeline.
              </p>
            </div>
            <WatchFilmButton
              product={featured}
              variant="ghost-light"
              className="w-fit shrink-0 rounded-full border-paper/20 text-paper hover:bg-paper/10 hover:text-paper"
            />
          </div>
        </RevealOnScroll>

        {/* Large lifestyle feature */}
        <RevealOnScroll>
          <div className="relative mb-10 aspect-21/9 overflow-hidden rounded-2xl md:mb-14">
            <Image
              src={modelImages.lifestyle}
              alt="Woman applying Lumière SPF in morning light"
              fill
              className="object-cover"
              sizes="(max-width: 1280px) 100vw, 1280px"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-linear-to-r from-ink/80 via-ink/30 to-transparent" />
            <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-12">
              <p className="font-mono text-[10px] uppercase tracking-widest text-moss">
                Shop the look
              </p>
              <p className="mt-2 max-w-md font-display text-2xl text-paper md:text-3xl">
                Morning protection, fully disclosed mineral filters
              </p>
            </div>
          </div>
        </RevealOnScroll>

        <div className="grid gap-4 pb-16 md:grid-cols-3 md:gap-6 md:pb-24">
          {beforeAfterCases.map((item, i) => (
            <RevealOnScroll key={item.id} delay={i * 0.08}>
              <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-paper/10 bg-ink">
                <div className="relative aspect-4/3 overflow-hidden bg-stone">
                  <Image
                    src={caseImages[i] ?? featured.image}
                    alt={`${item.product} routine results`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 33vw"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/30 to-transparent" />
                  <span className="absolute left-4 top-4 rounded-full bg-paper/90 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-ink">
                    {item.label}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-moss">
                    {item.concern}
                  </p>
                  <h3 className="mt-2 font-display text-xl text-paper">
                    {item.product}
                  </h3>
                  <div className="mt-4 space-y-3 text-sm">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-paper/40">
                        Before
                      </p>
                      <p className="mt-1 text-paper/70">{item.before}</p>
                    </div>
                    <ArrowRight
                      className="h-4 w-4 text-clay"
                      aria-hidden
                    />
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-paper/40">
                        After
                      </p>
                      <p className="mt-1 text-paper/90">{item.after}</p>
                    </div>
                  </div>
                </div>
              </article>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}

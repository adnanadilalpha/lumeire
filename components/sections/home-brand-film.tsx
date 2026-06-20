"use client";

import Image from "next/image";
import { products } from "@/lib/data";
import { WatchFilmButton } from "@/components/product/product-video-modal";
import { RevealOnScroll } from "@/components/ui/reveal-on-scroll";
import { limitedBatchNote, modelImages } from "@/lib/home-content";

export function HomeBrandFilm() {
  const featured = products.find((p) => p.slug === "hydrating-serum")!;

  return (
    <section className="border-y border-line bg-paper">
      <div className="page-container">
        <RevealOnScroll>
          <div className="editorial-grid grid lg:grid-cols-2">
            {/* Model lifestyle + video — editorial film section */}
            <div className="relative min-h-[420px] overflow-hidden border-b border-line bg-ink lg:min-h-[560px] lg:border-b-0 lg:border-r">
              <Image
                src={modelImages.routine}
                alt="Morning skincare routine with Lumière products"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                loading="lazy"
              />
              <div className="grain absolute inset-0 bg-linear-to-tr from-ink/70 via-ink/20 to-transparent" />
              <div className="absolute inset-0 flex items-center justify-center">
                <WatchFilmButton
                  product={featured}
                  variant="ghost-light"
                  className="rounded-full border-paper/30 bg-ink/50 px-8 text-paper backdrop-blur-sm hover:bg-ink/70 hover:text-paper"
                />
              </div>
              <p className="absolute bottom-6 left-6 font-mono text-[10px] uppercase tracking-widest text-paper/70">
                {limitedBatchNote}
              </p>
              <div className="absolute bottom-6 right-6 hidden rounded-full border border-paper/20 bg-ink/40 px-4 py-2 backdrop-blur-sm md:block">
                <p className="font-mono text-[10px] uppercase tracking-wider text-paper/80">
                  2 min · formula film
                </p>
              </div>
            </div>

            <div className="flex flex-col justify-center bg-paper px-6 py-14 md:px-12 lg:py-20">
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                02 — See it in action
              </p>
              <h2 className="mt-4 font-display text-3xl leading-tight md:text-4xl lg:text-5xl">
                Every active, disclosed on camera
              </h2>
              <p className="mt-5 max-w-md leading-relaxed text-muted-foreground">
                Our formula films walk through exact concentrations — not
                marketing claims. Watch how {featured.keyIngredient} works in{" "}
                {featured.name}, then shop with full INCI transparency.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <WatchFilmButton product={featured} />
                <p className="font-mono text-xs text-muted-foreground">
                  No audio required
                </p>
              </div>

              <dl className="mt-12 grid grid-cols-2 gap-8 border-t border-line pt-10">
                <div>
                  <dt className="font-display text-3xl text-ink">100%</dt>
                  <dd className="mt-2 text-sm text-muted-foreground">
                    INCI listed on every label
                  </dd>
                </div>
                <div>
                  <dt className="font-display text-3xl text-ink">0</dt>
                  <dd className="mt-2 text-sm text-muted-foreground">
                    Proprietary blends
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RevealOnScroll } from "@/components/ui/reveal-on-scroll";
import { products } from "@/lib/data";
import { formatPrice } from "@/lib/utils";
import { useCartStore } from "@/lib/store";
import { IngredientBar } from "@/components/product/formula-strip";
import { modelImages } from "@/lib/home-content";

export function HomeEditorial() {
  const kit = products.find((p) => p.slug === "transparency-starter-kit")!;
  const addItem = useCartStore((s) => s.addItem);
  const ritualProducts = products.filter((p) =>
    ["hydrating-serum", "barrier-repair-moisturizer", "clarifying-gel-cleanser"].includes(
      p.slug
    )
  );

  return (
    <section className="border-t border-line bg-stone">
      <div className="page-container">
        {/* Daily ritual — Glownest split editorial */}
        <div className="editorial-grid border-b border-line">
          <div className="grid lg:grid-cols-2">
            <div className="flex flex-col justify-center border-b border-line bg-stone px-4 py-14 md:px-8 lg:border-b-0 lg:border-r lg:py-20">
              <RevealOnScroll>
                <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                  04 — Your daily ritual
                </p>
                <h2 className="mt-4 font-display text-3xl md:text-4xl lg:text-5xl">
                  Three steps. Full disclosure.
                </h2>
                <p className="mt-4 max-w-md leading-relaxed text-muted-foreground">
                  Cleanse, treat, moisturize — every formula in your routine
                  lists exact actives and concentrations. No guesswork.
                </p>
                <Button variant="outline" asChild size="lg" className="mt-8 w-fit">
                  <Link href="/shop">
                    View all products
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </Button>
              </RevealOnScroll>

              <div className="mt-12 grid grid-cols-3 gap-3 border-t border-line pt-10">
                {ritualProducts.map((product, i) => (
                  <RevealOnScroll key={product.id} delay={i * 0.06}>
                    <Link
                      href={`/shop/${product.slug}`}
                      className="group block border border-line bg-paper p-3 no-underline transition-colors hover:border-moss hover:no-underline"
                    >
                      <div className="relative aspect-square overflow-hidden bg-stone">
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none"
                          sizes="(max-width: 1024px) 30vw, 15vw"
                        />
                      </div>
                      <p className="mt-2 font-mono text-[9px] uppercase tracking-wider text-muted-foreground">
                        Step {i + 1}
                      </p>
                      <p className="mt-0.5 line-clamp-2 text-xs font-medium text-ink group-hover:text-moss">
                        {product.name}
                      </p>
                    </Link>
                  </RevealOnScroll>
                ))}
              </div>
            </div>

            <RevealOnScroll delay={0.08}>
              <div className="relative min-h-[480px] lg:min-h-full">
                <Image
                  src={modelImages.editorial}
                  alt="Model applying Lumière moisturizer in editorial beauty lighting"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-linear-to-t from-ink/50 via-transparent to-transparent" />
                <div className="absolute bottom-8 left-8 right-8">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-paper/70">
                    Clinical warmth
                  </p>
                  <p className="mt-2 max-w-xs font-display text-2xl text-paper">
                    Real skin. Real routines.
                  </p>
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </div>

        {/* Editor's pick kit */}
        <div className="py-16 md:py-24">
          <RevealOnScroll>
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
              Editor&apos;s pick
            </p>
          </RevealOnScroll>

          <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-16">
            <RevealOnScroll delay={0.05}>
              <div className="relative aspect-4/5 overflow-hidden rounded-2xl bg-stone lg:aspect-auto lg:min-h-[520px]">
                <Image
                  src={kit.image}
                  alt={kit.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay={0.1}>
              <div className="flex flex-col justify-center">
                <span className="inline-flex w-fit rounded-full bg-ink px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-paper">
                  Best value
                </span>
                <h2 className="mt-4 font-display text-3xl md:text-4xl lg:text-5xl">
                  {kit.name}
                </h2>
                <p className="mt-4 leading-relaxed text-muted-foreground">
                  {kit.description}
                </p>
                <p className="mt-4 font-mono text-xl">{formatPrice(kit.price)}</p>

                <div className="mt-8 space-y-3 border-t border-line pt-8">
                  {kit.ingredients.slice(0, 3).map((ing) => (
                    <IngredientBar
                      key={ing.id}
                      name={ing.name}
                      percentage={ing.percentage || 0}
                      highlight={ing.isKey}
                    />
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <Button onClick={() => addItem(kit.id)} size="lg">
                    Add to bag · {formatPrice(kit.price)}
                  </Button>
                  <Button variant="secondary" asChild size="lg">
                    <Link href={`/shop/${kit.slug}`}>View details</Link>
                  </Button>
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </div>
    </section>
  );
}

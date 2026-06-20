"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Product } from "@/lib/types";
import { formatPrice } from "@/lib/utils";

interface ProductRangeCarouselProps {
  products: Product[];
  currentSlug?: string;
}

export function ProductRangeCarousel({
  products,
  currentSlug,
}: ProductRangeCarouselProps) {
  const items = products.filter((p) => p.slug !== currentSlug);

  return (
    <section className="border-t border-line bg-stone py-16 md:py-24">
      <div className="page-container">
        <div className="flex items-end justify-between gap-6 border-b border-line pb-6">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
              The range
            </p>
            <h2 className="mt-2 font-display text-3xl md:text-4xl">
              Complete your routine
            </h2>
          </div>
          <Link
            href="/shop"
            className="hidden items-center gap-1 text-sm text-ink no-underline hover:text-moss md:inline-flex"
          >
            Shop all
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>

        <div className="mt-8 flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-none md:gap-8">
          {items.map((product) => (
            <Link
              key={product.id}
              href={`/shop/${product.slug}`}
              className="group w-[min(70vw,220px)] shrink-0 snap-start no-underline hover:no-underline"
            >
              <div className="relative aspect-3/4 overflow-hidden bg-paper">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transform-none"
                  sizes="220px"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-ink/0 transition-colors group-hover:bg-ink/5 motion-reduce:transition-none"
                  aria-hidden
                />
              </div>
              <p className="mt-4 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                {product.category}
              </p>
              <h3 className="mt-1 font-display text-lg text-ink transition-colors group-hover:text-moss">
                {product.name}
              </h3>
              <p className="mt-1 font-mono text-sm text-ink">
                {formatPrice(product.price)}
              </p>
            </Link>
          ))}
        </div>
        <p className="mt-3 font-mono text-[10px] uppercase tracking-wider text-muted-foreground md:hidden">
          Swipe to explore
        </p>
        <p className="mt-3 hidden font-mono text-[10px] uppercase tracking-wider text-muted-foreground md:block">
          Drag to explore
        </p>
      </div>
    </section>
  );
}

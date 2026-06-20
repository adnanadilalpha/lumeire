"use client";

import Link from "next/link";
import { FREE_SHIPPING_THRESHOLD } from "@/lib/data";
import { formatPrice } from "@/lib/utils";
import { RevealOnScroll } from "@/components/ui/reveal-on-scroll";

export function HomePromoBanner() {
  return (
    <RevealOnScroll>
      <section
        className="border-b border-line bg-paper"
        aria-label="Promotions and shipping"
      >
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-3 text-center sm:flex-row sm:text-left md:px-8">
          <p className="text-sm text-ink">
            <span className="font-mono text-clay">WELCOME10</span>
            <span className="text-muted-foreground">
              {" "}
              — 10% off your first order
            </span>
          </p>
          <div className="hidden h-4 w-px bg-line sm:block" aria-hidden />
          <p className="text-sm text-muted-foreground">
            Free shipping on orders {formatPrice(FREE_SHIPPING_THRESHOLD)}+
          </p>
          <Link
            href="/shop"
            className="text-sm font-medium text-moss no-underline hover:underline"
          >
            Shop now →
          </Link>
        </div>
      </section>
    </RevealOnScroll>
  );
}

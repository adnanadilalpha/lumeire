"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ProductCard } from "@/components/product/product-card";
import { Button } from "@/components/ui/button";
import { RevealOnScroll } from "@/components/ui/reveal-on-scroll";
import type { Product } from "@/lib/types";
import { useCartStore } from "@/lib/store";
import { productSoldCounts } from "@/lib/home-content";
import { cn } from "@/lib/utils";

interface HomeProductRailProps {
  index: string;
  title: string;
  subtitle?: string;
  products: Product[];
  href?: string;
  variant?: "light" | "ink";
  showSoldCounts?: boolean;
}

export function HomeProductRail({
  index,
  title,
  subtitle,
  products: items,
  href = "/shop",
  variant = "light",
  showSoldCounts = false,
}: HomeProductRailProps) {
  const addItem = useCartStore((s) => s.addItem);
  const isInk = variant === "ink";

  return (
    <section
      className={cn(
        "border-t border-line py-16 md:py-24",
        isInk ? "bg-ink" : "bg-stone"
      )}
    >
      <div className="page-container">
        <RevealOnScroll>
          <div
            className={cn(
              "flex items-end justify-between gap-6 border-b pb-6",
              isInk ? "border-paper/10" : "border-line"
            )}
          >
            <div>
              <p
                className={cn(
                  "font-mono text-[10px] uppercase tracking-[0.3em]",
                  isInk ? "text-moss" : "text-muted-foreground"
                )}
              >
                {index}
              </p>
              <h2
                className={cn(
                  "mt-2 font-display text-3xl md:text-4xl",
                  isInk && "text-paper"
                )}
              >
                {title}
              </h2>
              {subtitle && (
                <p
                  className={cn(
                    "mt-2 max-w-md text-sm",
                    isInk ? "text-paper/60" : "text-muted-foreground"
                  )}
                >
                  {subtitle}
                </p>
              )}
            </div>
            <Link
              href={href}
              className={cn(
                "hidden items-center gap-1 text-sm no-underline md:inline-flex",
                isInk
                  ? "text-paper hover:text-moss"
                  : "text-ink hover:text-moss"
              )}
            >
              Shop all
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </RevealOnScroll>

        <div className="mt-8 flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory scrollbar-none md:grid md:grid-cols-4 md:gap-6 md:overflow-visible md:pb-0 md:snap-none lg:grid-cols-4">
          {items.map((product, i) => (
            <RevealOnScroll
              key={product.id}
              delay={i * 0.06}
              className="w-[min(68vw,260px)] shrink-0 snap-start md:w-auto"
            >
              <div className="relative">
                {showSoldCounts && productSoldCounts[product.id] && (
                  <p
                    className={cn(
                      "mb-2 font-mono text-[10px] uppercase tracking-wider",
                      isInk ? "text-clay" : "text-clay"
                    )}
                  >
                    {productSoldCounts[product.id]} sold this week
                  </p>
                )}
                <ProductCard
                  product={product}
                  onAddToCart={addItem}
                  className="w-full"
                  variant="compact"
                />
              </div>
            </RevealOnScroll>
          ))}
        </div>

        <div className="mt-8 text-center md:hidden">
          <Button variant={isInk ? "secondary" : "secondary"} asChild>
            <Link href={href}>View all products</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

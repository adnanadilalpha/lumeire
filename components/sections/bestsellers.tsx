"use client";

import Link from "next/link";
import { ProductCard } from "@/components/product/product-card";
import { Button } from "@/components/ui/button";
import { bestsellerIds, products } from "@/lib/data";
import { useCartStore } from "@/lib/store";

export function Bestsellers() {
  const addItem = useCartStore((s) => s.addItem);
  const bestsellers = products.filter((p) => bestsellerIds.includes(p.id));

  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Most loved
            </p>
            <h2 className="mt-2 font-display text-3xl md:text-4xl">
              Bestsellers
            </h2>
          </div>
          <Button variant="link" asChild className="hidden md:inline-flex">
            <Link href="/shop">Shop all</Link>
          </Button>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {bestsellers.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={addItem}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

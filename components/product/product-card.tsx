"use client";

import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import type { Product } from "@/lib/types";
import { formatPrice, cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/lib/store";

interface ProductCardProps {
  product: Product;
  onAddToCart?: (productId: string) => void;
  className?: string;
  variant?: "grid" | "compact";
}

export function ProductCard({
  product,
  onAddToCart,
  className,
  variant = "grid",
}: ProductCardProps) {
  const items = useCartStore((s) => s.items);
  const lastAdded = useCartStore((s) => s.lastAddedProductId);
  const inBag = items.some((i) => i.productId === product.id);
  const justAdded = lastAdded === product.id;

  const buttonLabel = justAdded ? "Added!" : inBag ? "In bag" : "Quick add";
  const productHref = `/shop/${product.slug}`;

  return (
    <article className={cn("group relative", className)}>
      <div className="relative aspect-3/4 overflow-hidden rounded-sm bg-stone">
        <Link
          href={productHref}
          className="absolute inset-0 z-0 block no-underline hover:no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-moss focus-visible:ring-offset-2 focus-visible:ring-offset-stone"
          aria-label={product.name}
        >
          <Image
            src={product.image}
            alt=""
            fill
            className="object-cover transition-opacity duration-300 group-hover:opacity-90 motion-reduce:transition-none"
            sizes="(max-width: 768px) 80vw, (max-width: 1200px) 33vw, 25vw"
          />
        </Link>
        {(product.bestseller || product.isNew) && (
          <div className="pointer-events-none absolute left-3 top-3 z-10 flex flex-col gap-1">
            {product.bestseller && (
              <span className="bg-ink px-2 py-0.5 text-[10px] uppercase tracking-wider text-paper">
                Bestseller
              </span>
            )}
            {product.isNew && (
              <span className="bg-moss px-2 py-0.5 text-[10px] uppercase tracking-wider text-paper">
                New
              </span>
            )}
          </div>
        )}
        {inBag && !justAdded && (
          <span className="pointer-events-none absolute right-3 top-3 z-10 flex items-center gap-1 bg-paper/95 px-2 py-1 text-[10px] uppercase tracking-wider text-moss shadow-sm backdrop-blur-sm">
            <Check className="h-3 w-3" aria-hidden />
            In bag
          </span>
        )}
        {onAddToCart && (
          <Button
            size="sm"
            variant={justAdded || inBag ? "secondary" : "default"}
            className={cn(
              "absolute bottom-3 left-3 right-3 z-10 transition-all max-md:opacity-100 md:opacity-0 md:group-hover:opacity-100 md:group-focus-within:opacity-100 motion-reduce:opacity-100",
              justAdded && "bg-moss text-paper hover:bg-moss/90"
            )}
            onClick={() => onAddToCart(product.id)}
          >
            {justAdded && <Check className="h-3.5 w-3.5" aria-hidden />}
            {buttonLabel}
          </Button>
        )}
      </div>
      <Link
        href={productHref}
        className={cn(
          "mt-4 block no-underline hover:no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-moss focus-visible:ring-offset-2 focus-visible:ring-offset-stone",
          variant === "compact" && "mt-3"
        )}
      >
        <div>
          <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
            {product.category}
          </p>
          <h3 className="mt-1 font-display text-lg leading-tight text-ink group-hover:text-moss">
            {product.name}
          </h3>
          {variant === "grid" && (
            <p className="mt-1 line-clamp-1 text-sm text-muted-foreground">
              {product.tagline}
            </p>
          )}
          <p className="mt-2 font-mono text-sm">{formatPrice(product.price)}</p>
        </div>
      </Link>
    </article>
  );
}

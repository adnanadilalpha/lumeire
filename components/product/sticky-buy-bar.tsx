"use client";

import { useSyncExternalStore } from "react";
import Image from "next/image";
import type { Product } from "@/lib/types";
import { AddToCartButton } from "@/components/cart/cart-sheet";
import { FREE_SHIPPING_THRESHOLD } from "@/lib/data";
import { formatPrice, cn } from "@/lib/utils";

interface StickyBuyBarProps {
  product: Product;
}

const SCROLL_THRESHOLD = 480;

function subscribe(callback: () => void) {
  window.addEventListener("scroll", callback, { passive: true });
  return () => window.removeEventListener("scroll", callback);
}

function getSnapshot() {
  return window.scrollY > SCROLL_THRESHOLD;
}

function getServerSnapshot() {
  return false;
}

export function StickyBuyBar({ product }: StickyBuyBarProps) {
  const visible = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  return (
    <div
      className={cn(
        "fixed bottom-0 left-0 right-0 z-30 border-t border-line bg-paper/95 p-4 pb-[max(1rem,env(safe-area-inset-bottom))] shadow-[0_-4px_24px_rgba(43,42,40,0.06)] backdrop-blur-md transition-[transform,opacity] duration-300 ease-out motion-reduce:transition-none md:bottom-6 md:left-auto md:right-6 md:max-w-md md:rounded-2xl md:border md:pb-4 md:shadow-lg",
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-full opacity-0 md:translate-y-4"
      )}
      aria-hidden={!visible}
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-3 md:mx-0">
        <div className="flex items-center gap-4">
          <div className="relative hidden h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-stone sm:block">
            <Image
              src={product.image}
              alt=""
              fill
              className="object-cover"
              aria-hidden
              sizes="48px"
            />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate font-display text-sm">{product.name}</p>
            <p className="font-mono text-sm text-ink">
              {formatPrice(product.price)}
            </p>
          </div>
          <AddToCartButton
            productId={product.id}
            size="sm"
            className="shrink-0"
          />
        </div>
        <p className="text-center text-[10px] text-muted-foreground md:text-left">
          Free shipping on orders {formatPrice(FREE_SHIPPING_THRESHOLD)}+
        </p>
      </div>
    </div>
  );
}

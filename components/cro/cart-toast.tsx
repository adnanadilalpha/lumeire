"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/lib/store";
import { getProductById } from "@/lib/data";
import { useHydrated, usePersistHydrated } from "@/lib/use-hydrated";

export function CartToast() {
  const hydrated = useHydrated();
  const storeHydrated = usePersistHydrated(useCartStore);
  const lastAdded = useCartStore((s) => s.lastAddedProductId);
  const clearLastAdded = useCartStore((s) => s.clearLastAdded);
  const openCart = useCartStore((s) => s.openCart);
  const isOpen = useCartStore((s) => s.isOpen);
  const product = lastAdded ? getProductById(lastAdded) : null;
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const ready = hydrated && storeHydrated;
  const show = ready && Boolean(lastAdded && product) && !isOpen;

  useEffect(() => {
    if (!show) return;

    timerRef.current = setTimeout(() => clearLastAdded(), 5000);
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [show, lastAdded, clearLastAdded]);

  if (!show || !product) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-[calc(5.25rem+env(safe-area-inset-bottom))] left-5 right-5 z-70 mx-auto flex max-w-md items-center gap-4 rounded-2xl border border-line bg-paper p-4 pr-10 shadow-xl motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 md:bottom-6 md:left-auto md:right-6"
    >
      <div className="relative h-16 w-14 shrink-0 overflow-hidden rounded-lg bg-stone">
        <Image
          src={product.image}
          alt=""
          fill
          className="object-cover"
          sizes="56px"
        />
      </div>
      <div className="min-w-0 flex-1">
        <p className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-moss">
          <Check className="h-3.5 w-3.5" aria-hidden />
          Added to bag
        </p>
        <p className="truncate font-display text-sm">{product.name}</p>
      </div>
      <div className="flex shrink-0 flex-col gap-1">
        <Button
          size="sm"
          onClick={() => {
            openCart();
            clearLastAdded();
          }}
        >
          View bag
        </Button>
        <Link
          href="/checkout"
          className="text-center text-xs text-muted-foreground no-underline hover:underline"
          onClick={() => clearLastAdded()}
        >
          Checkout
        </Link>
      </div>
      <button
        type="button"
        onClick={() => clearLastAdded()}
        className="absolute right-2 top-2 rounded-full p-1.5 text-muted-foreground hover:bg-stone hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-moss"
        aria-label="Dismiss notification"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}

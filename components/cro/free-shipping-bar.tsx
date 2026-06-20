"use client";

import { FREE_SHIPPING_THRESHOLD } from "@/lib/data";
import { useCartStore } from "@/lib/store";
import { formatPrice, cn } from "@/lib/utils";
import { FormulaStrip } from "@/components/product/formula-strip";
import { useHydrated, usePersistHydrated } from "@/lib/use-hydrated";

export function FreeShippingBar() {
  const hydrated = useHydrated();
  const storeHydrated = usePersistHydrated(useCartStore);
  const subtotal = useCartStore((s) => s.subtotal);
  const totalItems = useCartStore((s) => s.totalItems);

  const ready = hydrated && storeHydrated;
  const count = ready ? totalItems() : 0;
  const show = ready && count > 0;
  const sub = show ? subtotal() : 0;
  const remaining = show ? FREE_SHIPPING_THRESHOLD - sub : 0;
  const progress = show
    ? Math.min(100, (sub / FREE_SHIPPING_THRESHOLD) * 100)
    : 0;

  return (
    <div
      className={cn(
        "border-b border-line bg-paper transition-[max-height,opacity] duration-300 motion-reduce:transition-none",
        show ? "max-h-20 py-2 opacity-100" : "max-h-0 overflow-hidden border-transparent py-0 opacity-0"
      )}
      aria-hidden={!show}
      suppressHydrationWarning
    >
      <div className="page-container">
        {show && (
          <>
            {remaining > 0 ? (
              <p className="text-center text-xs text-muted-foreground">
                Add{" "}
                <span className="font-mono text-ink">
                  {formatPrice(remaining)}
                </span>{" "}
                more for free shipping
              </p>
            ) : (
              <p className="text-center text-xs text-moss">
                You&apos;ve unlocked free shipping
              </p>
            )}
            <FormulaStrip fill={progress} className="mx-auto mt-2 max-w-md" />
          </>
        )}
      </div>
    </div>
  );
}

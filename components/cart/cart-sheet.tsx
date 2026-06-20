"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, Sparkles, X, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useCartStore } from "@/lib/store";
import { getProductById, products, FREE_SHIPPING_THRESHOLD } from "@/lib/data";
import { cn, formatPrice } from "@/lib/utils";
import { FormulaStrip } from "@/components/product/formula-strip";
import { useHydrated } from "@/lib/use-hydrated";

export function CartTrigger() {
  const hydrated = useHydrated();
  const totalItems = useCartStore((s) => s.totalItems);
  const isOpen = useCartStore((s) => s.isOpen);
  const openCart = useCartStore((s) => s.openCart);
  const closeCart = useCartStore((s) => s.closeCart);
  const count = hydrated ? totalItems() : 0;

  return (
    <Sheet open={isOpen} onOpenChange={(open) => (open ? openCart() : closeCart())}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          className="text-sm font-normal"
          aria-label={count > 0 ? `Bag, ${count} items` : "Bag, empty"}
        >
          Bag
          <span
            className={cn(
              "font-mono text-xs text-muted-foreground",
              count === 0 && "sr-only"
            )}
            suppressHydrationWarning
            aria-hidden={count === 0}
          >
            {count > 0 ? `(${count})` : "(0)"}
          </span>
        </Button>
      </SheetTrigger>
      <CartSheetContent />
    </Sheet>
  );
}

function CartSheetContent() {
  const items = useCartStore((s) => s.items);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const subtotal = useCartStore((s) => s.subtotal);
  const discount = useCartStore((s) => s.discount);
  const total = useCartStore((s) => s.total);
  const closeCart = useCartStore((s) => s.closeCart);
  const addItem = useCartStore((s) => s.addItem);

  const itemCount = items.reduce((n, i) => n + i.quantity, 0);
  const cartProductIds = new Set(items.map((i) => i.productId));
  const upsell = products
    .filter((p) => !cartProductIds.has(p.id) && p.bestseller)
    .slice(0, 2);

  const sub = subtotal();
  const remaining = FREE_SHIPPING_THRESHOLD - sub;
  const shippingProgress = Math.min(100, (sub / FREE_SHIPPING_THRESHOLD) * 100);
  const shippingUnlocked = remaining <= 0;

  return (
    <SheetContent
      side="right"
      className="flex w-full flex-col gap-0 p-0 sm:max-w-[460px]"
    >
      <div className="shrink-0 border-b border-line bg-paper px-6 pb-5 pt-8">
        <div className="flex items-start justify-between pr-8">
          <div>
            <SheetTitle className="font-display text-2xl tracking-tight">
              Your bag
            </SheetTitle>
            <p className="mt-1 font-mono text-xs text-muted-foreground">
              {itemCount} {itemCount === 1 ? "item" : "items"}
            </p>
          </div>
        </div>
      </div>

      {items.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-6 px-6 py-16 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full border border-line bg-stone">
            <ShoppingBag className="h-6 w-6 text-muted-foreground" aria-hidden />
          </div>
          <div>
            <p className="font-display text-lg">Your bag is empty</p>
            <p className="mt-2 max-w-xs text-sm text-muted-foreground">
              Explore our 16 fully-disclosed formulas — every active, every
              concentration.
            </p>
          </div>
          <Button variant="secondary" asChild onClick={closeCart}>
            <Link href="/shop">Shop the range</Link>
          </Button>
        </div>
      ) : (
        <>
          <div className="shrink-0 border-b border-line bg-stone px-6 py-4">
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm text-ink">
                {shippingUnlocked ? (
                  <span className="inline-flex items-center gap-1.5 text-moss">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden />
                    Free shipping unlocked
                  </span>
                ) : (
                  <>
                    <span className="text-muted-foreground">Free shipping at </span>
                    <span className="font-mono">{formatPrice(FREE_SHIPPING_THRESHOLD)}</span>
                  </>
                )}
              </p>
              <span className="font-mono text-xs text-muted-foreground">
                {Math.round(shippingProgress)}%
              </span>
            </div>
            {!shippingUnlocked && (
              <p className="mt-1 text-xs text-muted-foreground">
                Add{" "}
                <span className="font-mono text-ink">{formatPrice(remaining)}</span>{" "}
                more
              </p>
            )}
            <FormulaStrip fill={shippingProgress} className="mt-3" />
          </div>

          <div className="flex-1 overflow-y-auto overscroll-contain bg-paper">
            <ul className="divide-y divide-line">
              {items.map((item) => {
                const product = getProductById(item.productId);
                if (!product) return null;

                return (
                  <li key={item.productId} className="px-6 py-5">
                    <div className="flex gap-4">
                      <Link
                        href={`/shop/${product.slug}`}
                        onClick={closeCart}
                        className="relative h-[96px] w-[80px] shrink-0 overflow-hidden bg-stone no-underline hover:no-underline"
                      >
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          className="object-cover"
                          sizes="80px"
                        />
                      </Link>

                      <div className="flex min-w-0 flex-1 flex-col gap-3">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0 pr-2">
                            <Link
                              href={`/shop/${product.slug}`}
                              onClick={closeCart}
                              className="font-display text-base leading-snug text-ink no-underline hover:text-moss"
                            >
                              {product.name}
                            </Link>
                            <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                              {product.category}
                            </p>
                            <p className="mt-1 font-mono text-sm text-ink">
                              {formatPrice(product.price)}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeItem(item.productId)}
                            className="shrink-0 rounded-full p-1.5 text-muted-foreground hover:bg-stone hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-moss"
                            aria-label={`Remove ${product.name}`}
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="inline-flex items-center rounded-full border border-line bg-stone">
                            <button
                              type="button"
                              className="flex h-8 w-8 items-center justify-center text-ink hover:bg-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-moss rounded-l-full"
                              onClick={() =>
                                updateQuantity(item.productId, item.quantity - 1)
                              }
                              aria-label="Decrease quantity"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="flex h-8 min-w-9 items-center justify-center border-x border-line px-2 font-mono text-sm">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              className="flex h-8 w-8 items-center justify-center text-ink hover:bg-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-moss rounded-r-full"
                              onClick={() =>
                                updateQuantity(item.productId, item.quantity + 1)
                              }
                              aria-label="Increase quantity"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>
                          <p className="font-mono text-sm font-medium">
                            {formatPrice(product.price * item.quantity)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            {upsell.length > 0 && (
              <div className="border-t border-line bg-stone px-6 py-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                  Complete your routine
                </p>
                <ul className="mt-4 space-y-3">
                  {upsell.map((product) => (
                    <li
                      key={product.id}
                      className="flex items-center gap-4 rounded-xl border border-line bg-paper p-3"
                    >
                      <div className="relative h-14 w-12 shrink-0 overflow-hidden bg-stone">
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          className="object-cover"
                          sizes="48px"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-ink">
                          {product.name}
                        </p>
                        <p className="font-mono text-xs text-muted-foreground">
                          {formatPrice(product.price)}
                        </p>
                      </div>
                      <Button
                        size="sm"
                        variant="secondary"
                        className="shrink-0"
                        onClick={() => addItem(product.id)}
                      >
                        Add
                      </Button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="shrink-0 border-t border-line bg-paper px-6 pb-8 pt-5 shadow-[0_-8px_30px_rgba(43,42,40,0.06)]">
            <div className="space-y-2.5 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-mono">{formatPrice(sub)}</span>
              </div>
              {discount() > 0 && (
                <div className="flex items-center justify-between text-moss">
                  <span>Promo discount</span>
                  <span className="font-mono">−{formatPrice(discount())}</span>
                </div>
              )}
              <div className="flex items-center justify-between border-t border-line pt-3">
                <span className="font-medium">Estimated total</span>
                <span className="font-mono text-xl">{formatPrice(total())}</span>
              </div>
            </div>

            <Button className="mt-5 w-full" size="lg" variant="moss" asChild onClick={closeCart}>
              <Link href="/checkout">Checkout</Link>
            </Button>
            <Button
              variant="ghost"
              className="mt-2 w-full text-sm text-muted-foreground"
              asChild
              onClick={closeCart}
            >
              <Link href="/shop">Continue shopping</Link>
            </Button>
            <p className="mt-3 text-center font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              Use code WELCOME10 for 10% off
            </p>
          </div>
        </>
      )}

      <SheetClose className="absolute right-5 top-7 rounded-sm opacity-60 transition-opacity hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-moss focus-visible:ring-offset-2">
        <X className="h-4 w-4" />
        <span className="sr-only">Close</span>
      </SheetClose>
    </SheetContent>
  );
}

export function AddToCartButton({
  productId,
  className,
  label = "Add to bag",
  size = "pill",
}: {
  productId: string;
  className?: string;
  label?: string;
  size?: "pill" | "default" | "sm" | "lg";
}) {
  const addItem = useCartStore((s) => s.addItem);
  const lastAdded = useCartStore((s) => s.lastAddedProductId);
  const items = useCartStore((s) => s.items);
  const product = getProductById(productId);
  const inBag = items.some((i) => i.productId === productId);
  const justAdded = lastAdded === productId;

  const displayLabel = justAdded
    ? "Added to bag"
    : inBag
      ? "Add another"
      : label;

  return (
    <Button
      className={cn(justAdded && "bg-moss hover:bg-moss/90", className)}
      size={size}
      onClick={() => addItem(productId)}
    >
      {justAdded && <Check className="h-4 w-4" aria-hidden />}
      {displayLabel}
      {product && !justAdded && (
        <span className="font-mono">{formatPrice(product.price)}</span>
      )}
    </Button>
  );
}

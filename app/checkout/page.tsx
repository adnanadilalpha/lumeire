"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useCartStore, useOrderStore } from "@/lib/store";
import { getProductById, FREE_SHIPPING_THRESHOLD } from "@/lib/data";
import { formatPrice } from "@/lib/utils";

export default function CheckoutPage() {
  const router = useRouter();
  const items = useCartStore((s) => s.items);
  const subtotal = useCartStore((s) => s.subtotal);
  const discount = useCartStore((s) => s.discount);
  const total = useCartStore((s) => s.total);
  const promoCode = useCartStore((s) => s.promoCode);
  const applyPromo = useCartStore((s) => s.applyPromo);
  const clearPromo = useCartStore((s) => s.clearPromo);
  const placeOrder = useOrderStore((s) => s.placeOrder);

  const [email, setEmail] = useState("");
  const [promoInput, setPromoInput] = useState("");
  const [promoError, setPromoError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const shipping =
    subtotal() >= FREE_SHIPPING_THRESHOLD || subtotal() === 0 ? 0 : 595;
  const orderTotal = total() + shipping;

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-lg px-4 py-20 text-center">
        <h1 className="font-display text-3xl">Checkout</h1>
        <p className="mt-4 text-muted-foreground">
          Your bag is empty. Add products before checking out.
        </p>
        <Button asChild className="mt-6">
          <Link href="/shop">Continue shopping</Link>
        </Button>
      </div>
    );
  }

  const handlePromo = () => {
    if (applyPromo(promoInput)) {
      setPromoError("");
      setPromoInput("");
    } else {
      setPromoError("Invalid promo code");
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    const order = placeOrder(email || "guest@lumiere.skin", shipping);
    if (order) {
      router.push(`/order-confirmation?id=${order.id}`);
    }
    setIsSubmitting(false);
  };

  return (
    <form onSubmit={handleSubmit} className="mx-auto max-w-5xl px-4 py-12 md:px-8">
      <h1 className="font-display text-4xl">Checkout</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Secure checkout — demo store, no real payment processed
      </p>

      <div className="mt-10 grid gap-12 lg:grid-cols-5">
        <div className="lg:col-span-3 space-y-10">
          <section>
            <h2 className="font-display text-xl">Contact</h2>
            <div className="mt-4 space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                required
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="rounded-full"
              />
            </div>
          </section>

          <section>
            <h2 className="font-display text-xl">Shipping</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="firstName">First name</Label>
                <Input id="firstName" required placeholder="Alex" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Last name</Label>
                <Input id="lastName" required placeholder="Rivera" />
              </div>
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="address">Address</Label>
                <Input id="address" required placeholder="123 Lab Street" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="city">City</Label>
                <Input id="city" required placeholder="Portland" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="zip">ZIP code</Label>
                <Input id="zip" required placeholder="97201" />
              </div>
            </div>
          </section>

          <section>
            <h2 className="font-display text-xl">Payment</h2>
            <p className="mt-1 text-xs text-muted-foreground">
              Demo only — no card is charged
            </p>
            <div className="mt-4 space-y-4">
              <div className="space-y-2">
                <Label htmlFor="card">Card number</Label>
                <Input
                  id="card"
                  placeholder="4242 4242 4242 4242"
                  autoComplete="off"
                  inputMode="numeric"
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="expiry">Expiry</Label>
                  <Input id="expiry" placeholder="MM / YY" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cvc">CVC</Label>
                  <Input id="cvc" placeholder="123" />
                </div>
              </div>
            </div>
          </section>
        </div>

        <aside className="lg:col-span-2">
          <div className="sticky top-[calc(var(--header-height)+1.5rem)] border border-line bg-paper p-6">
            <h2 className="font-display text-lg">Order summary</h2>
            <ul className="mt-4 max-h-64 space-y-4 overflow-y-auto">
              {items.map((item) => {
                const product = getProductById(item.productId);
                if (!product) return null;
                return (
                  <li key={item.productId} className="flex gap-3">
                    <div className="relative h-14 w-12 shrink-0 bg-stone">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-cover"
                        sizes="48px"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="truncate text-sm">{product.name}</p>
                      <p className="font-mono text-xs text-muted-foreground">
                        Qty {item.quantity}
                      </p>
                    </div>
                    <p className="font-mono text-sm shrink-0">
                      {formatPrice(product.price * item.quantity)}
                    </p>
                  </li>
                );
              })}
            </ul>

            <div className="mt-4 flex gap-2">
              <Input
                placeholder="Promo code"
                value={promoInput}
                onChange={(e) => setPromoInput(e.target.value)}
                className="rounded-full"
              />
              <Button type="button" variant="secondary" onClick={handlePromo}>
                Apply
              </Button>
            </div>
            {promoError && (
              <p className="mt-1 text-xs text-destructive">{promoError}</p>
            )}
            {promoCode && (
              <p className="mt-2 text-xs text-moss">
                Code {promoCode} applied{" "}
                <button
                  type="button"
                  onClick={clearPromo}
                  className="underline"
                >
                  Remove
                </button>
              </p>
            )}

            <div className="mt-6 space-y-2 border-t border-line pt-4 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-mono">{formatPrice(subtotal())}</span>
              </div>
              {discount() > 0 && (
                <div className="flex justify-between text-moss">
                  <span>Discount</span>
                  <span className="font-mono">−{formatPrice(discount())}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-muted-foreground">Shipping</span>
                <span className="font-mono">
                  {shipping === 0 ? "Free" : formatPrice(shipping)}
                </span>
              </div>
              <div className="flex justify-between font-medium pt-2">
                <span>Total</span>
                <span className="font-mono">{formatPrice(orderTotal)}</span>
              </div>
            </div>

            <Button
              type="submit"
              className="mt-6 w-full"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Processing…" : "Place order"}
            </Button>
            <p className="mt-3 text-center text-[10px] text-muted-foreground">
              Try promo code WELCOME10 for 10% off
            </p>
          </div>
        </aside>
      </div>
    </form>
  );
}

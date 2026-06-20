"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Suspense } from "react";
import { Button } from "@/components/ui/button";
import { useOrderStore } from "@/lib/store";
import { getProductById } from "@/lib/data";
import { formatPrice } from "@/lib/utils";

function OrderConfirmationContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("id");
  const order = useOrderStore((s) =>
    orderId ? s.getOrder(orderId) : undefined
  );

  if (!order) {
    return (
      <div className="mx-auto max-w-lg px-4 py-20 text-center">
        <h1 className="font-display text-3xl">Order not found</h1>
        <Button asChild className="mt-6">
          <Link href="/shop">Continue shopping</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-16 md:px-8">
      <p className="text-xs uppercase tracking-[0.2em] text-moss">
        Order confirmed
      </p>
      <h1 className="mt-2 font-display text-4xl">Thank you</h1>
      <p className="mt-4 text-muted-foreground">
        Order <span className="font-mono text-ink">{order.id}</span> has been
        placed. A confirmation was sent to{" "}
        <span className="text-ink">{order.email}</span>.
      </p>

      <ul className="mt-10 space-y-4 border-t border-line pt-8">
        {order.items.map((item) => {
          const product = getProductById(item.productId);
          if (!product) return null;
          return (
            <li key={item.productId} className="flex gap-4">
              <div className="relative h-20 w-16 shrink-0 bg-stone">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover"
                  sizes="64px"
                />
              </div>
              <div className="flex-1">
                <p className="font-display">{product.name}</p>
                <p className="font-mono text-sm text-muted-foreground">
                  Qty {item.quantity} · {formatPrice(product.price * item.quantity)}
                </p>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="mt-6 flex justify-between border-t border-line pt-6 font-mono">
        <span>Total paid</span>
        <span>{formatPrice(order.total)}</span>
      </div>

      <div className="mt-10 flex flex-wrap gap-3">
        <Button asChild>
          <Link href="/shop">Continue shopping</Link>
        </Button>
        <Button variant="secondary" asChild>
          <Link href="/account">Manage subscriptions</Link>
        </Button>
      </div>
    </div>
  );
}

export default function OrderConfirmationPage() {
  return (
    <Suspense
      fallback={
        <div className="py-20 text-center" role="status" aria-live="polite">
          Loading order…
        </div>
      }
    >
      <OrderConfirmationContent />
    </Suspense>
  );
}

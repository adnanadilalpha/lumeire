"use client";

import { useState } from "react";
import Image from "next/image";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { mockSubscriptions } from "@/lib/data";
import { getProductById } from "@/lib/data";
import { formatPrice } from "@/lib/utils";
import type { Subscription } from "@/lib/types";

const frequencyMarks = [4, 6, 8, 10, 12];

export default function AccountPage() {
  const [subscriptions, setSubscriptions] =
    useState<Subscription[]>(mockSubscriptions);

  const skipDelivery = (subId: string) => {
    setSubscriptions((prev) =>
      prev.map((sub) =>
        sub.id === subId ? { ...sub, status: "skipped" as const } : sub
      )
    );
  };

  const updateFrequency = (subId: string, weeks: number) => {
    setSubscriptions((prev) =>
      prev.map((sub) =>
        sub.id === subId ? { ...sub, frequencyWeeks: weeks } : sub
      )
    );
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 md:px-8">
      <header className="mb-10">
        <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
          Account
        </p>
        <h1 className="font-display text-4xl">Subscriptions</h1>
        <p className="mt-2 text-muted-foreground">
          Welcome back, Alex. Manage your active deliveries below.
        </p>
      </header>

      <div className="space-y-6">
        {subscriptions.map((sub) => {
          const product = getProductById(sub.productId);
          if (!product) return null;

          const sliderIndex = frequencyMarks.indexOf(sub.frequencyWeeks);

          return (
            <article
              key={sub.id}
              className="border border-line bg-paper p-6"
            >
              <div className="flex gap-4">
                <div className="relative h-24 w-20 shrink-0 bg-stone">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover"
                    sizes="80px"
                  />
                </div>
                <div className="flex-1">
                  <h2 className="font-display text-lg">{product.name}</h2>
                  <p className="font-mono text-sm text-muted-foreground">
                    {formatPrice(product.price)} / delivery
                  </p>
                  <p className="mt-2 text-sm">
                    Next delivery:{" "}
                    <span className="font-mono">
                      {sub.status === "skipped"
                        ? "Skipped — resumes next cycle"
                        : new Date(sub.nextDelivery).toLocaleDateString(
                            "en-US",
                            {
                              month: "long",
                              day: "numeric",
                              year: "numeric",
                            }
                          )}
                    </span>
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span>Delivery frequency</span>
                  <span className="font-mono">
                    Every {sub.frequencyWeeks} weeks
                  </span>
                </div>
                <Slider
                  min={0}
                  max={frequencyMarks.length - 1}
                  step={1}
                  value={[sliderIndex >= 0 ? sliderIndex : 2]}
                  onValueChange={([index]) =>
                    updateFrequency(sub.id, frequencyMarks[index])
                  }
                  aria-label={`Delivery frequency for ${product.name}`}
                />
                <div className="flex justify-between font-mono text-[10px] text-muted-foreground">
                  {frequencyMarks.map((weeks) => (
                    <span key={weeks}>{weeks}w</span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex gap-3">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => skipDelivery(sub.id)}
                  disabled={sub.status === "skipped"}
                >
                  {sub.status === "skipped"
                    ? "Next delivery skipped"
                    : "Skip next delivery"}
                </Button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

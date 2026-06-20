"use client";

import { useState } from "react";
import {
  IngredientBar,
  FormulaStrip,
} from "@/components/product/formula-strip";
import { AddToCartButton } from "@/components/cart/cart-sheet";
import { ProductGallery } from "@/components/product/product-gallery";
import { ProductSection } from "@/components/product/product-section";
import { KeyIngredientsCarousel } from "@/components/product/key-ingredients-carousel";
import { ProductRangeCarousel } from "@/components/product/product-range-carousel";
import { StickyBuyBar } from "@/components/product/sticky-buy-bar";
import { Button } from "@/components/ui/button";
import type { Product } from "@/lib/types";
import {
  FREE_SHIPPING_THRESHOLD,
  getHowToUse,
  getInciListing,
  getProductTexture,
  getQuizRecommendations,
  getRoutineStepLabel,
  products,
  skinConcernLabels,
  skinTypeLabels,
} from "@/lib/data";
import { homeStats } from "@/lib/home-content";
import { useQuizStore } from "@/lib/store";
import { useHydrated } from "@/lib/use-hydrated";
import { formatPrice } from "@/lib/utils";
import { RotateCcw, ShieldCheck, Star, Truck } from "lucide-react";

interface ProductDetailClientProps {
  product: Product;
}

const trustBadges = [
  { icon: Truck, label: "Free shipping $50+" },
  { icon: RotateCcw, label: "30-day returns" },
  { icon: ShieldCheck, label: "Full INCI listed" },
];

export function ProductDetailClient({ product }: ProductDetailClientProps) {
  const [showInci, setShowInci] = useState(false);
  const hydrated = useHydrated();
  const answers = useQuizStore((s) => s.answers);
  const isComplete = useQuizStore((s) => s.isComplete);

  const quizMatch =
    hydrated && isComplete
      ? getQuizRecommendations(answers).find(
          (r) => r.product.id === product.id
        )
      : null;

  const galleryImages = [{ src: product.image, alt: product.name }];

  return (
    <>
      <section className="grid lg:grid-cols-2 lg:items-start">
        <ProductGallery images={galleryImages} category={product.category} />

        <div className="flex flex-col justify-center border-b border-line bg-paper px-4 py-8 sm:px-6 sm:py-10 md:px-10 lg:sticky lg:sticky-below-header lg:min-h-[calc(100vh-var(--header-height))] lg:border-b-0 lg:border-l lg:py-14 xl:px-16">
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
            {getRoutineStepLabel(product.routineStep)}
          </p>

          <h1 className="mt-3 font-display text-3xl leading-[1.05] sm:text-4xl md:text-[2.75rem]">
            {product.name}
          </h1>

          <p className="mt-3 max-w-md text-base leading-relaxed text-muted-foreground">
            {product.tagline}
          </p>

          <div className="mt-4 flex items-center gap-2">
            <div className="flex items-center gap-0.5" aria-hidden>
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className="h-3.5 w-3.5 fill-clay text-clay"
                />
              ))}
            </div>
            <p className="text-sm text-muted-foreground">
              <span className="font-mono text-ink">{homeStats.avgRating}</span>{" "}
              · {homeStats.reviewCount.toLocaleString()}+ reviews
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-baseline gap-3">
            <p className="font-mono text-3xl text-ink">
              {formatPrice(product.price)}
            </p>
            <span className="inline-flex items-center gap-2 border border-line bg-stone px-2.5 py-1 text-xs text-ink">
              <span className="font-mono text-[10px] uppercase tracking-wider text-clay">
                Key active
              </span>
              {product.keyIngredient}
            </span>
          </div>

          {quizMatch && (
            <div className="mt-6 rounded-sm border border-moss/30 bg-moss/5 p-4">
              <p className="font-mono text-[10px] uppercase tracking-wider text-moss">
                Your routine match
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {quizMatch.reason}
              </p>
              <FormulaStrip
                fill={quizMatch.matchStrength}
                label="Match strength"
                className="mt-4"
              />
            </div>
          )}

          <div className="mt-8">
            <AddToCartButton
              productId={product.id}
              size="lg"
              className="w-full"
            />
          </div>

          <p className="mt-3 text-center text-xs text-muted-foreground sm:text-left">
            Free shipping on orders {formatPrice(FREE_SHIPPING_THRESHOLD)}+
          </p>

          <ul className="mt-6 grid gap-3 sm:grid-cols-3">
            {trustBadges.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="flex items-center gap-2 text-xs text-muted-foreground"
              >
                <Icon className="h-3.5 w-3.5 shrink-0 text-moss" aria-hidden />
                {label}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-1.5 border-t border-line pt-6">
            {product.skinTypes.map((type) => (
              <span
                key={type}
                className="border border-line bg-stone px-2.5 py-1 text-xs"
              >
                {skinTypeLabels[type]}
              </span>
            ))}
            <span className="border border-line bg-stone px-2.5 py-1 text-xs text-muted-foreground">
              {getProductTexture(product)}
            </span>
          </div>
        </div>
      </section>

      <ProductSection title="What it does" tone="ink" narrow>
        <p className="text-lg leading-relaxed text-paper/75 md:text-xl">
          {product.description}
        </p>
        {product.skinConcerns.length > 0 && (
          <ul className="mt-6 flex flex-wrap gap-2">
            {product.skinConcerns.map((concern) => (
              <li
                key={concern}
                className="border border-paper/15 bg-paper/5 px-3 py-1 text-xs text-paper/80"
              >
                {skinConcernLabels[concern]}
              </li>
            ))}
          </ul>
        )}
      </ProductSection>

      <ProductSection
        title="Formula breakdown"
        eyebrow="Exact concentrations"
        tone="stone"
        narrow={false}
      >
        <p className="max-w-2xl text-sm text-muted-foreground">
          Every active listed at its disclosed percentage — no proprietary
          blends.
        </p>
        <div className="mt-8 space-y-5 md:max-w-3xl">
          {product.ingredients.map((ingredient) => (
            <IngredientBar
              key={ingredient.id}
              name={ingredient.name}
              percentage={ingredient.percentage}
              inciName={ingredient.inciName}
              highlight={ingredient.isKey}
            />
          ))}
        </div>
      </ProductSection>

      <ProductSection title="How to use" tone="paper" narrow>
        <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
          {getHowToUse(product)}
        </p>
        <div className="mt-6 grid gap-4 border-t border-line pt-6 sm:grid-cols-3">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              When
            </p>
            <p className="mt-1.5 text-sm">
              {product.routineStep === "protect"
                ? "Every morning"
                : product.routineStep === "treat" &&
                    product.slug.includes("retinol")
                  ? "Evening only"
                  : "AM & PM"}
            </p>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              Amount
            </p>
            <p className="mt-1.5 text-sm">
              {product.routineStep === "treat"
                ? "2–3 drops"
                : product.routineStep === "protect"
                  ? "Two finger lengths"
                  : "Pea-sized"}
            </p>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              Step
            </p>
            <p className="mt-1.5 text-sm">
              {getRoutineStepLabel(product.routineStep)}
            </p>
          </div>
        </div>
      </ProductSection>

      <ProductSection title="Full INCI listing" eyebrow="Ingredient transparency" narrow>
        {showInci ? (
          <p className="font-mono text-xs leading-relaxed text-muted-foreground">
            {getInciListing(product)}
          </p>
        ) : (
          <p className="text-sm text-muted-foreground">
            {product.ingredients.length} ingredients disclosed in order of
            concentration.
          </p>
        )}
        <Button
          variant="link"
          className="mt-4 h-auto p-0 text-sm"
          onClick={() => setShowInci(!showInci)}
        >
          {showInci ? "Hide full listing" : "See all ingredients"}
        </Button>
      </ProductSection>

      <KeyIngredientsCarousel ingredients={product.ingredients} />
      <ProductRangeCarousel products={products} currentSlug={product.slug} />

      <StickyBuyBar product={product} />
    </>
  );
}

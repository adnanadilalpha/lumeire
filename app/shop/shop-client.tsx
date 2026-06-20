"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ProductCard } from "@/components/product/product-card";
import { Button } from "@/components/ui/button";
import {
  products,
  skinConcernLabels,
  productCategories,
  type ProductCategory,
} from "@/lib/data";
import type { IngredientType, SkinConcern } from "@/lib/types";
import { useCartStore } from "@/lib/store";
import { cn } from "@/lib/utils";

const ingredientTypeLabels: Record<IngredientType, string> = {
  humectant: "Humectants",
  emollient: "Emollients",
  active: "Actives",
  antioxidant: "Antioxidants",
  exfoliant: "Exfoliants",
};

type SortOption = "featured" | "price-asc" | "price-desc" | "name";

export default function ShopClient() {
  const searchParams = useSearchParams();
  const addItem = useCartStore((s) => s.addItem);
  const [localCategory, setLocalCategory] = useState<ProductCategory>("All");
  const urlCategory = searchParams.get("category");
  const category: ProductCategory = useMemo(() => {
    if (
      urlCategory &&
      productCategories.includes(urlCategory as ProductCategory)
    ) {
      return urlCategory as ProductCategory;
    }
    return localCategory;
  }, [urlCategory, localCategory]);
  const [concerns, setConcerns] = useState<SkinConcern[]>([]);
  const [ingredientTypes, setIngredientTypes] = useState<IngredientType[]>([]);
  const [sort, setSort] = useState<SortOption>("featured");

  const filtered = useMemo(() => {
    let result = products.filter((product) => {
      const categoryMatch =
        category === "All" || product.category === category;
      const concernMatch =
        concerns.length === 0 ||
        concerns.some((c) => product.skinConcerns.includes(c));
      const ingredientMatch =
        ingredientTypes.length === 0 ||
        ingredientTypes.some((t) => product.ingredientTypes.includes(t));
      return categoryMatch && concernMatch && ingredientMatch;
    });

    switch (sort) {
      case "price-asc":
        result = [...result].sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result = [...result].sort((a, b) => b.price - a.price);
        break;
      case "name":
        result = [...result].sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        result = [...result].sort((a, b) => {
          if (a.bestseller && !b.bestseller) return -1;
          if (!a.bestseller && b.bestseller) return 1;
          return 0;
        });
    }

    return result;
  }, [category, concerns, ingredientTypes, sort]);

  const toggleConcern = (concern: SkinConcern) => {
    setConcerns((prev) =>
      prev.includes(concern)
        ? prev.filter((c) => c !== concern)
        : [...prev, concern]
    );
  };

  const toggleIngredientType = (type: IngredientType) => {
    setIngredientTypes((prev) =>
      prev.includes(type)
        ? prev.filter((t) => t !== type)
        : [...prev, type]
    );
  };

  return (
    <div>
      {/* Shop hero banner */}
      <section className="border-b border-line bg-paper py-12 md:py-16">
        <div className="page-container">
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
            The full range
          </p>
          <h1 className="mt-2 font-display text-4xl md:text-5xl">
            Shop all formulas
          </h1>
          <p className="mt-4 max-w-xl text-muted-foreground">
            {products.length} products · every formula with full INCI disclosure
            and exact active concentrations.
          </p>
        </div>
      </section>

      {/* Category tabs */}
      <div className="sticky-below-header sticky z-20 border-b border-line bg-stone/95 backdrop-blur-sm">
        <div className="page-container scroll-fade-x flex items-center gap-2 overflow-x-auto py-3 scrollbar-none">
          {productCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setLocalCategory(cat)}
              className={cn(
                "shrink-0 rounded-full px-4 py-1.5 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-moss",
                category === cat
                  ? "bg-ink text-paper"
                  : "text-muted-foreground hover:bg-paper hover:text-ink"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="page-container py-10">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            {filtered.length} {filtered.length === 1 ? "product" : "products"}
          </p>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortOption)}
            className="h-9 rounded-full border border-line bg-paper px-4 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-moss"
            aria-label="Sort products"
          >
            <option value="featured">Featured</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
            <option value="name">Name A–Z</option>
          </select>
        </div>

        <div className="grid gap-10 lg:grid-cols-[220px_1fr]">
          <aside className="hidden lg:block">
            <Accordion type="multiple" defaultValue={["concerns", "ingredients"]}>
              <AccordionItem value="concerns">
                <AccordionTrigger>Skin concern</AccordionTrigger>
                <AccordionContent>
                  <ul className="space-y-2">
                    {(Object.keys(skinConcernLabels) as SkinConcern[]).map(
                      (concern) => (
                        <li key={concern}>
                          <label className="flex cursor-pointer items-center gap-2 text-sm">
                            <input
                              type="checkbox"
                              checked={concerns.includes(concern)}
                              onChange={() => toggleConcern(concern)}
                              className="accent-moss"
                            />
                            {skinConcernLabels[concern]}
                          </label>
                        </li>
                      )
                    )}
                  </ul>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="ingredients">
                <AccordionTrigger>Ingredient type</AccordionTrigger>
                <AccordionContent>
                  <ul className="space-y-2">
                    {(Object.keys(ingredientTypeLabels) as IngredientType[]).map(
                      (type) => (
                        <li key={type}>
                          <label className="flex cursor-pointer items-center gap-2 text-sm">
                            <input
                              type="checkbox"
                              checked={ingredientTypes.includes(type)}
                              onChange={() => toggleIngredientType(type)}
                              className="accent-moss"
                            />
                            {ingredientTypeLabels[type]}
                          </label>
                        </li>
                      )
                    )}
                  </ul>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </aside>

          <div>
            {filtered.length === 0 ? (
              <div className="py-20 text-center">
                <p className="text-muted-foreground">
                  No products match your filters.
                </p>
                <Button
                  variant="secondary"
                  className="mt-4"
                  onClick={() => {
                    setLocalCategory("All");
                    setConcerns([]);
                    setIngredientTypes([]);
                  }}
                >
                  Clear filters
                </Button>
              </div>
            ) : (
              <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                {filtered.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={addItem}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

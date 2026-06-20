"use client";

import type { Ingredient } from "@/lib/types";

interface KeyIngredientsCarouselProps {
  ingredients: Ingredient[];
}

export function KeyIngredientsCarousel({
  ingredients,
}: KeyIngredientsCarouselProps) {
  const keyItems = ingredients.filter((i) => i.isKey);
  const items =
    keyItems.length > 0
      ? keyItems
      : ingredients.slice(0, Math.min(5, ingredients.length));

  return (
    <section className="border-t border-line bg-ink py-16 md:py-24">
      <div className="page-container">
        <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-moss">
          Key actives
        </p>
        <h2 className="mt-3 font-display text-3xl text-paper md:text-4xl">
          What makes it work
        </h2>

        <div className="mt-10 flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-none md:gap-6" aria-label="Key ingredients">
          {items.map((ingredient, index) => (
            <article
              key={ingredient.id}
              className="w-[min(85vw,320px)] shrink-0 snap-start border border-paper/10 bg-paper/5 p-8 backdrop-blur-sm"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-paper/40">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-4 font-display text-2xl text-paper">
                {ingredient.name}
              </h3>
              <p className="mt-1 font-mono text-sm text-clay">
                {ingredient.percentage}%
              </p>
              <p className="mt-4 text-sm leading-relaxed text-paper/65">
                {ingredient.description}
              </p>
              <p className="mt-5 font-mono text-[10px] uppercase tracking-widest text-paper/35">
                {ingredient.inciName}
              </p>
            </article>
          ))}
        </div>
        <p className="mt-3 font-mono text-[10px] uppercase tracking-wider text-paper/35 md:hidden">
          Swipe to explore
        </p>
        <p className="mt-3 hidden font-mono text-[10px] uppercase tracking-wider text-paper/35 md:block">
          Drag to explore
        </p>
      </div>
    </section>
  );
}

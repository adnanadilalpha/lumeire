import Image from "next/image";
import type { Ingredient } from "@/lib/types";
import { cn } from "@/lib/utils";

const CALLOUT_POSITIONS = [
  { top: "22%", left: "28%" },
  { top: "38%", left: "62%" },
  { top: "55%", left: "35%" },
  { top: "68%", left: "58%" },
  { top: "42%", left: "48%" },
];

interface IngredientCalloutsProps {
  ingredients: Ingredient[];
  imageSrc: string;
  imageAlt: string;
}

export function IngredientCallouts({
  ingredients,
  imageSrc,
  imageAlt,
}: IngredientCalloutsProps) {
  const keyIngredients = ingredients.filter((i) => i.isKey).slice(0, 5);
  if (keyIngredients.length === 0) return null;

  return (
    <div className="relative aspect-4/3 w-full bg-stone">
      <Image
        src={imageSrc}
        alt={imageAlt}
        fill
        className="object-cover"
        sizes="(max-width: 1024px) 100vw, 50vw"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-ink/10"
        aria-hidden
      />
      {keyIngredients.map((ingredient, index) => {
        const pos = CALLOUT_POSITIONS[index % CALLOUT_POSITIONS.length];
        const labelOnLeft = index % 2 === 0;

        return (
          <div
            key={ingredient.id}
            className="absolute motion-reduce:transition-none"
            style={{ top: pos.top, left: pos.left }}
          >
            <div className="relative flex items-center">
              <span
                className={cn(
                  "absolute h-2.5 w-2.5 rounded-full border-2 border-paper bg-clay shadow-sm",
                  labelOnLeft ? "-left-1" : "-right-1"
                )}
                aria-hidden
              />
              <span
                className={cn(
                  "absolute whitespace-nowrap bg-paper/95 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-ink shadow-sm backdrop-blur-sm",
                  labelOnLeft ? "right-4" : "left-4"
                )}
              >
                {ingredient.name}{" "}
                <span className="text-clay">{ingredient.percentage}%</span>
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

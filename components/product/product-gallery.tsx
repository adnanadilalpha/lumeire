"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface ProductGalleryProps {
  images: { src: string; alt: string }[];
  category?: string;
}

export function ProductGallery({ images, category }: ProductGalleryProps) {
  const [active, setActive] = useState(0);
  const slides = images.length > 0 ? images : [{ src: "", alt: "" }];

  return (
    <div className="grain relative bg-stone lg:min-h-[calc(100vh-4rem)]">
      {category && (
        <div className="absolute left-6 top-6 z-10 md:left-10 md:top-10">
          <span className="border border-line bg-paper/90 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground backdrop-blur-sm">
            {category}
          </span>
        </div>
      )}

      <div className="relative aspect-4/5 w-full lg:absolute lg:inset-0 lg:aspect-auto">
        <Image
          src={slides[active].src}
          alt={slides[active].alt}
          fill
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 50vw"
          priority
          loading="eager"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-linear-to-t from-ink/25 via-transparent to-transparent"
          aria-hidden
        />
      </div>

      {slides.length > 1 && (
        <div className="absolute bottom-8 left-6 flex gap-2 md:left-10">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setActive(i)}
              className={cn(
                "h-2 w-2 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-moss motion-reduce:transition-none",
                i === active ? "bg-ink" : "bg-ink/30"
              )}
              aria-label={`View image ${i + 1}`}
              aria-current={i === active ? "true" : undefined}
            />
          ))}
        </div>
      )}
    </div>
  );
}

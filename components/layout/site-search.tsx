"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Search, X } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { products } from "@/lib/data";
import { formatPrice, cn } from "@/lib/utils";

function matchProduct(query: string) {
  const q = query.trim().toLowerCase();
  if (!q) return [];

  return products.filter((product) => {
    const haystack = [
      product.name,
      product.tagline,
      product.category,
      product.keyIngredient,
      ...product.ingredients.map((i) => i.name),
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(q);
  });
}

export function SiteSearch({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const results = useMemo(() => matchProduct(query), [query]);
  const suggestions = useMemo(
    () => (query.trim() ? results : products.filter((p) => p.bestseller).slice(0, 6)),
    [query, results]
  );

  const reset = useCallback(() => {
    setQuery("");
    setActiveIndex(0);
  }, []);

  const close = useCallback(() => {
    onOpenChange(false);
    reset();
  }, [onOpenChange, reset]);

  useEffect(() => {
    if (!open) return;
    const timer = setTimeout(() => inputRef.current?.focus(), 80);
    return () => clearTimeout(timer);
  }, [open]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => Math.min(i + 1, suggestions.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter" && suggestions[activeIndex]) {
      e.preventDefault();
      const slug = suggestions[activeIndex].slug;
      close();
      router.push(`/shop/${slug}`);
    } else if (e.key === "Escape") {
      close();
    }
  };

  return (
    <Dialog open={open} onOpenChange={(next) => (next ? onOpenChange(true) : close())}>
      <DialogContent
        variant="search"
        className="!flex max-h-[min(88dvh,720px)] flex-col gap-0 rounded-2xl border-line bg-paper p-0 shadow-2xl sm:rounded-3xl"
      >
        <DialogTitle className="sr-only">Search products</DialogTitle>
        <DialogDescription className="sr-only">
          Search Lumière formulas by name, category, or ingredient
        </DialogDescription>

        {/* Header */}
        <div className="shrink-0 border-b border-line px-4 pb-4 pt-5 sm:px-6 sm:pt-6">
          <div className="mb-4 flex items-center justify-between pr-10">
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
              Search
            </p>
            <span className="hidden rounded-full border border-line bg-stone px-2.5 py-0.5 font-mono text-[10px] text-muted-foreground sm:inline">
              ⌘K
            </span>
          </div>
          <label htmlFor="site-search" className="sr-only">
            Search products
          </label>
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden
            />
            <Input
              ref={inputRef}
              id="site-search"
              type="search"
              role="combobox"
              aria-expanded={suggestions.length > 0}
              aria-controls="search-results"
              aria-activedescendant={
                suggestions[activeIndex]
                  ? `search-result-${suggestions[activeIndex].id}`
                  : undefined
              }
              placeholder="Serums, cleansers, niacinamide…"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActiveIndex(0);
              }}
              onKeyDown={handleKeyDown}
              className="h-12 rounded-full border-line bg-stone pl-11 pr-11 text-base shadow-none focus-visible:ring-moss"
              autoComplete="off"
              enterKeyHint="go"
            />
            {query && (
              <button
                type="button"
                onClick={reset}
                className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-paper hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-moss"
                aria-label="Clear search"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Results */}
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-2 py-2 sm:px-3 sm:py-3">
          <p className="px-3 pb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
            {query.trim()
              ? results.length > 0
                ? `${results.length} result${results.length === 1 ? "" : "s"}`
                : "No matches"
              : "Bestsellers"}
          </p>

          {query.trim() && results.length === 0 ? (
            <div className="px-4 py-12 text-center sm:py-16">
              <p className="font-display text-xl text-ink sm:text-2xl">
                No formulas found
              </p>
              <p className="mx-auto mt-2 max-w-xs text-sm text-muted-foreground">
                Try a product name, category, or ingredient like hyaluronic acid.
              </p>
              <Link
                href="/shop"
                onClick={close}
                className="mt-6 inline-flex items-center gap-1.5 rounded-full border border-line bg-stone px-5 py-2.5 text-sm text-ink no-underline transition-colors hover:border-moss hover:text-moss hover:no-underline"
              >
                Browse all 16 formulas
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ) : (
            <ul id="search-results" role="listbox" className="space-y-0.5">
              {suggestions.map((product, index) => (
                <li key={product.id} role="option" aria-selected={index === activeIndex}>
                  <Link
                    id={`search-result-${product.id}`}
                    href={`/shop/${product.slug}`}
                    onClick={close}
                    className={cn(
                      "flex items-center gap-3 rounded-xl px-3 py-3 no-underline transition-colors hover:bg-stone hover:no-underline sm:gap-4 sm:px-4",
                      index === activeIndex && "bg-stone ring-1 ring-line"
                    )}
                    onMouseEnter={() => setActiveIndex(index)}
                  >
                    <div className="relative h-14 w-12 shrink-0 overflow-hidden rounded-sm bg-paper sm:h-16 sm:w-14">
                      <Image
                        src={product.image}
                        alt=""
                        fill
                        className="object-cover"
                        sizes="56px"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-display text-base text-ink sm:text-lg">
                        {product.name}
                      </p>
                      <p className="mt-0.5 truncate text-xs text-muted-foreground sm:text-sm">
                        {product.category} · {product.keyIngredient}
                      </p>
                    </div>
                    <span className="shrink-0 font-mono text-sm text-ink">
                      {formatPrice(product.price)}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer — desktop only */}
        <div className="hidden shrink-0 border-t border-line bg-stone/40 px-6 py-3 sm:block">
          <p className="text-center font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
            <kbd className="rounded border border-line bg-paper px-1.5 py-0.5">↑</kbd>{" "}
            <kbd className="rounded border border-line bg-paper px-1.5 py-0.5">↓</kbd>{" "}
            navigate ·{" "}
            <kbd className="rounded border border-line bg-paper px-1.5 py-0.5">↵</kbd>{" "}
            open ·{" "}
            <kbd className="rounded border border-line bg-paper px-1.5 py-0.5">esc</kbd>{" "}
            close
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function SearchTrigger({
  className,
  variant = "icon",
}: {
  className?: string;
  variant?: "icon" | "button";
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      {variant === "icon" ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className={cn(
            "inline-flex items-center justify-center rounded-full p-2 text-ink transition-colors hover:bg-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-moss",
            className
          )}
          aria-label="Search products"
        >
          <Search className="h-4 w-4" />
        </button>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className={cn(
            "flex w-full items-center gap-2 text-sm text-paper/60 transition-colors hover:text-paper",
            className
          )}
        >
          <Search className="h-4 w-4 shrink-0" aria-hidden />
          Search products
        </button>
      )}
      <SiteSearch open={open} onOpenChange={setOpen} />
    </>
  );
}

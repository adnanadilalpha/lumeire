"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { SearchTrigger } from "@/components/layout/site-search";
import { BrandLogo } from "@/components/brand/brand-logo";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { productCategories, products } from "@/lib/data";

const primaryLinks = [
  { href: "/shop", label: "The Full Range", index: "01" },
  { href: "/routine-quiz", label: "Build Your Routine", index: "02" },
  { href: "/account", label: "Subscriptions", index: "03" },
  { href: "/checkout", label: "Checkout", index: "04" },
];

const shopCategories = productCategories.filter((c) => c !== "All");

export function SiteMenu() {
  const featured = products.find((p) => p.slug === "hydrating-serum");

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" className="text-sm font-normal">
          Menu
        </Button>
      </SheetTrigger>
      <SheetContent
        side="right"
        className="flex w-full flex-col gap-0 overflow-hidden p-0 sm:max-w-[520px]"
      >
        <SheetTitle className="sr-only">Navigation menu</SheetTitle>
        {/* Header strip */}
        <div className="flex shrink-0 items-center justify-between border-b border-paper/10 bg-ink px-6 py-6">
          <BrandLogo inverted className="h-7" />
          <SheetClose className="rounded-sm p-1 text-paper/60 transition-colors hover:text-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-moss focus-visible:ring-offset-2 focus-visible:ring-offset-ink">
            <span className="font-mono text-xs uppercase tracking-widest">
              Close
            </span>
            <span className="sr-only">Close menu</span>
          </SheetClose>
        </div>

        <div className="flex flex-1 flex-col overflow-y-auto bg-ink">
          {/* Primary nav */}
          <nav className="px-6 py-8" aria-label="Main">
            <ul className="space-y-1">
              {primaryLinks.map((link) => (
                <li key={link.href + link.label} className="border-b border-paper/10">
                  <Link
                    href={link.href}
                    className="group flex items-center justify-between py-5 no-underline hover:no-underline"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="font-mono text-[10px] text-moss">
                        {link.index}
                      </span>
                      <span className="font-display text-2xl text-paper transition-colors group-hover:text-moss md:text-3xl">
                        {link.label}
                      </span>
                    </span>
                    <ArrowUpRight
                      className="h-5 w-5 text-paper/30 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-paper"
                      aria-hidden
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Categories */}
          <div className="border-t border-paper/10 px-6 py-8">
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-paper/40">
              Shop by category
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-2">
              {shopCategories.map((cat) => {
                const count = products.filter((p) => p.category === cat).length;
                return (
                  <li key={cat}>
                    <Link
                      href={`/shop?category=${encodeURIComponent(cat)}`}
                      className="flex flex-col border border-paper/10 bg-paper/5 px-4 py-3 no-underline transition-colors hover:border-moss/50 hover:bg-paper/10 hover:no-underline"
                    >
                      <span className="text-sm text-paper">{cat}</span>
                      <span className="mt-0.5 font-mono text-[10px] text-paper/40">
                        {count} formulas
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Featured product */}
          {featured && (
            <Link
              href={`/shop/${featured.slug}`}
              className="mx-6 mb-6 flex gap-4 border border-paper/10 bg-paper/5 p-4 no-underline hover:border-moss/40 hover:no-underline"
            >
              <div className="relative h-20 w-16 shrink-0 overflow-hidden">
                <Image
                  src={featured.image}
                  alt={featured.name}
                  fill
                  className="object-cover"
                  sizes="64px"
                />
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-clay">
                  Featured
                </p>
                <p className="mt-1 font-display text-lg text-paper">
                  {featured.name}
                </p>
                <p className="mt-1 text-xs text-paper/50">{featured.tagline}</p>
              </div>
            </Link>
          )}
        </div>

        {/* Footer CTA */}
        <div className="shrink-0 border-t border-paper/10 bg-ink px-6 py-6">
          <SearchTrigger variant="button" className="md:hidden" />
          <p className="mt-3 font-mono text-[10px] uppercase tracking-wider text-paper/40">
            Use WELCOME10 for 10% off your first order
          </p>
        </div>
      </SheetContent>
    </Sheet>
  );
}

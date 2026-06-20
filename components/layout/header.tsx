"use client";

import Link from "next/link";
import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { CartTrigger } from "@/components/cart/cart-sheet";
import { SiteMenu } from "@/components/layout/site-menu";
import { SearchTrigger } from "@/components/layout/site-search";
import { FreeShippingBar } from "@/components/cro/free-shipping-bar";

const navLinks = [
  { href: "/shop", label: "Shop" },
  { href: "/routine-quiz", label: "Build routine" },
];

export function Header() {
  return (
    <>
      <AnnouncementBar />
      <FreeShippingBar />
      <header className="sticky top-0 z-40 border-b border-line bg-stone/95 backdrop-blur-md">
        <div className="mx-auto grid h-14 max-w-7xl grid-cols-[auto_1fr_auto] items-center gap-2 px-5 sm:h-16 sm:grid-cols-[1fr_auto_1fr] sm:gap-4 sm:px-6 md:px-8">
          <nav
            className="hidden items-center gap-6 md:flex"
            aria-label="Primary"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-mono text-[11px] uppercase tracking-[0.15em] text-ink no-underline transition-colors hover:text-moss hover:no-underline"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex justify-center sm:justify-center">
            <Link
              href="/"
              className="font-display text-lg tracking-tight text-ink no-underline hover:no-underline sm:text-xl md:text-2xl"
            >
              Lumière
            </Link>
          </div>

          <div className="flex items-center justify-end gap-0.5 sm:gap-1">
            <SearchTrigger className="mr-0.5" />
            <CartTrigger />
            <SiteMenu />
          </div>
        </div>
      </header>
    </>
  );
}

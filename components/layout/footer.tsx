import Image from "next/image";
import Link from "next/link";
import { BrandLogo } from "@/components/brand/brand-logo";
import { modelImages } from "@/lib/home-content";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-line bg-paper">
      <div className="page-container py-16 md:py-20">
        <div className="editorial-grid grid gap-0 md:grid-cols-4">
          <div className="border-b border-line bg-paper pb-10 md:col-span-2 md:border-b-0 md:border-r md:pb-0 md:pr-12">
            <BrandLogo className="h-9 sm:h-10" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Every ingredient listed. Every percentage disclosed. Skincare
              transparency, not marketing opacity.
            </p>
            <div className="relative mt-8 hidden h-32 w-48 overflow-hidden rounded-2xl md:block">
              <Image
                src={modelImages.ritual}
                alt=""
                fill
                className="object-cover"
                sizes="192px"
              />
            </div>
          </div>

          <div className="border-b border-line bg-paper py-10 md:border-b-0 md:border-r md:px-10 md:py-0">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              Explore
            </p>
            <ul className="mt-5 space-y-3">
              {[
                { href: "/shop", label: "The Full Range" },
                { href: "/routine-quiz", label: "Build Your Routine" },
                { href: "/account", label: "Subscriptions" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-ink no-underline transition-colors hover:text-moss hover:no-underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-paper pt-10 md:pl-10 md:pt-0">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              Note
            </p>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              Fictional brand case study. No real products are sold.
            </p>
          </div>
        </div>

        <p className="mt-16 border-t border-line pt-8 text-xs text-muted-foreground">
          © {new Date().getFullYear()} Lumière Skin
        </p>
      </div>
    </footer>
  );
}

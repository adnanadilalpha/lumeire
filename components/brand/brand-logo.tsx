import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  className?: string;
  /** Invert for dark backgrounds (e.g. mobile menu) */
  inverted?: boolean;
  /** Wrap in home link */
  linked?: boolean;
  priority?: boolean;
}

export function BrandLogo({
  className,
  inverted = false,
  linked = false,
  priority = false,
}: BrandLogoProps) {
  const img = (
    <Image
      src="/logo.svg"
      alt="Lumière Skin"
      width={250}
      height={62}
      priority={priority}
      className={cn(
        "h-7 w-auto sm:h-8",
        inverted && "brightness-0 invert",
        className
      )}
    />
  );

  if (linked) {
    return (
      <Link
        href="/"
        className="inline-flex shrink-0 no-underline hover:no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-moss focus-visible:ring-offset-2"
      >
        {img}
      </Link>
    );
  }

  return img;
}

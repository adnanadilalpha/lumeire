import Image from "next/image";
import { cn } from "@/lib/utils";

interface BrandIconProps {
  className?: string;
  size?: number;
  priority?: boolean;
}

export function BrandIcon({
  className,
  size = 48,
  priority = false,
}: BrandIconProps) {
  return (
    <Image
      src="/icon.png"
      alt=""
      width={size}
      height={size}
      priority={priority}
      aria-hidden
      className={cn("rounded-2xl", className)}
    />
  );
}

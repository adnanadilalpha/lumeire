import { BrandIcon } from "@/components/brand/brand-icon";

export default function Loading() {
  return (
    <div
      className="flex min-h-[50vh] flex-col items-center justify-center bg-stone"
      role="status"
      aria-live="polite"
      aria-label="Loading"
    >
      <BrandIcon size={56} className="animate-pulse motion-reduce:animate-none" />
    </div>
  );
}

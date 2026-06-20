"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useHydrated } from "@/lib/use-hydrated";
import { cn } from "@/lib/utils";

export function HomeStickyCta() {
  const hydrated = useHydrated();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!hydrated) return;

    const sentinel = document.getElementById("sticky-cta-sentinel");
    if (!sentinel) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        const show = !entry.isIntersecting;
        setVisible((prev) => (prev === show ? prev : show));
      },
      { rootMargin: "0px", threshold: 0 }
    );

    io.observe(sentinel);
    return () => io.disconnect();
  }, [hydrated]);

  if (!hydrated) return null;

  return (
    <div
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 border-t border-line bg-paper/95 px-5 py-3 pb-safe shadow-[0_-8px_30px_rgba(43,42,40,0.08)] backdrop-blur-md transition-[transform,opacity] duration-300 ease-out motion-reduce:transition-none sm:px-6 md:hidden",
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-full opacity-0"
      )}
      aria-hidden={!visible}
    >
      <div className="mx-auto flex max-w-lg items-center gap-3">
        <Button asChild size="sm" className="flex-1">
          <Link href="/shop">Shop the range</Link>
        </Button>
        <Button asChild variant="secondary" size="sm" className="flex-1">
          <Link href="/routine-quiz">Build routine</Link>
        </Button>
      </div>
    </div>
  );
}

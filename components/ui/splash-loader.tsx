"use client";

import { useEffect, useState } from "react";
import { BrandIcon } from "@/components/brand/brand-icon";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "lumiere-splash-seen";
const MIN_MS = 550;
const FADE_MS = 280;

export function SplashLoader() {
  const [phase, setPhase] = useState<"hidden" | "show" | "exit">("hidden");

  useEffect(() => {
    if (sessionStorage.getItem(STORAGE_KEY)) return;

    let fadeTimer: number;
    let hideTimer: number;
    let finish: (() => void) | undefined;

    const showTimer = window.setTimeout(() => {
      setPhase("show");
      const start = Date.now();

      finish = () => {
        const elapsed = Date.now() - start;
        const wait = Math.max(0, MIN_MS - elapsed);
        fadeTimer = window.setTimeout(() => {
          setPhase("exit");
          sessionStorage.setItem(STORAGE_KEY, "1");
          hideTimer = window.setTimeout(() => setPhase("hidden"), FADE_MS);
        }, wait);
      };

      if (document.readyState === "complete") {
        finish();
      } else {
        window.addEventListener("load", finish, { once: true });
      }
    }, 0);

    return () => {
      window.clearTimeout(showTimer);
      window.clearTimeout(fadeTimer!);
      window.clearTimeout(hideTimer!);
      if (finish) window.removeEventListener("load", finish);
    };
  }, []);

  if (phase === "hidden") return null;

  return (
    <div
      className={cn(
        "fixed inset-0 z-100 flex flex-col items-center justify-center bg-stone transition-opacity duration-300 ease-out motion-reduce:transition-none",
        phase === "exit" ? "pointer-events-none opacity-0" : "opacity-100"
      )}
      aria-hidden={phase === "exit"}
    >
      <div className="splash-icon relative flex items-center justify-center">
        <span
          className="absolute inset-0 scale-100 animate-ping rounded-3xl bg-moss/10 motion-reduce:animate-none"
          aria-hidden
        />
        <BrandIcon size={72} priority className="relative splash-pop shadow-sm" />
      </div>
      <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.35em] text-muted-foreground splash-fade">
        Ingredient transparency
      </p>
    </div>
  );
}

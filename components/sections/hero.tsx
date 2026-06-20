"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ShieldCheck, Star, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { homeStats, modelImages } from "@/lib/home-content";

const trustSignals = [
  { icon: Truck, label: "Free shipping $50+" },
  { icon: ShieldCheck, label: "Full INCI disclosure" },
  { icon: Star, label: "30-day returns" },
];

export function Hero() {
  const reduced = useReducedMotion();
  const [playVideo, setPlayVideo] = useState(false);

  useEffect(() => {
    if (reduced) return;

    const startVideo = () => setPlayVideo(true);

    if ("requestIdleCallback" in window) {
      const id = requestIdleCallback(startVideo, { timeout: 2500 });
      return () => cancelIdleCallback(id);
    }

    const timer = setTimeout(startVideo, 2000);
    return () => clearTimeout(timer);
  }, [reduced]);

  return (
    <section className="bg-stone px-5 pb-8 pt-6 sm:px-6 md:px-8 md:pb-12 md:pt-8">
      <div className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-3xl bg-ink md:rounded-4xl">
          <div className="relative aspect-4/5 sm:aspect-3/2 md:aspect-21/9 lg:aspect-[2.4/1]">
            <Image
              src={modelImages.hero}
              alt=""
              fill
              priority
              sizes="(max-width: 768px) 100vw, 1280px"
              className="object-cover"
              aria-hidden
            />
            {playVideo && !reduced && (
              <video
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                className="absolute inset-0 h-full w-full object-cover"
                aria-hidden
              >
                <source
                  src="/4763603-hd_1920_1080_25fps.mp4"
                  type="video/mp4"
                />
              </video>
            )}
            <div className="hero-vignette absolute inset-0" aria-hidden />
            <div
              className="absolute inset-0 bg-linear-to-t from-ink/80 via-ink/45 to-ink/25"
              aria-hidden
            />

            <div className="absolute inset-0 flex flex-col justify-end p-5 sm:justify-center sm:p-8 md:p-12 lg:p-16">
              <motion.div
                className="max-w-xl"
                initial={reduced ? false : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-paper/70">
                  16 formulas · every active disclosed
                </p>

                <h1 className="mt-3 font-display text-[1.85rem] leading-[1.06] text-paper sm:mt-4 sm:text-4xl md:text-5xl lg:text-[3.5rem]">
                  Skincare with nothing to hide.
                </h1>

                <p className="mt-4 max-w-md text-base leading-relaxed text-paper/75">
                  Full INCI on every label, with exact concentrations — so you
                  know exactly what you&apos;re putting on your skin.
                </p>

                <div className="mt-5 flex items-center gap-2.5">
                  <div className="flex items-center gap-0.5" aria-hidden>
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-3.5 w-3.5 fill-clay text-clay"
                      />
                    ))}
                  </div>
                  <p className="text-sm text-paper/70">
                    <span className="font-mono text-paper">
                      {homeStats.avgRating}
                    </span>{" "}
                    · {homeStats.reviewCount.toLocaleString()}+ verified reviews
                  </p>
                </div>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <Button asChild size="lg" variant="moss">
                    <Link href="/shop">Shop the range</Link>
                  </Button>
                  <Button
                    variant="secondary"
                    asChild
                    size="lg"
                    className="border-paper/30 bg-paper/10 text-paper hover:bg-paper/20"
                  >
                    <Link href="/routine-quiz">Build your routine</Link>
                  </Button>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        <motion.div
          className="mt-4 grid gap-px rounded-2xl border border-line bg-line md:grid-cols-3"
          initial={reduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          {trustSignals.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex items-center justify-center gap-2.5 bg-paper px-4 py-5 md:py-6"
            >
              <Icon className="h-4 w-4 shrink-0 text-moss" aria-hidden />
              <p className="text-sm text-ink">{label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

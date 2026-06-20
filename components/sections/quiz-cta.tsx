"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FormulaStrip } from "@/components/product/formula-strip";
import { RevealOnScroll } from "@/components/ui/reveal-on-scroll";
import { homeStats } from "@/lib/home-content";

export function QuizCta() {
  return (
    <section className="grain relative overflow-hidden border-t border-line bg-ink text-paper">
      <div className="page-container py-16 md:py-24">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          <RevealOnScroll>
            <FormulaStrip
              fill={75}
              label="Routine match"
              className="max-w-xs [&_span]:text-paper/60 [&_.font-mono]:text-paper"
            />
            <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.3em] text-moss">
              08 — Personalized
            </p>
            <h2 className="mt-3 font-display text-3xl md:text-4xl lg:text-5xl">
              Build your routine
            </h2>
            <p className="mt-4 max-w-md leading-relaxed text-paper/70">
              Answer four questions about your skin. We&apos;ll recommend formulas
              based on disclosed ingredient profiles — not marketing categories.
            </p>
            <p className="mt-4 font-mono text-sm text-paper/50">
              Join {homeStats.communityMembers.toLocaleString()}+ who found their
              match
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button
                asChild
                size="lg"
                variant="secondary"
                className="border-paper/20 bg-paper text-ink hover:bg-stone"
              >
                <Link href="/routine-quiz">Start the quiz</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-paper/30 text-paper hover:bg-paper/10 hover:text-paper"
              >
                <Link href="/shop">Browse all formulas</Link>
              </Button>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delay={0.15} direction="right">
            <div className="border border-paper/10 bg-ink/50 p-8">
              <p className="font-mono text-[10px] uppercase tracking-widest text-paper/40">
                First order offer
              </p>
              <p className="mt-4 font-display text-2xl">
                10% off with{" "}
                <span className="font-mono text-moss">WELCOME10</span>
              </p>
              <p className="mt-3 text-sm text-paper/60">
                Applied at checkout. Combine with free shipping on orders $50+.
              </p>
              <Link
                href="/shop"
                className="mt-6 inline-flex items-center gap-2 text-sm text-moss no-underline hover:underline"
              >
                Shop bestsellers
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}

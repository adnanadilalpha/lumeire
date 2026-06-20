"use client";

import { useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { FormulaStrip, IngredientBar } from "@/components/product/formula-strip";
import { Button } from "@/components/ui/button";
import { useQuizStore, useCartStore } from "@/lib/store";
import {
  getQuizRecommendations,
  skinConcernLabels,
  skinTypeLabels,
} from "@/lib/data";
import type { QuizAnswers, SkinConcern, SkinType } from "@/lib/types";

const TOTAL_STEPS = 4;

const questions = [
  {
    key: "skinType" as const,
    title: "What's your skin type?",
    options: Object.entries(skinTypeLabels).map(([value, label]) => ({
      value: value as SkinType,
      label,
    })),
  },
  {
    key: "primaryConcern" as const,
    title: "What's your primary concern?",
    options: Object.entries(skinConcernLabels).map(([value, label]) => ({
      value: value as SkinConcern,
      label,
    })),
  },
  {
    key: "routineSize" as const,
    title: "How many steps in your current routine?",
    options: [
      { value: "minimal" as const, label: "1–2 steps (minimal)" },
      { value: "moderate" as const, label: "3–4 steps (moderate)" },
      { value: "comprehensive" as const, label: "5+ steps (comprehensive)" },
    ],
  },
  {
    key: "budget" as const,
    title: "What's your budget per product?",
    options: [
      { value: "essential" as const, label: "Under $30" },
      { value: "balanced" as const, label: "$30–$45" },
      { value: "premium" as const, label: "$45+" },
    ],
  },
];

export default function RoutineQuizPage() {
  const prefersReducedMotion = useReducedMotion();
  const {
    answers,
    currentStep,
    isComplete,
    setAnswer,
    nextStep,
    prevStep,
    complete,
    reset,
  } = useQuizStore();
  const addAll = useCartStore((s) => s.addAll);
  const addItem = useCartStore((s) => s.addItem);

  const progress = isComplete
    ? 100
    : ((currentStep + 1) / TOTAL_STEPS) * 100;

  const results = isComplete ? getQuizRecommendations(answers) : [];

  const currentQuestion = questions[currentStep];
  const currentAnswer = currentQuestion
    ? answers[currentQuestion.key]
    : null;

  const handleSelect = (value: QuizAnswers[keyof QuizAnswers]) => {
    if (!currentQuestion) return;
    setAnswer(currentQuestion.key, value as never);
  };

  const handleNext = () => {
    if (currentStep < TOTAL_STEPS - 1) {
      nextStep();
    } else {
      complete();
    }
  };

  useEffect(() => {
    if (isComplete) return;
    if (currentStep >= TOTAL_STEPS) {
      complete();
    }
  }, [currentStep, isComplete, complete]);

  const slideVariants = {
    enter: (direction: number) => ({
      x: prefersReducedMotion ? 0 : direction > 0 ? 80 : -80,
      opacity: prefersReducedMotion ? 1 : 0,
    }),
    center: { x: 0, opacity: 1 },
    exit: (direction: number) => ({
      x: prefersReducedMotion ? 0 : direction > 0 ? -80 : 80,
      opacity: prefersReducedMotion ? 1 : 0,
    }),
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 md:px-8 md:py-20">
      <header className="mb-10 space-y-4">
        <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
          Build your routine
        </p>
        <h1 className="font-display text-4xl">
          {isComplete ? "Your formula match" : "Routine quiz"}
        </h1>
        <FormulaStrip
          fill={progress}
          label={isComplete ? "Analysis complete" : `Step ${Math.min(currentStep + 1, TOTAL_STEPS)} of ${TOTAL_STEPS}`}
        />
      </header>

      {isComplete ? (
        <div className="space-y-10">
          {results.length === 0 ? (
            <div className="border border-line bg-paper p-8 text-center">
              <p className="font-display text-xl">No exact matches yet</p>
              <p className="mt-2 text-sm text-muted-foreground">
                Try retaking the quiz with different answers, or browse the full
                range — every formula includes full INCI disclosure.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Button variant="secondary" onClick={reset}>
                  Retake quiz
                </Button>
                <Button asChild>
                  <Link href="/shop">Browse all products</Link>
                </Button>
              </div>
            </div>
          ) : (
            <>
              {results.map((result) => (
            <div
              key={result.product.id}
              className="border border-line bg-paper p-6 space-y-4"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h2 className="font-display text-xl">
                    {result.product.name}
                  </h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {result.reason}
                  </p>
                </div>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => addItem(result.product.id)}
                >
                  Add to bag
                </Button>
              </div>
              <FormulaStrip
                fill={result.matchStrength}
                label="Match strength"
              />
              <IngredientBar
                name={result.product.keyIngredient.split(" ").slice(-2).join(" ")}
                percentage={
                  result.product.ingredients.find((i) => i.isKey)?.percentage ?? 2
                }
                highlight
              />
            </div>
          ))}

          <div className="flex flex-wrap gap-3">
            <Button
              onClick={() => addAll(results.map((r) => r.product.id))}
            >
              Add all to bag
            </Button>
            <Button variant="secondary" onClick={reset}>
              Retake quiz
            </Button>
            <Button variant="link" asChild>
              <Link href="/shop">Browse all products</Link>
            </Button>
          </div>
            </>
          )}
        </div>
      ) : (
        <>
          <AnimatePresence mode="wait" custom={1}>
            <motion.div
              key={currentStep}
              custom={1}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: prefersReducedMotion ? 0 : 0.3 }}
              className="space-y-6"
            >
              <h2 className="font-display text-2xl">
                {currentQuestion?.title}
              </h2>

              <div className="grid gap-3">
                {currentQuestion?.options.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => handleSelect(option.value)}
                    className={`border px-5 py-4 text-left text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-moss focus-visible:ring-offset-2 focus-visible:ring-offset-stone ${
                      currentAnswer === option.value
                        ? "border-moss bg-paper"
                        : "border-line bg-stone hover:border-moss/50"
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-10 flex justify-between">
            <Button
              variant="ghost"
              onClick={prevStep}
              disabled={currentStep === 0}
            >
              Back
            </Button>
            <Button onClick={handleNext} disabled={!currentAnswer}>
              {currentStep === TOTAL_STEPS - 1 ? "See results" : "Continue"}
            </Button>
          </div>
        </>
      )}
    </div>
  );
}

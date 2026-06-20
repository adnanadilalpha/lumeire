"use client";

import { cn } from "@/lib/utils";

interface FormulaStripProps {
  /** 0–100 fill percentage for progress/match indicators */
  fill?: number;
  /** Show as divider only (no fill animation) */
  variant?: "fill" | "divider" | "ingredients";
  className?: string;
  label?: string;
}

export function FormulaStrip({
  fill = 100,
  variant = "fill",
  className,
  label,
}: FormulaStripProps) {
  if (variant === "divider") {
    return (
      <div
        className={cn("relative h-px w-full bg-line", className)}
        aria-hidden="true"
      >
        <div
          className="absolute inset-y-0 left-0 bg-moss/40"
          style={{ width: "33%" }}
        />
        <div
          className="absolute inset-y-0 left-1/3 bg-clay/30"
          style={{ width: "22%" }}
        />
        <div
          className="absolute inset-y-0 right-0 bg-moss/20"
          style={{ width: "18%" }}
        />
      </div>
    );
  }

  return (
    <div className={cn("space-y-1", className)}>
      {label && (
        <div className="flex items-center justify-between text-xs">
          <span className="font-mono uppercase tracking-wider text-muted-foreground">
            {label}
          </span>
          {variant === "fill" && (
            <span className="font-mono text-ink">{Math.round(fill)}%</span>
          )}
        </div>
      )}
      <div
        className="relative h-1.5 w-full overflow-hidden bg-line"
        role="progressbar"
        aria-valuenow={fill}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label ?? "Progress"}
      >
        <div
          className="absolute inset-y-0 left-0 bg-moss transition-all duration-500 ease-out motion-reduce:transition-none"
          style={{ width: `${Math.min(100, Math.max(0, fill))}%` }}
        />
        {variant === "ingredients" && (
          <>
            <div
              className="absolute inset-y-0 bg-clay/60"
              style={{ left: "45%", width: "12%" }}
            />
            <div
              className="absolute inset-y-0 bg-moss/30"
              style={{ left: "70%", width: "8%" }}
            />
          </>
        )}
      </div>
    </div>
  );
}

interface IngredientBarProps {
  name: string;
  percentage: number;
  inciName?: string;
  highlight?: boolean;
  className?: string;
}

export function IngredientBar({
  name,
  percentage,
  inciName,
  highlight = false,
  className,
}: IngredientBarProps) {
  const maxPercentage = 10;
  const barWidth = Math.min(100, (percentage / maxPercentage) * 100);

  return (
    <div className={cn("space-y-1", className)}>
      <div className="flex items-baseline justify-between gap-4">
        <span
          className={cn(
            "text-sm",
            highlight ? "font-medium text-clay" : "text-ink"
          )}
        >
          {name}
        </span>
        <span className="font-mono text-sm tabular-nums text-ink">
          {percentage}%
        </span>
      </div>
      <div className="relative h-1 w-full bg-line">
        <div
          className={cn(
            "absolute inset-y-0 left-0",
            highlight ? "bg-clay" : "bg-moss"
          )}
          style={{ width: `${barWidth}%` }}
        />
      </div>
      {inciName && (
        <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
          {inciName}
        </p>
      )}
    </div>
  );
}

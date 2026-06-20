import { cn } from "@/lib/utils";

interface ProductSectionProps {
  title: string;
  eyebrow?: string;
  children: React.ReactNode;
  className?: string;
  narrow?: boolean;
  tone?: "paper" | "stone" | "ink";
}

const toneStyles = {
  paper: "bg-paper text-ink",
  stone: "bg-stone text-ink",
  ink: "bg-ink text-paper [&_.text-muted-foreground]:text-paper/55",
};

export function ProductSection({
  title,
  eyebrow,
  children,
  className,
  narrow = true,
  tone = "paper",
}: ProductSectionProps) {
  return (
    <section
      className={cn(
        "border-t border-line py-14 md:py-20",
        toneStyles[tone],
        className
      )}
    >
      <div
        className={cn(
          "mx-auto px-5 sm:px-6 md:px-8",
          narrow ? "max-w-3xl" : "max-w-7xl"
        )}
      >
        {eyebrow && (
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
            {eyebrow}
          </p>
        )}
        <h2 className="mt-2 font-display text-2xl md:text-3xl lg:text-4xl">
          {title}
        </h2>
        <div className="mt-6 md:mt-8">{children}</div>
      </div>
    </section>
  );
}

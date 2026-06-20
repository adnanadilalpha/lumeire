const items = [
  "2% Salicylic Acid",
  "15% Zinc Oxide",
  "10% Niacinamide",
  "Full INCI Disclosure",
  "0.3% Retinol",
  "3% Ceramide NP",
  "Multi-weight HA",
  "No proprietary blends",
];

export function HomeMarquee() {
  const doubled = [...items, ...items];

  return (
    <div className="overflow-hidden border-b border-line bg-ink py-3.5">
      <div className="marquee-track flex w-max gap-10 motion-reduce:animate-none">
        {doubled.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="flex shrink-0 items-center gap-10 font-mono text-xs uppercase tracking-[0.25em] text-paper/80"
          >
            {item}
            <span className="text-clay" aria-hidden>
              ◆
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { products } from "@/lib/data";

const categoryMeta: Record<
  string,
  {
    imageId: string;
    description: string;
    span: string;
    tint: string;
  }
> = {
  Cleanse: {
    imageId: "1",
    description: "Low-foam gels & cream cleansers",
    span: "md:col-span-2 md:row-span-2",
    tint: "from-moss/90 via-moss/40 to-transparent",
  },
  Treat: {
    imageId: "2",
    description: "Serums, acids & actives",
    span: "md:col-span-2",
    tint: "from-ink/90 via-ink/50 to-transparent",
  },
  Moisturize: {
    imageId: "3",
    description: "Barrier repair & hydration",
    span: "md:col-span-1",
    tint: "from-clay/80 via-clay/30 to-transparent",
  },
  Protect: {
    imageId: "4",
    description: "Mineral SPF, disclosed filters",
    span: "md:col-span-1",
    tint: "from-ink/85 via-moss/30 to-transparent",
  },
  Sets: {
    imageId: "16",
    description: "Curated routine kits",
    span: "md:col-span-2",
    tint: "from-ink/90 via-clay/20 to-transparent",
  },
};

export function HomeCategories() {
  const categories = Object.entries(categoryMeta).map(([name, meta]) => {
    const product = products.find((p) => p.id === meta.imageId);
    const count = products.filter((p) => p.category === name).length;
    return { name, ...meta, product, count };
  });

  return (
    <section className="border-y border-line bg-ink">
      <div className="page-container py-16 md:py-24">
        <div className="flex items-end justify-between gap-6 border-b border-paper/10 pb-8">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-moss">
              01 — Shop
            </p>
            <h2 className="mt-3 font-display text-3xl text-paper md:text-5xl">
              Shop by category
            </h2>
            <p className="mt-3 max-w-md text-sm text-paper/50">
              Five categories. Sixteen formulas. Every ingredient disclosed.
            </p>
          </div>
          <Link
            href="/shop"
            className="hidden items-center gap-2 border border-paper/20 px-5 py-2.5 text-sm text-paper no-underline transition-colors hover:border-moss hover:text-moss md:inline-flex"
          >
            View all formulas
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>

        <div className="mt-8 grid gap-3 sm:grid-cols-2 md:grid-cols-4 md:grid-rows-2 md:gap-3">
          {categories.map(({ name, description, span, product, count, tint }) => (
            <Link
              key={name}
              href={`/shop?category=${encodeURIComponent(name)}`}
              className={`group relative min-h-[220px] overflow-hidden rounded-2xl border border-paper/10 bg-ink no-underline transition-all hover:border-moss/60 hover:no-underline md:min-h-0 ${span}`}
            >
              {product && (
                <Image
                  src={product.image}
                  alt={name}
                  fill
                  className="object-cover opacity-70 transition-all duration-700 group-hover:scale-105 group-hover:opacity-80 motion-reduce:transition-none motion-reduce:transform-none"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
              )}
              <div
                className={`absolute inset-0 bg-linear-to-t ${tint}`}
                aria-hidden
              />
              <div className="absolute inset-0 bg-ink/20 transition-colors group-hover:bg-ink/10" />

              <div className="relative flex h-full min-h-[220px] flex-col justify-between p-6 md:min-h-0">
                <span className="inline-flex w-fit border border-paper/20 bg-ink/40 px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-paper/80 backdrop-blur-sm">
                  {count} formulas
                </span>

                <div>
                  <div className="flex items-end justify-between gap-3">
                    <h3 className="font-display text-3xl text-paper md:text-4xl">
                      {name}
                    </h3>
                    <ArrowUpRight
                      className="h-5 w-5 shrink-0 text-paper/40 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-moss"
                      aria-hidden
                    />
                  </div>
                  <p className="mt-2 text-sm text-paper/60">{description}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-6 text-center md:hidden">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 border border-paper/20 px-6 py-3 text-sm text-paper no-underline"
          >
            View all formulas
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

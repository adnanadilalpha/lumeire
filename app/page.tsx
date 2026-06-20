import { Hero } from "@/components/sections/hero";
import { HomeMarquee } from "@/components/sections/home-marquee";
import { HomePromoBanner } from "@/components/sections/home-promo-banner";
import { TrustBar } from "@/components/sections/trust-bar";
import { HomeCategories } from "@/components/sections/home-categories";
import { HomeBrandFilm } from "@/components/sections/home-brand-film";
import { HomeProductRail } from "@/components/sections/home-product-rail";
import { HomeEditorial } from "@/components/sections/home-editorial";
import { HomeSeeAction } from "@/components/sections/home-see-action";
import { HowDifferent } from "@/components/sections/how-different";
import { QuizCta } from "@/components/sections/quiz-cta";
import { HomeStickyCta } from "@/components/sections/home-sticky-cta";
import { bestsellerIds, products } from "@/lib/data";

export default function HomePage() {
  const bestsellers = products.filter((p) => bestsellerIds.includes(p.id));
  const newArrivals = products.filter((p) => p.isNew);

  return (
    <>
      <div className="pb-24 md:pb-0">
        <Hero />
        <HomeMarquee />
        <div id="sticky-cta-sentinel" className="h-px w-full" aria-hidden />
        <HomePromoBanner />
        <HomeCategories />
        <HomeBrandFilm />
        <TrustBar />
        <HomeProductRail
          index="03 — Bestsellers"
          title="Most loved"
          subtitle="Formulas our community returns to — every one with full INCI disclosure."
          products={bestsellers.slice(0, 4)}
          showSoldCounts
        />
        <HomeEditorial />
        <HomeProductRail
          index="05 — New"
          title="New arrivals"
          subtitle="Recently added to the range — limited first batches."
          products={
            newArrivals.length >= 4
              ? newArrivals
              : products.filter((p) => p.isNew || p.bestseller).slice(0, 4)
          }
          variant="ink"
        />
        <HomeSeeAction />
        <HowDifferent />
        <QuizCta />
        <HomeStickyCta />
      </div>
    </>
  );
}

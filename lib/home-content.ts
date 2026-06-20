/** Homepage editorial & CRO mock content */

export const modelImages = {
  hero: "/images/model-hero.jpg",
  routine: "/images/model-routine.jpg",
  editorial: "/images/model-editorial.jpg",
  lifestyle: "/images/model-lifestyle.jpg",
  ritual: "/images/model-ritual.jpg",
} as const;

export const heroTestimonials = [
  {
    name: "Maya K.",
    rating: 5,
    quote: "Finally a brand that lists every percentage. My barrier has never felt this calm.",
    productSlug: "barrier-repair-moisturizer",
  },
  {
    name: "Jordan L.",
    rating: 5,
    quote: "The hydrating serum changed my routine — plump skin, zero mystery ingredients.",
    productSlug: "hydrating-serum",
  },
];

export const homeStats = {
  reviewCount: 12847,
  avgRating: 4.9,
  soldThisWeek: 342,
  communityMembers: 8400,
};

export const pressLogos = [
  { name: "Vogue", abbr: "VOG" },
  { name: "Allure", abbr: "ALL" },
  { name: "Byrdie", abbr: "BYR" },
  { name: "Into The Gloss", abbr: "ITG" },
  { name: "The Cut", abbr: "CUT" },
];

export const productSoldCounts: Record<string, number> = {
  "1": 89,
  "2": 124,
  "4": 67,
  "7": 98,
  "10": 76,
  "16": 54,
};

export const beforeAfterCases = [
  {
    id: "barrier",
    slug: "barrier-repair-moisturizer",
    label: "Barrier repair · 28 days",
    concern: "Dryness & redness",
    product: "Barrier Repair Moisturizer",
    before: "Visible flaking, tightness after cleanse",
    after: "Calmer tone, sustained hydration through the day",
  },
  {
    id: "clarity",
    slug: "clarifying-gel-cleanser",
    label: "Clarity · 21 days",
    concern: "Congestion & dullness",
    product: "Clarifying Gel Cleanser",
    before: "Uneven texture, post-cleanse tightness",
    after: "Smoother surface, pores look refined",
  },
  {
    id: "glow",
    slug: "hydrating-serum",
    label: "Radiance · 14 days",
    concern: "Dullness & dehydration",
    product: "Hydrating Serum",
    before: "Flat, thirsty-looking skin",
    after: "Plumper, light-reflecting finish",
  },
];

export const limitedBatchNote =
  "Batch L-042 · small run · restock alerts open";

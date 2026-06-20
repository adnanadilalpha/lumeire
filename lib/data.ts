import type { Product, QuizAnswers, SkinConcern, SkinType, Subscription } from "./types";
import { extraProducts } from "./catalog-extras";

export const products: Product[] = [
  {
    id: "1",
    slug: "clarifying-gel-cleanser",
    name: "Clarifying Gel Cleanser",
    tagline: "Low-foam cleanse without stripping",
    description:
      "A transparent gel formula that removes daily buildup while preserving your skin barrier. Every active is listed at its exact concentration — no hidden blends.",
    price: 2800,
    image: "/images/clarifying-cleanser.jpg",
    category: "Cleanse",
    skinConcerns: ["acne", "redness", "dullness"],
    ingredientTypes: ["active", "humectant"],
    skinTypes: ["oily", "combination", "normal"],
    keyIngredient: "2% Salicylic Acid",
    routineStep: "cleanse",
    bestseller: true,
    ingredients: [
      {
        id: "i1",
        name: "Salicylic Acid",
        inciName: "SALICYLIC ACID",
        percentage: 2,
        description:
          "Oil-soluble BHA that penetrates pores to dissolve congestion without over-drying surface skin.",
        isKey: true,
      },
      {
        id: "i2",
        name: "Niacinamide",
        inciName: "NIACINAMIDE",
        percentage: 3,
        description:
          "Regulates sebum production and visibly reduces redness while cleansing.",
      },
      {
        id: "i3",
        name: "Aloe Vera",
        inciName: "ALOE BARBADENSIS LEAF JUICE",
        percentage: 8,
        description:
          "Soothes skin during cleansing to prevent the tight, stripped feeling common in gel cleansers.",
      },
      {
        id: "i4",
        name: "Glycerin",
        inciName: "GLYCERIN",
        percentage: 5,
        description: "Humectant that draws moisture to skin even as surfactants lift impurities.",
      },
    ],
  },
  {
    id: "2",
    slug: "hydrating-serum",
    name: "Hydrating Serum",
    tagline: "Multi-weight hydration, fully disclosed",
    description:
      "Three molecular weights of hyaluronic acid layered for surface and deep hydration. The full INCI breakdown is on every label — because you should know what you're paying for.",
    price: 4200,
    image: "/images/hydrating-serum.jpg",
    category: "Treat",
    skinConcerns: ["dryness", "dullness", "aging"],
    ingredientTypes: ["humectant", "antioxidant"],
    skinTypes: ["dry", "combination", "sensitive", "normal"],
    keyIngredient: "Multi-weight Hyaluronic Acid",
    routineStep: "treat",
    bestseller: true,
    ingredients: [
      {
        id: "i5",
        name: "Hyaluronic Acid (High MW)",
        inciName: "SODIUM HYALURONATE",
        percentage: 1.5,
        description: "Forms a moisture-retaining film on the skin surface.",
        isKey: true,
      },
      {
        id: "i6",
        name: "Hyaluronic Acid (Low MW)",
        inciName: "HYDROLYZED HYALURONIC ACID",
        percentage: 0.5,
        description: "Penetrates deeper layers for sustained hydration from within.",
        isKey: true,
      },
      {
        id: "i7",
        name: "Panthenol",
        inciName: "PANTHENOL",
        percentage: 2,
        description: "Pro-vitamin B5 that supports barrier repair alongside hydration.",
      },
      {
        id: "i8",
        name: "Resveratrol",
        inciName: "RESVERATROL",
        percentage: 0.3,
        description: "Antioxidant that protects newly hydrated skin from environmental stress.",
      },
    ],
  },
  {
    id: "3",
    slug: "barrier-repair-moisturizer",
    name: "Barrier Repair Moisturizer",
    tagline: "Ceramides at clinical levels",
    description:
      "A ceramide-dominant cream that rebuilds compromised skin barriers. We publish exact percentages because 'ceramide complex' tells you nothing.",
    price: 4800,
    image: "/images/barrier-moisturizer.jpg",
    category: "Moisturize",
    skinConcerns: ["dryness", "redness", "aging"],
    ingredientTypes: ["emollient", "humectant"],
    skinTypes: ["dry", "sensitive", "combination", "normal"],
    keyIngredient: "3% Ceramide NP",
    routineStep: "moisturize",
    ingredients: [
      {
        id: "i9",
        name: "Ceramide NP",
        inciName: "CERAMIDE NP",
        percentage: 3,
        description:
          "Replenishes lipids in the stratum corneum — the primary structural component of your skin barrier.",
        isKey: true,
      },
      {
        id: "i10",
        name: "Squalane",
        inciName: "SQUALANE",
        percentage: 5,
        description: "Biomimetic emollient that seals moisture without occlusive heaviness.",
      },
      {
        id: "i11",
        name: "Cholesterol",
        inciName: "CHOLESTEROL",
        percentage: 1,
        description: "Works synergistically with ceramides to restore barrier integrity.",
      },
      {
        id: "i12",
        name: "Shea Butter",
        inciName: "BUTYROSPERMUM PARKII BUTTER",
        percentage: 4,
        description: "Rich emollient for overnight barrier recovery.",
      },
    ],
  },
  {
    id: "4",
    slug: "mineral-spf-30",
    name: "Mineral SPF 30",
    tagline: "Zinc oxide, no white cast formula",
    description:
      "Broad-spectrum mineral protection with a transparent finish. Full UV filter disclosure — no chemical filters hidden under 'proprietary blend.'",
    price: 3600,
    image: "/images/mineral-spf.jpg",
    category: "Protect",
    skinConcerns: ["aging", "hyperpigmentation", "redness"],
    ingredientTypes: ["active"],
    skinTypes: ["sensitive", "dry", "normal", "combination"],
    keyIngredient: "15% Zinc Oxide",
    routineStep: "protect",
    bestseller: true,
    ingredients: [
      {
        id: "i13",
        name: "Zinc Oxide",
        inciName: "ZINC OXIDE",
        percentage: 15,
        description:
          "Physical UV filter that reflects UVA and UVB rays. Non-nano particle size for safety and transparency.",
        isKey: true,
      },
      {
        id: "i14",
        name: "Tocopherol",
        inciName: "TOCOPHEROL",
        percentage: 0.5,
        description: "Vitamin E antioxidant that stabilizes the formula and protects skin post-UV exposure.",
      },
      {
        id: "i15",
        name: "Bisabolol",
        inciName: "BISABOLOL",
        percentage: 0.3,
        description: "Calms skin — especially important for sensitive types using daily SPF.",
      },
    ],
  },
  {
    id: "5",
    slug: "retinol-treatment",
    name: "Retinol Treatment",
    tagline: "0.3% encapsulated retinol",
    description:
      "Gradual-release retinol for visible texture and tone improvement without the guesswork. Encapsulation percentage and retinol strength both disclosed.",
    price: 5200,
    image: "/images/retinol-treatment.jpg",
    category: "Treat",
    skinConcerns: ["aging", "hyperpigmentation", "acne", "dullness"],
    ingredientTypes: ["active", "antioxidant"],
    skinTypes: ["normal", "combination", "oily"],
    keyIngredient: "0.3% Encapsulated Retinol",
    routineStep: "treat",
    ingredients: [
      {
        id: "i16",
        name: "Retinol",
        inciName: "RETINOL",
        percentage: 0.3,
        description:
          "Gold-standard cell communicator that accelerates turnover and reduces fine lines over 8–12 weeks.",
        isKey: true,
      },
      {
        id: "i17",
        name: "Bakuchiol",
        inciName: "BAKUCHIOL",
        percentage: 0.5,
        description: "Plant-based retinol alternative that supports retinol tolerance.",
      },
      {
        id: "i18",
        name: "Peptide Complex",
        inciName: "PALMITOYL TRIPEPTIDE-1",
        percentage: 2,
        description: "Signals collagen production alongside retinol's turnover effects.",
      },
    ],
  },
  {
    id: "6",
    slug: "niacinamide-booster",
    name: "Niacinamide Booster",
    tagline: "10% niacinamide, zero filler",
    description:
      "A single-ingredient-focused booster at the concentration shown effective in peer-reviewed studies. No dilution, no mystery bases.",
    price: 2400,
    image: "/images/niacinamide-booster.jpg",
    category: "Treat",
    skinConcerns: ["acne", "hyperpigmentation", "redness", "dullness"],
    ingredientTypes: ["active"],
    skinTypes: ["oily", "combination", "normal", "sensitive"],
    keyIngredient: "10% Niacinamide",
    routineStep: "treat",
    ingredients: [
      {
        id: "i19",
        name: "Niacinamide",
        inciName: "NIACINAMIDE",
        percentage: 10,
        description:
          "Clinically studied at 10% for pore appearance, oil regulation, and uneven tone.",
        isKey: true,
      },
      {
        id: "i20",
        name: "Zinc PCA",
        inciName: "ZINC PCA",
        percentage: 1,
        description: "Antimicrobial zinc salt that complements niacinamide for blemish-prone skin.",
      },
      {
        id: "i21",
        name: "Allantoin",
        inciName: "ALLANTOIN",
        percentage: 0.5,
        description: "Soothing agent that prevents irritation at high niacinamide concentrations.",
      },
    ],
  },
  ...extraProducts,
];

export const featuredProductIds = ["2", "3", "5", "7", "10", "16"];
export const bestsellerIds = ["2", "7", "10", "16", "1", "4"];

export const productCategories = [
  "All",
  "Cleanse",
  "Treat",
  "Moisturize",
  "Protect",
  "Sets",
] as const;

export type ProductCategory = (typeof productCategories)[number];

export const FREE_SHIPPING_THRESHOLD = 5000;
export const PROMO_CODES: Record<string, number> = {
  WELCOME10: 0.1,
  LUMIERE15: 0.15,
};

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getInciListing(product: Product): string {
  return product.ingredients.map((i) => i.inciName).join(", ");
}

export function getHowToUse(product: Product): string {
  switch (product.routineStep) {
    case "cleanse":
      return "Apply to damp skin AM & PM. Massage gently and rinse thoroughly. Follow with treatment or moisturizer.";
    case "treat":
      return "Apply 2–3 drops to cleansed skin before moisturizer. Use retinol PM only; other treatments AM or PM as directed.";
    case "moisturize":
      return "Apply a pea-sized amount to freshly cleansed skin AM & PM. For daytime use, follow with SPF.";
    case "protect":
      return "Apply generously as the final step every morning. Reapply every two hours when outdoors.";
  }
}

export function getProductTexture(product: Product): string {
  switch (product.routineStep) {
    case "cleanse":
      return "Light gel that rinses clean without residue";
    case "treat":
      return "Serum-weight fluid that absorbs quickly";
    case "moisturize":
      return "Cushiony cream that melts into skin";
    case "protect":
      return "Silky mineral lotion, no white cast";
  }
}

export function getRoutineStepLabel(
  step: Product["routineStep"]
): string {
  switch (step) {
    case "cleanse":
      return "Cleanse";
    case "treat":
      return "Treat";
    case "moisturize":
      return "Moisturize";
    case "protect":
      return "Protect";
  }
}

export function getRelatedProducts(excludeId: string): Product[] {
  return products.filter((p) => p.id !== excludeId);
}

export const skinConcernLabels: Record<SkinConcern, string> = {
  dryness: "Dryness",
  acne: "Acne & Blemishes",
  aging: "Fine Lines & Aging",
  redness: "Redness & Sensitivity",
  dullness: "Dullness",
  hyperpigmentation: "Hyperpigmentation",
};

export const skinTypeLabels: Record<SkinType, string> = {
  dry: "Dry",
  oily: "Oily",
  combination: "Combination",
  sensitive: "Sensitive",
  normal: "Normal",
};

export function getQuizRecommendations(answers: QuizAnswers) {
  if (
    !answers.skinType ||
    !answers.primaryConcern ||
    !answers.routineSize ||
    !answers.budget
  ) {
    return [];
  }

  const scored = products.map((product) => {
    let score = 0;

    if (product.skinTypes.includes(answers.skinType!)) score += 30;
    if (product.skinConcerns.includes(answers.primaryConcern!)) score += 40;

    const budgetMatch =
      (answers.budget === "essential" && product.price <= 3000) ||
      (answers.budget === "balanced" &&
        product.price > 3000 &&
        product.price <= 4500) ||
      (answers.budget === "premium" && product.price > 4500);
    if (budgetMatch) score += 15;

    if (answers.routineSize === "minimal") {
      if (["cleanse", "moisturize", "protect"].includes(product.routineStep))
        score += 15;
    } else if (answers.routineSize === "moderate") {
      score += 10;
    } else {
      if (product.routineStep === "treat") score += 15;
    }

    const reasons: string[] = [];
    if (product.skinConcerns.includes(answers.primaryConcern!)) {
      reasons.push(
        `Targets ${skinConcernLabels[answers.primaryConcern!].toLowerCase()}`
      );
    }
    if (product.skinTypes.includes(answers.skinType!)) {
      reasons.push(`Formulated for ${skinTypeLabels[answers.skinType!].toLowerCase()} skin`);
    }

    return {
      product,
      reason: reasons.join(" · ") || "Complements your routine goals",
      matchStrength: Math.min(score, 95),
    };
  });

  const routineSteps = new Set<string>();
  const results = scored
    .sort((a, b) => b.matchStrength - a.matchStrength)
    .filter((item) => {
      if (routineSteps.has(item.product.routineStep)) return false;
      routineSteps.add(item.product.routineStep);
      return true;
    })
    .slice(0, 3);

  return results;
}

export const initialQuizAnswers: QuizAnswers = {
  skinType: null,
  primaryConcern: null,
  routineSize: null,
  budget: null,
};

export const mockSubscriptions: Subscription[] = [
  {
    id: "sub-1",
    productId: "2",
    frequencyWeeks: 8,
    nextDelivery: "2026-07-15",
    status: "active",
  },
  {
    id: "sub-2",
    productId: "4",
    frequencyWeeks: 12,
    nextDelivery: "2026-08-02",
    status: "active",
  },
];

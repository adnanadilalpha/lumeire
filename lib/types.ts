export type SkinConcern =
  | "dryness"
  | "acne"
  | "aging"
  | "redness"
  | "dullness"
  | "hyperpigmentation";

export type SkinType = "dry" | "oily" | "combination" | "sensitive" | "normal";

export type IngredientType =
  | "humectant"
  | "emollient"
  | "active"
  | "antioxidant"
  | "exfoliant";

export interface Ingredient {
  id: string;
  name: string;
  inciName: string;
  percentage: number;
  description: string;
  isKey?: boolean;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  price: number;
  image: string;
  category: string;
  skinConcerns: SkinConcern[];
  ingredientTypes: IngredientType[];
  skinTypes: SkinType[];
  ingredients: Ingredient[];
  keyIngredient: string;
  routineStep: "cleanse" | "treat" | "moisturize" | "protect";
  bestseller?: boolean;
  isNew?: boolean;
}

export interface QuizAnswers {
  skinType: SkinType | null;
  primaryConcern: SkinConcern | null;
  routineSize: "minimal" | "moderate" | "comprehensive" | null;
  budget: "essential" | "balanced" | "premium" | null;
}

export interface QuizResult {
  product: Product;
  reason: string;
  matchStrength: number;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  email: string;
  createdAt: string;
}

export interface Subscription {
  id: string;
  productId: string;
  frequencyWeeks: number;
  nextDelivery: string;
  status: "active" | "skipped";
}

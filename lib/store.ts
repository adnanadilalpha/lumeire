"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartItem, QuizAnswers, Order } from "@/lib/types";
import { initialQuizAnswers, PROMO_CODES } from "@/lib/data";
import { getProductById } from "@/lib/data";

interface CartStore {
  items: CartItem[];
  isOpen: boolean;
  promoCode: string | null;
  lastAddedProductId: string | null;
  addItem: (productId: string) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  addAll: (productIds: string[]) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  clearLastAdded: () => void;
  applyPromo: (code: string) => boolean;
  clearPromo: () => void;
  totalItems: () => number;
  subtotal: () => number;
  discount: () => number;
  total: () => number;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      promoCode: null,
      lastAddedProductId: null,
      addItem: (productId) => {
        set((state) => {
          const existing = state.items.find((i) => i.productId === productId);
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.productId === productId
                  ? { ...i, quantity: i.quantity + 1 }
                  : i
              ),
              lastAddedProductId: productId,
            };
          }
          return {
            items: [...state.items, { productId, quantity: 1 }],
            lastAddedProductId: productId,
          };
        });
      },
      removeItem: (productId) =>
        set((state) => ({
          items: state.items.filter((i) => i.productId !== productId),
        })),
      updateQuantity: (productId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(productId);
          return;
        }
        set((state) => ({
          items: state.items.map((i) =>
            i.productId === productId ? { ...i, quantity } : i
          ),
        }));
      },
      addAll: (productIds) => {
        productIds.forEach((id) => get().addItem(id));
      },
      clearCart: () => set({ items: [], promoCode: null }),
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
      clearLastAdded: () => set({ lastAddedProductId: null }),
      applyPromo: (code) => {
        const normalized = code.trim().toUpperCase();
        if (PROMO_CODES[normalized]) {
          set({ promoCode: normalized });
          return true;
        }
        return false;
      },
      clearPromo: () => set({ promoCode: null }),
      totalItems: () =>
        get().items.reduce((sum, item) => sum + item.quantity, 0),
      subtotal: () =>
        get().items.reduce((sum, item) => {
          const product = getProductById(item.productId);
          return sum + (product ? product.price * item.quantity : 0);
        }, 0),
      discount: () => {
        const code = get().promoCode;
        if (!code || !PROMO_CODES[code]) return 0;
        return Math.round(get().subtotal() * PROMO_CODES[code]);
      },
      total: () => get().subtotal() - get().discount(),
    }),
    {
      name: "lumiere-cart",
      partialize: (state) => ({
        items: state.items,
        promoCode: state.promoCode,
      }),
    }
  )
);

interface UiStore {
  newsletterDismissed: boolean;
  dismissNewsletter: () => void;
}

export const useUiStore = create<UiStore>()(
  persist(
    (set) => ({
      newsletterDismissed: false,
      dismissNewsletter: () => set({ newsletterDismissed: true }),
    }),
    { name: "lumiere-ui" }
  )
);

interface OrderStore {
  orders: Order[];
  placeOrder: (email: string, shipping?: number) => Order | null;
  getOrder: (id: string) => Order | undefined;
}

export const useOrderStore = create<OrderStore>()(
  persist(
    (set, get) => ({
      orders: [],
      placeOrder: (email, shipping = 0) => {
        const cart = useCartStore.getState();
        if (cart.items.length === 0) return null;

        const order: Order = {
          id: `LM-${Date.now().toString(36).toUpperCase()}`,
          items: [...cart.items],
          subtotal: cart.subtotal(),
          discount: cart.discount(),
          shipping,
          total: cart.total() + shipping,
          email,
          createdAt: new Date().toISOString(),
        };

        set((state) => ({ orders: [order, ...state.orders] }));
        cart.clearCart();
        return order;
      },
      getOrder: (id) => get().orders.find((o) => o.id === id),
    }),
    { name: "lumiere-orders" }
  )
);

interface QuizStore {
  answers: QuizAnswers;
  currentStep: number;
  isComplete: boolean;
  setAnswer: <K extends keyof QuizAnswers>(
    key: K,
    value: QuizAnswers[K]
  ) => void;
  nextStep: () => void;
  prevStep: () => void;
  reset: () => void;
  complete: () => void;
}

export const useQuizStore = create<QuizStore>()(
  persist(
    (set) => ({
      answers: initialQuizAnswers,
      currentStep: 0,
      isComplete: false,
      setAnswer: (key, value) =>
        set((state) => ({
          answers: { ...state.answers, [key]: value },
        })),
      nextStep: () =>
        set((state) => ({ currentStep: state.currentStep + 1 })),
      prevStep: () =>
        set((state) => ({
          currentStep: Math.max(0, state.currentStep - 1),
        })),
      reset: () =>
        set({
          answers: initialQuizAnswers,
          currentStep: 0,
          isComplete: false,
        }),
      complete: () => set({ isComplete: true }),
    }),
    { name: "lumiere-quiz" }
  )
);

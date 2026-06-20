"use client";

import dynamic from "next/dynamic";

const NewsletterPopup = dynamic(
  () =>
    import("@/components/cro/newsletter-popup").then((m) => m.NewsletterPopup),
  { ssr: false }
);

const CartToast = dynamic(
  () => import("@/components/cro/cart-toast").then((m) => m.CartToast),
  { ssr: false }
);

export function CroProvider() {
  return (
    <>
      <NewsletterPopup />
      <CartToast />
    </>
  );
}

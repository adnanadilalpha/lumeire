import type { Metadata } from "next";
import { Suspense } from "react";
import ShopClient from "./shop-client";

export const metadata: Metadata = {
  title: "Shop",
  description: "Browse Lumière Skin formulas with full ingredient disclosure.",
};

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="py-20 text-center text-muted-foreground">
          Loading shop…
        </div>
      }
    >
      <ShopClient />
    </Suspense>
  );
}

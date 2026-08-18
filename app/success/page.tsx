"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useCart } from "@/lib/cart-store";

export default function SuccessPage() {
  const clear = useCart((s) => s.clear);

  useEffect(() => {
    clear();
  }, [clear]);

  return (
    <div className="max-w-xl mx-auto px-6 py-32 text-center">
      <div className="text-goldDim uppercase tracking-[0.35em] text-xs mb-4">
        Order Confirmed
      </div>
      <h1 className="font-display text-4xl mb-6">Your piece is on its way.</h1>
      <p className="text-parchment/70 mb-10">
        A confirmation has been sent to your email. Your order is now with our
        printing partners for production.
      </p>
      <Link
        href="/shop"
        className="inline-block border border-gold text-gold px-8 py-3 uppercase tracking-[0.25em] text-sm hover:bg-gold hover:text-ink transition-colors"
      >
        Continue Browsing
      </Link>
    </div>
  );
}

"use client";

import { useState } from "react";
import Image from "next/image";
import { useCart } from "@/lib/cart-store";

export default function CartDrawer() {
  const { isOpen, close, lines, remove, setQuantity, total } = useCart();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function checkout() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lines }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Checkout failed");
      window.location.href = data.url;
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
      setLoading(false);
    }
  }

  return (
    <>
      <div
        className={`fixed inset-0 bg-ink/70 z-40 transition-opacity ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={close}
        aria-hidden="true"
      />
      <aside
        className={`fixed top-0 right-0 h-full w-full sm:w-96 bg-ink2 border-l hairline z-50 flex flex-col transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        aria-label="Shopping cart"
      >
        <div className="flex items-center justify-between px-6 h-20 border-b hairline">
          <h2 className="font-display text-2xl">Your Cart</h2>
          <button onClick={close} aria-label="Close cart" className="text-parchment/60 hover:text-gold">
            ✕
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-5">
          {lines.length === 0 && (
            <p className="text-parchment/50 text-sm mt-8">
              Nothing here yet. The collection awaits.
            </p>
          )}
          {lines.map((line) => (
            <div key={line.variantId} className="flex gap-4">
              <div className="w-16 h-20 bg-ink relative flex-shrink-0">
                {line.image && (
                  <Image src={line.image} alt={line.name} fill sizes="64px" className="object-cover" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-display text-base leading-tight truncate">{line.name}</div>
                <div className="text-xs text-parchment/50">{line.variantName}</div>
                <div className="flex items-center gap-2 mt-2">
                  <input
                    type="number"
                    min={1}
                    value={line.quantity}
                    onChange={(e) => setQuantity(line.variantId, Number(e.target.value))}
                    className="w-14 bg-ink border hairline text-center text-sm py-1"
                    aria-label={`Quantity for ${line.name}`}
                  />
                  <button
                    onClick={() => remove(line.variantId)}
                    className="text-xs text-parchment/50 hover:text-crimson"
                  >
                    Remove
                  </button>
                </div>
              </div>
              <div className="text-sm text-parchment/80">£{(line.price * line.quantity).toFixed(2)}</div>
            </div>
          ))}
        </div>

        {lines.length > 0 && (
          <div className="px-6 py-6 border-t hairline space-y-4">
            <div className="flex justify-between font-display text-xl">
              <span>Total</span>
              <span>£{total().toFixed(2)}</span>
            </div>
            {error && <p className="text-crimson text-sm">{error}</p>}
            <button
              onClick={checkout}
              disabled={loading}
              className="w-full bg-gold text-ink font-body uppercase tracking-[0.2em] text-sm py-3 hover:bg-parchment transition-colors disabled:opacity-60"
            >
              {loading ? "Redirecting…" : "Checkout"}
            </button>
          </div>
        )}
      </aside>
    </>
  );
}

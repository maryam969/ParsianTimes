"use client";

import { useState } from "react";
import { Product } from "@/lib/types";
import { useCart } from "@/lib/cart-store";

export default function AddToCart({ product }: { product: Product }) {
  const [variantId, setVariantId] = useState(product.variants[0]?.id);
  const add = useCart((s) => s.add);
  const variant = product.variants.find((v) => v.id === variantId);

  return (
    <div className="space-y-6">
      {product.variants.length > 1 && (
        <div>
          <label className="text-xs uppercase tracking-[0.2em] text-goldDim block mb-2">
            Option
          </label>
          <select
            value={variantId}
            onChange={(e) => setVariantId(e.target.value)}
            className="w-full bg-ink2 border hairline px-4 py-3 text-parchment font-body"
          >
            {product.variants.map((v) => (
              <option key={v.id} value={v.id} disabled={!v.inStock}>
                {v.name} {v.inStock ? "" : "— out of stock"}
              </option>
            ))}
          </select>
        </div>
      )}

      <div className="font-display text-3xl text-gold">
        {variant ? `£${variant.price.toFixed(2)}` : "—"}
      </div>

      <button
        disabled={!variant?.inStock}
        onClick={() => {
          if (!variant) return;
          add({
            productId: product.id,
            provider: product.provider,
            providerProductId: product.providerProductId,
            variantId: variant.id,
            name: product.name,
            variantName: variant.name,
            price: variant.price,
            image: product.image,
            quantity: 1,
          });
        }}
        className="w-full bg-gold text-ink font-body uppercase tracking-[0.2em] text-sm py-4 hover:bg-parchment transition-colors disabled:opacity-50"
      >
        {variant?.inStock ? "Add to Cart" : "Out of Stock"}
      </button>
    </div>
  );
}

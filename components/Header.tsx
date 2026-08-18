"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart-store";
import { useEffect, useState } from "react";

export default function Header() {
  const open = useCart((s) => s.open);
  const count = useCart((s) => s.count());
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <header className="border-b hairline sticky top-0 z-30 bg-ink/90 backdrop-blur">
      <div className="max-w-6xl mx-auto px-5 md:px-8 h-20 flex items-center justify-between">
        <Link href="/" className="font-display text-2xl md:text-3xl tracking-wide text-parchment">
          Parsian <span className="text-gold italic">Times</span>
        </Link>
        <nav className="hidden md:flex items-center gap-8 font-body text-sm uppercase tracking-[0.2em] text-parchment/80">
          <Link href="/shop" className="hover:text-gold transition-colors">
            Collection
          </Link>
          <Link href="/#story" className="hover:text-gold transition-colors">
            Our Story
          </Link>
        </nav>
        <button
          onClick={open}
          className="relative font-body text-sm uppercase tracking-[0.2em] border hairline px-4 py-2 hover:border-gold hover:text-gold transition-colors"
          aria-label="Open cart"
        >
          Cart
          {mounted && count > 0 && (
            <span className="ml-2 inline-flex items-center justify-center w-5 h-5 rounded-full bg-gold text-ink text-xs font-semibold">
              {count}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}

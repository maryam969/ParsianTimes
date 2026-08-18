import Link from "next/link";
import { getAllProducts } from "@/lib/products";
import ProductCard from "@/components/ProductCard";

export default async function Home() {
  let featured: Awaited<ReturnType<typeof getAllProducts>> = [];
  try {
    featured = (await getAllProducts()).slice(0, 4);
  } catch {
    featured = [];
  }

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b hairline">
        <div className="absolute inset-0 bg-tile-repeat bg-repeat opacity-[0.15]" aria-hidden="true" />
        <div className="relative max-w-4xl mx-auto px-6 py-28 md:py-40 text-center">
          <div className="text-goldDim uppercase tracking-[0.35em] text-xs mb-6">
            A Collection of Persian History
          </div>
          <h1 className="font-display text-5xl md:text-7xl leading-[1.05] text-parchment">
            Wear the empire.
            <br />
            <span className="text-gold italic">Carry the story.</span>
          </h1>
          <p className="mt-8 text-parchment/70 max-w-xl mx-auto font-body">
            Apparel and objects drawn from the dynasties, poets, and monuments of
            ancient Persia — printed to order, one piece at a time.
          </p>
          <Link
            href="/shop"
            className="inline-block mt-10 border border-gold text-gold px-8 py-3 uppercase tracking-[0.25em] text-sm hover:bg-gold hover:text-ink transition-colors"
          >
            Enter the Collection
          </Link>
        </div>
      </section>

      {/* Featured */}
      {featured.length > 0 && (
        <section className="max-w-6xl mx-auto px-5 md:px-8 py-20">
          <div className="flex items-baseline justify-between mb-10">
            <h2 className="font-display text-3xl">Recently Catalogued</h2>
            <Link href="/shop" className="text-sm text-goldDim hover:text-gold uppercase tracking-[0.2em]">
              View all
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      {/* Story */}
      <section id="story" className="border-t hairline">
        <div className="max-w-3xl mx-auto px-6 py-20 text-center">
          <h2 className="font-display text-3xl mb-4">Our Story</h2>
          <p className="text-parchment/70 font-body leading-relaxed">
            Parsian Times began as a page dedicated to the dynasties, art, and
            language of ancient Persia. This collection extends that same
            research into objects — each design an artifact from a much
            longer story.
          </p>
        </div>
      </section>
    </div>
  );
}

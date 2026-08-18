import { getAllProducts } from "@/lib/products";
import ProductCard from "@/components/ProductCard";

export const revalidate = 300;

export default async function ShopPage() {
  let products: Awaited<ReturnType<typeof getAllProducts>> = [];
  let loadError = false;
  try {
    products = await getAllProducts();
  } catch {
    loadError = true;
  }

  return (
    <div className="max-w-6xl mx-auto px-5 md:px-8 py-16">
      <div className="mb-12 text-center">
        <div className="text-goldDim uppercase tracking-[0.35em] text-xs mb-3">
          The Full Collection
        </div>
        <h1 className="font-display text-4xl md:text-5xl">Catalog</h1>
      </div>

      {loadError && (
        <p className="text-center text-crimson">
          The catalog couldn&apos;t be loaded right now. Please check back shortly.
        </p>
      )}

      {!loadError && products.length === 0 && (
        <p className="text-center text-parchment/50">
          No pieces are published yet — connect your Printful or Printify store to
          bring the collection online.
        </p>
      )}

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}

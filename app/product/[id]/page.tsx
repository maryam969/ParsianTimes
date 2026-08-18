import Image from "next/image";
import { notFound } from "next/navigation";
import { getProductById } from "@/lib/products";
import CornerFrame from "@/components/CornerFrame";
import AddToCart from "@/components/AddToCart";

export default async function ProductPage({
  params,
}: {
  params: { id: string };
}) {
  const product = await getProductById(decodeURIComponent(params.id));
  if (!product) return notFound();

  return (
    <div className="max-w-6xl mx-auto px-5 md:px-8 py-16 grid md:grid-cols-2 gap-12">
      <CornerFrame>
        <div className="aspect-[4/5] bg-ink2 relative overflow-hidden">
          {product.image ? (
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
              priority
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-goldDim text-sm">
              Image pending
            </div>
          )}
        </div>
      </CornerFrame>

      <div>
        <div className="catalog-number text-xs text-goldDim font-body tracking-wider mb-3">
          {product.catalogNumber}
        </div>
        <h1 className="font-display text-4xl md:text-5xl leading-tight mb-6">{product.name}</h1>
        {product.description && (
          <p className="text-parchment/70 font-body leading-relaxed mb-8">{product.description}</p>
        )}
        <AddToCart product={product} />
      </div>
    </div>
  );
}

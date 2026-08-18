import Link from "next/link";
import Image from "next/image";
import { Product } from "@/lib/types";
import CornerFrame from "./CornerFrame";

export default function ProductCard({ product }: { product: Product }) {
  const price = product.variants[0]?.price;
  return (
    <Link href={`/product/${product.id}`} className="group block">
      <CornerFrame>
        <div className="aspect-[4/5] bg-ink2 relative overflow-hidden">
          {product.image ? (
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(max-width: 768px) 50vw, 25vw"
              className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-goldDim text-sm">
              Image pending
            </div>
          )}
        </div>
      </CornerFrame>
      <div className="px-3 pb-2">
        <div className="catalog-number text-xs text-goldDim font-body tracking-wider">
          {product.catalogNumber}
        </div>
        <h3 className="font-display text-lg text-parchment mt-1 group-hover:text-gold transition-colors">
          {product.name}
        </h3>
        {price !== undefined && (
          <div className="text-sm text-parchment/70 mt-1">£{price.toFixed(2)}</div>
        )}
      </div>
    </Link>
  );
}

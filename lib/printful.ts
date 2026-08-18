import { Product, Variant } from "./types";

const BASE = "https://api.printful.com";

function authHeaders() {
  const token = process.env.PRINTFUL_API_KEY;
  if (!token) throw new Error("PRINTFUL_API_KEY is not set");
  const headers: Record<string, string> = {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  };
  // Only needed if your Printful token has access to more than one store.
  if (process.env.PRINTFUL_STORE_ID) {
    headers["X-PF-Store-Id"] = process.env.PRINTFUL_STORE_ID;
  }
  return headers;
}

interface PrintfulListItem {
  id: number;
  name: string;
  thumbnail_url: string;
}

interface PrintfulSyncVariant {
  id: number;
  name: string;
  retail_price: string;
  files: { type: string; preview_url: string }[];
  in_stock?: boolean;
}

interface PrintfulProductDetail {
  sync_product: { id: number; name: string; thumbnail_url: string };
  sync_variants: PrintfulSyncVariant[];
}

export async function listPrintfulProducts(): Promise<Product[]> {
  const res = await fetch(`${BASE}/store/products`, {
    headers: authHeaders(),
    next: { revalidate: 300 },
  });
  if (!res.ok) {
    console.error("Printful list error", await res.text());
    return [];
  }
  const json = await res.json();
  const items: PrintfulListItem[] = json.result ?? [];

  const detailed = await Promise.all(
    items.map((item) => getPrintfulProduct(String(item.id)))
  );
  return detailed.filter((p): p is Product => p !== null);
}

export async function getPrintfulProduct(id: string): Promise<Product | null> {
  const res = await fetch(`${BASE}/store/products/${id}`, {
    headers: authHeaders(),
    next: { revalidate: 300 },
  });
  if (!res.ok) {
    console.error("Printful detail error", await res.text());
    return null;
  }
  const json = await res.json();
  const detail: PrintfulProductDetail = json.result;

  const variants: Variant[] = detail.sync_variants.map((v) => ({
    id: String(v.id),
    name: v.name,
    price: parseFloat(v.retail_price),
    inStock: v.in_stock ?? true,
  }));

  const previewImages = Array.from(
    new Set(
      detail.sync_variants
        .flatMap((v) => v.files.filter((f) => f.type === "preview").map((f) => f.preview_url))
        .filter(Boolean)
    )
  );

  return {
    id: `printful:${detail.sync_product.id}`,
    provider: "printful",
    providerProductId: String(detail.sync_product.id),
    catalogNumber: String(detail.sync_product.id).padStart(3, "0"),
    name: detail.sync_product.name,
    description: "",
    image: detail.sync_product.thumbnail_url || previewImages[0] || "",
    images: previewImages.length ? previewImages : [detail.sync_product.thumbnail_url],
    variants,
  };
}

// Creates a fulfillment order once a Stripe payment has succeeded.
export async function createPrintfulOrder(params: {
  variantId: string;
  quantity: number;
  recipient: {
    name: string;
    address1: string;
    city: string;
    country_code: string;
    zip: string;
    state_code?: string;
    email?: string;
  };
}) {
  const res = await fetch(`${BASE}/orders`, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify({
      recipient: params.recipient,
      items: [{ sync_variant_id: Number(params.variantId), quantity: params.quantity }],
    }),
  });
  if (!res.ok) {
    throw new Error(`Printful order creation failed: ${await res.text()}`);
  }
  return res.json();
}

import { Product, Variant } from "./types";

const BASE = "https://api.printify.com/v1";

function authHeaders() {
  const token = process.env.PRINTIFY_API_KEY;
  if (!token) throw new Error("PRINTIFY_API_KEY is not set");
  return {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  };
}

function shopId() {
  const id = process.env.PRINTIFY_SHOP_ID;
  if (!id) throw new Error("PRINTIFY_SHOP_ID is not set");
  return id;
}

interface PrintifyVariant {
  id: number;
  title: string;
  price: number; // cents
  is_enabled: boolean;
  is_available: boolean;
}

interface PrintifyImage {
  src: string;
  is_default: boolean;
}

interface PrintifyProduct {
  id: string;
  title: string;
  description: string;
  images: PrintifyImage[];
  variants: PrintifyVariant[];
  visible: boolean;
}

export async function listPrintifyProducts(): Promise<Product[]> {
  const res = await fetch(`${BASE}/shops/${shopId()}/products.json?limit=50`, {
    headers: authHeaders(),
    next: { revalidate: 300 },
  });
  if (!res.ok) {
    console.error("Printify list error", await res.text());
    return [];
  }
  const json = await res.json();
  const items: PrintifyProduct[] = json.data ?? [];

  return items
    .filter((p) => p.visible)
    .map((p) => normalize(p));
}

export async function getPrintifyProduct(id: string): Promise<Product | null> {
  const res = await fetch(`${BASE}/shops/${shopId()}/products/${id}.json`, {
    headers: authHeaders(),
    next: { revalidate: 300 },
  });
  if (!res.ok) {
    console.error("Printify detail error", await res.text());
    return null;
  }
  const p: PrintifyProduct = await res.json();
  return normalize(p);
}

function normalize(p: PrintifyProduct): Product {
  const variants: Variant[] = p.variants
    .filter((v) => v.is_enabled)
    .map((v) => ({
      id: String(v.id),
      name: v.title,
      price: v.price / 100,
      inStock: v.is_available,
    }));

  const images = p.images.map((i) => i.src);
  const cover = p.images.find((i) => i.is_default)?.src ?? images[0] ?? "";

  return {
    id: `printify:${p.id}`,
    provider: "printify",
    providerProductId: p.id,
    catalogNumber: p.id.slice(-3).padStart(3, "0"),
    name: p.title,
    description: p.description?.replace(/<[^>]+>/g, "") ?? "",
    image: cover,
    images: images.length ? images : [cover],
    variants,
  };
}

// Creates a fulfillment order once a Stripe payment has succeeded.
export async function createPrintifyOrder(params: {
  productId: string;
  variantId: string;
  quantity: number;
  recipient: {
    first_name: string;
    last_name: string;
    email: string;
    address1: string;
    city: string;
    country: string;
    zip: string;
    region?: string;
  };
}) {
  const res = await fetch(`${BASE}/shops/${shopId()}/orders.json`, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify({
      external_id: `order-${Date.now()}`,
      line_items: [
        {
          product_id: params.productId,
          variant_id: Number(params.variantId),
          quantity: params.quantity,
        },
      ],
      shipping_method: 1,
      send_shipping_notification: true,
      address_to: params.recipient,
    }),
  });
  if (!res.ok) {
    throw new Error(`Printify order creation failed: ${await res.text()}`);
  }
  return res.json();
}

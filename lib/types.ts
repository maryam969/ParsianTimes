export type Provider = "printful" | "printify";

export interface Variant {
  id: string;            // provider-native variant id, as a string
  name: string;           // e.g. "Black / M"
  price: number;          // in major currency units, e.g. 32.00
  inStock: boolean;
}

export interface Product {
  id: string;              // "printful:123" or "printify:456"
  provider: Provider;
  providerProductId: string;
  catalogNumber: string;   // display code, e.g. "014"
  name: string;
  description: string;
  image: string;
  images: string[];
  variants: Variant[];
}

export interface CartLine {
  productId: string;
  provider: Provider;
  providerProductId: string;
  variantId: string;
  name: string;
  variantName: string;
  price: number;
  image: string;
  quantity: number;
}

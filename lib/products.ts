import { Product } from "./types";
import { listPrintfulProducts, getPrintfulProduct } from "./printful";
import { listPrintifyProducts, getPrintifyProduct } from "./printify";

export async function getAllProducts(): Promise<Product[]> {
  const [printful, printify] = await Promise.allSettled([
    process.env.PRINTFUL_API_KEY ? listPrintfulProducts() : Promise.resolve([]),
    process.env.PRINTIFY_API_KEY ? listPrintifyProducts() : Promise.resolve([]),
  ]);

  const results: Product[] = [];
  if (printful.status === "fulfilled") results.push(...printful.value);
  else console.error("Printful fetch failed:", printful.reason);

  if (printify.status === "fulfilled") results.push(...printify.value);
  else console.error("Printify fetch failed:", printify.reason);

  return results;
}

export async function getProductById(id: string): Promise<Product | null> {
  const [provider, providerProductId] = id.split(":");
  if (provider === "printful") return getPrintfulProduct(providerProductId);
  if (provider === "printify") return getPrintifyProduct(providerProductId);
  return null;
}

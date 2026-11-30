import { publicApiClient } from "../http/client.ts";
import type { StoreProduct } from "../../types/store.ts";

export async function getStoreProducts(): Promise<StoreProduct[]> {
  const { data } = await publicApiClient.get<StoreProduct[]>("/public/products");
  return Array.isArray(data) ? data : [];
}

export async function getUnavailableIngredients(): Promise<string[]> {
  const { data } = await publicApiClient.get<string[]>("/public/unavailable-ingredients");
  return Array.isArray(data) ? data : [];
}

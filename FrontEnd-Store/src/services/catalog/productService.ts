import { publicApiClient } from "../http/client.ts";
import { cachedPublicGet } from "../http/requestCache.ts";
import type { StoreProduct } from "../../types/store.ts";

export async function getStoreProducts(): Promise<StoreProduct[]> {
  const { data } = await cachedPublicGet<StoreProduct[]>(publicApiClient, "/public/products");
  return Array.isArray(data) ? data : [];
}

export async function getUnavailableIngredients(): Promise<string[]> {
  const { data } = await cachedPublicGet<string[]>(publicApiClient, "/public/unavailable-ingredients");
  return Array.isArray(data) ? data : [];
}

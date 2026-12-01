import { publicApiClient } from "../http/client.ts";
import { cachedPublicGet } from "../http/requestCache.ts";
import type { StorePromotion } from "../../types/store.ts";

export async function getStorePromotions(): Promise<StorePromotion[]> {
  const { data } = await cachedPublicGet<StorePromotion[]>(publicApiClient, "/public/promotions");
  return Array.isArray(data) ? data : [];
}

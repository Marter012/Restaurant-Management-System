import { publicApiClient } from "../http/client.ts";
import type { StorePromotion } from "../../types/store.ts";

export async function getStorePromotions(): Promise<StorePromotion[]> {
  const { data } = await publicApiClient.get<StorePromotion[]>("/public/promotions");
  return Array.isArray(data) ? data : [];
}

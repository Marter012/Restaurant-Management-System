import { publicApiClient } from "../http/client.ts";
import { cachedPublicGet } from "../http/requestCache.ts";
import type { StoreInfo } from "../../types/store.ts";

export async function getStoreInfo(): Promise<StoreInfo> {
  const { data } = await cachedPublicGet<StoreInfo>(publicApiClient, "/public/store");
  return data;
}

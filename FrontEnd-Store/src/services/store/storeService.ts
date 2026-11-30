import { publicApiClient } from "../http/client.ts";
import type { StoreInfo } from "../../types/store.ts";

export async function getStoreInfo(): Promise<StoreInfo> {
  const { data } = await publicApiClient.get<StoreInfo>("/public/store");
  return data;
}

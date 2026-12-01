import { api } from "./api.ts";
import { cachedGet } from "./requestCache.ts";

export type StoreSettingsResponse = Record<string, unknown>;

export const getStoreSettingsAPI = async (): Promise<StoreSettingsResponse> => {
  const { data } = await cachedGet<StoreSettingsResponse>(api, "/settings/store");
  return data;
};

export const updateStoreSettingsAPI = async (
  payload: Record<string, unknown>,
): Promise<StoreSettingsResponse> => {
  const { data } = await api.put<StoreSettingsResponse>("/settings/store", payload);
  return data;
};

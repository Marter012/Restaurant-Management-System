import { api } from "./api.ts";
import { cachedGet } from "./requestCache.ts";

export const getOnlineOrdersAPI = async <T>() => {
  const { data } = await cachedGet<T>(api, "/online-orders");
  return data;
};
export const refundOnlineOrderAPI = async <T>(id: string) =>
  (await api.post<T>(`/online-orders/${id}/refund`)).data;
export const retryOnlineOrderConversionAPI = async <T>(id: string) =>
  (await api.post<T>(`/online-orders/${id}/retry-conversion`)).data;
export const updateOnlineOrderAPI = async <T>(id: string, status: string) =>
  (await api.patch<T>(`/online-orders/${id}`, { status })).data;

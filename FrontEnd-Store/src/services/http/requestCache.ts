import type { AxiosInstance, AxiosRequestConfig, AxiosResponse } from "axios";

type Entry = { expiresAt: number; promise: Promise<AxiosResponse<unknown>> };
const cache = new Map<string, Entry>();

export const cachedPublicGet = async <T>(client: AxiosInstance, url: string, config?: AxiosRequestConfig, ttlMs = 30_000): Promise<AxiosResponse<T>> => {
  const authorization = String((config?.headers as Record<string, unknown> | undefined)?.Authorization ?? "");
  const params = config?.params ? JSON.stringify(config.params) : "";
  const key = `${client.defaults.baseURL ?? ""}|${url}|${params}|${authorization}`;
  const existing = cache.get(key);
  if (existing && existing.expiresAt > Date.now()) return existing.promise as Promise<AxiosResponse<T>>;
  if (existing) cache.delete(key);
  const promise = client.get<T>(url, config).catch((error) => { cache.delete(key); throw error; });
  cache.set(key, { expiresAt: Date.now() + ttlMs, promise: promise as Promise<AxiosResponse<unknown>> });
  return promise;
};

export const invalidatePublicRequestCache = () => cache.clear();

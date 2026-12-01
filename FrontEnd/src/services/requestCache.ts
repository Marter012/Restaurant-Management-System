import type { AxiosInstance, AxiosRequestConfig, AxiosResponse } from "axios";
import { getAccessToken } from "./authStorage.ts";

type CacheEntry = { expiresAt: number; promise: Promise<AxiosResponse<unknown>> };
const cache = new Map<string, CacheEntry>();
const DEFAULT_TTL_MS = 30_000;

const makeKey = (client: AxiosInstance, url: string, config?: AxiosRequestConfig) => {
  const token = String((config?.headers as Record<string, unknown> | undefined)?.Authorization ?? (config?.headers as Record<string, unknown> | undefined)?.authorization ?? getAccessToken() ?? "");
  const params = config?.params ? JSON.stringify(config.params) : "";
  return `${client.defaults.baseURL ?? ""}|${url}|${params}|${token}`;
};

/** GET deduplicado y cacheado en memoria. Las escrituras y eventos WebSocket invalidan la caché. */
export const cachedGet = async <T>(
  client: AxiosInstance,
  url: string,
  config?: AxiosRequestConfig,
  ttlMs = DEFAULT_TTL_MS,
): Promise<AxiosResponse<T>> => {
  const key = makeKey(client, url, config);
  const existing = cache.get(key);
  if (existing && existing.expiresAt > Date.now()) return existing.promise as Promise<AxiosResponse<T>>;
  if (existing) cache.delete(key);

  const promise = client.get<T>(url, config).catch((error) => {
    cache.delete(key);
    throw error;
  });
  cache.set(key, { expiresAt: Date.now() + ttlMs, promise: promise as Promise<AxiosResponse<unknown>> });
  return promise;
};

export const invalidateRequestCache = (_resource?: string) => {
  // Resource changes may affect derived views (e.g. stock affects products and catalog).
  // Clearing the small in-memory GET cache is safer than serving stale related data.
  cache.clear();
};

export const clearRequestCache = () => cache.clear();

import { api } from "./api.ts";
import { cachedGet } from "./requestCache.ts";
import type { Garnish, GarnishPayload } from "../interfaces/Garnish.ts";

export const getGarnishesAPI = async (): Promise<Garnish[]> => {
  const response = await cachedGet<Garnish[]>(api, "/garnish/");
  return response.data ?? [];
};

export const getActiveGarnishesAPI = async (): Promise<Garnish[]> => {
  const response = await api.get<Garnish[]>("/garnish/active");
  return response.data ?? [];
};

export const createGarnishAPI = async (payload: GarnishPayload): Promise<Garnish> => {
  const response = await api.post<Garnish>("/garnish/", payload);
  return response.data;
};

export const updateGarnishAPI = async (id: string, payload: Partial<GarnishPayload>): Promise<Garnish> => {
  const response = await api.put<Garnish>(`/garnish/${id}`, payload);
  return response.data;
};

export const deleteGarnishAPI = async (id: string): Promise<void> => {
  await api.delete(`/garnish/${id}`);
};

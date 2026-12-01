import { api } from "./api.ts";
import { cachedGet } from "./requestCache.ts";

export const getInvoicingStatusAPI = async <T>() => (await cachedGet<T>(api, "/invoicing/status", undefined, 10_000)).data;
export const getInvoicesAPI = async <T>() => (await cachedGet<T>(api, "/invoicing/invoices", undefined, 10_000)).data;
export const updateArcaConfigAPI = async (payload: Record<string, unknown>) => {
  const { data } = await api.put("/invoicing/config", payload);
  return data;
};
export const uploadArcaCredentialsAPI = async (formData: FormData) => {
  const { data } = await api.post("/invoicing/credentials", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return data;
};
export const testArcaConnectionAPI = async <T>() => (await api.post<T>("/invoicing/test-connection")).data;
export const createInvoiceDraftAPI = async <T>(payload: Record<string, unknown>) =>
  (await api.post<T>("/invoicing/drafts", payload)).data;

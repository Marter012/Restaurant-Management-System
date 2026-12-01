import axios from "axios";
import { invalidatePublicRequestCache } from "./requestCache.ts";

const baseURL = import.meta.env.VITE_API_URL?.trim();

export const publicApiClient = axios.create({
  baseURL: baseURL || undefined,
  timeout: 15000,
  headers: { "Content-Type": "application/json" },
});

publicApiClient.interceptors.response.use(
  (response) => {
    if (response.config.method && response.config.method.toLowerCase() !== "get") invalidatePublicRequestCache();
    return response;
  },
  (error: unknown) => {
    if (axios.isAxiosError(error) && (error.code === "ECONNABORTED" || error.code === "ETIMEDOUT")) {
      error.message = "El servidor tardó demasiado en responder. La solicitud se canceló por tiempo de espera.";
    }
    return Promise.reject(error);
  },
);

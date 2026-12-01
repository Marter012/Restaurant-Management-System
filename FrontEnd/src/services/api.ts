import axios, { type InternalAxiosRequestConfig } from "axios";
import { invalidateRequestCache } from "./requestCache.ts";

import {
  clearAuthTokens,
  getAccessToken,
  getRefreshToken,
  saveAuthTokens,
} from "./authStorage.ts";

const CLIENT_ID_STORAGE_KEY = "boutique-sabores-client-id";
const SESSION_EXPIRED_EVENT = "boutique-sabores:session-expired";

interface RefreshResponse {
  access_token: string;
  refresh_token: string;
  expires_in: number;
  token_type?: string;
}

type RetriableRequestConfig = InternalAxiosRequestConfig & {
  _authRetry?: boolean;
};

type AuthRefreshError = Error & { authRefreshTransient?: boolean };

let refreshRequest: Promise<string | null> | null = null;

export const getClientId = (): string => {
  const storedClientId = localStorage.getItem(CLIENT_ID_STORAGE_KEY);

  if (storedClientId) {
    return storedClientId;
  }

  const clientId =
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(16).slice(2)}`;

  localStorage.setItem(CLIENT_ID_STORAGE_KEY, clientId);
  return clientId;
};

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  config.headers.set("X-Client-ID", getClientId());

  const accessToken = getAccessToken();
  if (accessToken) {
    config.headers.set("Authorization", `Bearer ${accessToken}`);
  }

  return config;
});

let refreshWasTransient = false;

const refreshSession = async (): Promise<string | null> => {
  const refreshToken = getRefreshToken();
  if (!refreshToken) return null;

  if (!refreshRequest) {
    refreshWasTransient = false;
    refreshRequest = axios
      .post<RefreshResponse>(
        `${api.defaults.baseURL}/auth/refresh`,
        { refresh_token: refreshToken },
        { timeout: 15000, headers: { "Content-Type": "application/json" } },
      )
      .then(({ data }) => {
        if (!data.access_token || !data.refresh_token || !data.expires_in) {
          throw new Error("La respuesta de renovación no contiene tokens válidos.");
        }

        saveAuthTokens(data.access_token, data.refresh_token, data.expires_in);
        return data.access_token;
      })
      .catch((error) => {
        const status = error?.response?.status;

                                                                            
                                                                       
        if (status === 401 || status === 403) {
          clearAuthTokens();
          window.dispatchEvent(new CustomEvent(SESSION_EXPIRED_EVENT));
        } else {
          refreshWasTransient = true;
        }

        return null;
      })
      .finally(() => {
        refreshRequest = null;
      });
  }

  return refreshRequest;
};

api.interceptors.response.use(
  (response) => {
    if (response.config.method && response.config.method.toLowerCase() !== "get") invalidateRequestCache();
    return response;
  },
  async (error) => {
    const originalRequest = error.config as RetriableRequestConfig | undefined;
    const status = error.response?.status;
    const url = originalRequest?.url ?? "";

    const normalizedUrl = url.split("?")[0];
    const isAuthEndpoint =
      normalizedUrl === "/auth/" ||
      normalizedUrl.endsWith("/auth/") ||
      normalizedUrl.includes("/auth/refresh") ||
      url.includes("forgot-password") ||
      url.includes("reset-password") ||
      url.includes("verify-reset-code");

    if (
      status !== 401 ||
      !originalRequest ||
      originalRequest._authRetry ||
      isAuthEndpoint
    ) {
      return Promise.reject(error);
    }

    originalRequest._authRetry = true;
    const newAccessToken = await refreshSession();

    if (!newAccessToken) {
      if (refreshWasTransient) {
        (error as AuthRefreshError).authRefreshTransient = true;
      }
      return Promise.reject(error);
    }

    originalRequest.headers.set("Authorization", `Bearer ${newAccessToken}`);
    return api(originalRequest);
  },
);

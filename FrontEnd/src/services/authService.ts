import { api } from "./api.ts";
import { clearAuthTokens, getRefreshToken, saveAuthTokens } from "./authStorage.ts";
import { clearRequestCache } from "./requestCache.ts";

export interface LoginResponse {
  access_token: string;
  token_type: string;
  refresh_token: string;
  expires_in: number;
}

export interface User {
  id: string;
  username: string;
  role: string;
  email: string;
  created_at: string;
  status: boolean;
  must_change_credentials?: boolean;
}

let cachedUser: User | null = null;
let getMeRequest: Promise<User> | null = null;

export const clearUserCache = (): void => {
  cachedUser = null;
  getMeRequest = null;
};

export const login = async (username: string, password: string): Promise<LoginResponse> => {
  const response = await api.post<LoginResponse>("/auth/", { username, password });
  const data = response.data;

  if (!data.access_token || !data.refresh_token || !data.expires_in) {
    throw new Error("El servidor no devolvió una sesión válida.");
  }

  saveAuthTokens(data.access_token, data.refresh_token, data.expires_in);
  clearUserCache();
  return data;
};

export const refreshAccessToken = async (refreshToken: string): Promise<LoginResponse> => {
  const response = await api.post<LoginResponse>("/auth/refresh", {
    refresh_token: refreshToken,
  });
  const data = response.data;

  if (!data.access_token || !data.refresh_token || !data.expires_in) {
    throw new Error("El servidor no devolvió tokens renovados válidos.");
  }

  saveAuthTokens(data.access_token, data.refresh_token, data.expires_in);
  return data;
};

                                                                                    
export const getMe = async (forceRefresh = false): Promise<User> => {
  if (!forceRefresh && cachedUser) return cachedUser;
  if (!forceRefresh && getMeRequest) return getMeRequest;

  const request = api
    .get<User>("/auth/me")
    .then((response) => {
      cachedUser = response.data;
      return response.data;
    })
    .finally(() => {
      if (getMeRequest === request) getMeRequest = null;
    });

  if (!forceRefresh) getMeRequest = request;
  return request;
};

export const logout = (): void => {
  const refreshToken = getRefreshToken();
  if (refreshToken) void api.post("/auth/logout", { refresh_token: refreshToken }).catch(() => undefined);
  clearAuthTokens();
  clearUserCache();
  clearRequestCache();
};

export const ForgotPassword = async (email: string) => {
  const response = await api.post("/auth/forgot-password", { email });
  return response.data;
};

export const ResetPassword = async (email: string, code: string, newPassword: string) => {
  const response = await api.post("/auth/reset-password", {
    email,
    code,
    new_password: newPassword,
  });
  return response.data;
};

export const VerifyCode = async (email: string, code: string) => {
  const response = await api.post("/auth/verify-reset-code", { email, code });
  return response.data;
};

export type ResetStatus = "none" | "pending" | "verified" | "completed" | "expired";

export const GetResetStatus = async (email: string): Promise<ResetStatus> => {
  const response = await api.post<{ status: ResetStatus }>("/auth/reset-status", { email });
  return response.data.status;
};

import {
  clearAuthTokens,
  getAccessToken,
  getRefreshToken,
  getTokenExpiresAt,
} from "./authStorage.ts";
import { refreshAccessToken } from "./authService.ts";

const REFRESH_BEFORE_EXPIRATION = 10 * 1000;
const RETRY_AFTER_TRANSIENT_ERROR = 15 * 1000;

let refreshTimer: ReturnType<typeof setTimeout> | null = null;
let isRefreshing = false;

const clearRefreshTimer = () => {
  if (refreshTimer !== null) {
    clearTimeout(refreshTimer);
    refreshTimer = null;
  }
};

const scheduleRefresh = (delayOverride?: number) => {
  clearRefreshTimer();

  const expiresAt = getTokenExpiresAt();
  const refreshToken = getRefreshToken();
  if (!expiresAt || !refreshToken) return;

  const delay = delayOverride ?? Math.max(
    expiresAt - Date.now() - REFRESH_BEFORE_EXPIRATION,
    1000,
  );

  refreshTimer = setTimeout(() => {
    void executeRefresh();
  }, delay);
};

const executeRefresh = async (): Promise<boolean> => {
  if (isRefreshing) return false;

  const refreshToken = getRefreshToken();
  if (!refreshToken) {
    clearRefreshTimer();
    return false;
  }

  isRefreshing = true;
  try {
    await refreshAccessToken(refreshToken);
    scheduleRefresh();
    return true;
  } catch (error: any) {
    const status = error?.response?.status;

                                                             
    if (status !== 401 && status !== 403) {
      scheduleRefresh(RETRY_AFTER_TRANSIENT_ERROR);
      return false;
    }

    clearAuthTokens();
    clearRefreshTimer();
    window.dispatchEvent(new CustomEvent("boutique-sabores:session-expired"));
    return false;
  } finally {
    isRefreshing = false;
  }
};

                                                                               
                                                                   
   
export const ensureValidAccessToken = async (): Promise<boolean> => {
  const accessToken = getAccessToken();
  const refreshToken = getRefreshToken();
  const expiresAt = getTokenExpiresAt();

  if (!refreshToken) return false;

  if (!accessToken || !expiresAt || expiresAt - Date.now() <= REFRESH_BEFORE_EXPIRATION) {
    const refreshed = await executeRefresh();
    if (refreshed) return true;

                                                                            
                                                                      
                                                                             
                                                                      
    return Boolean(getRefreshToken());
  }

  return true;
};

export const startTokenRefresh = () => {
  clearRefreshTimer();
  if (!getAccessToken() || !getRefreshToken()) return;
  scheduleRefresh();
};

export const stopTokenRefresh = () => {
  clearRefreshTimer();
  isRefreshing = false;
};

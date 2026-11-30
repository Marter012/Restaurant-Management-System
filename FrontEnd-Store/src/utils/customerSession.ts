import { CUSTOMER_SESSION_KEY } from "../constants/store.ts";
import type { CustomerProfile } from "../services/customer/customerService.ts";

export const CUSTOMER_SESSION_DURATION_SECONDS = 10 * 60;
const CUSTOMER_SESSION_VERSION = 2;

export interface StoredCustomerSession {
  token: string;
  customer: CustomerProfile;
  expiresAt: number;
  version: number;
}

export function readCustomerSession(): StoredCustomerSession | null {
  try {
    const raw = localStorage.getItem(CUSTOMER_SESSION_KEY);
    if (!raw) return null;

    const session = JSON.parse(raw) as Partial<StoredCustomerSession>;
    const valid =
      session.version === CUSTOMER_SESSION_VERSION &&
      typeof session.token === "string" && session.token.trim().length > 0 &&
      Boolean(session.customer) &&
      typeof session.customer?.phone === "string" &&
      Number.isFinite(session.expiresAt) &&
      Number(session.expiresAt) > Date.now();

    if (!valid) {
      localStorage.removeItem(CUSTOMER_SESSION_KEY);
      return null;
    }

    return session as StoredCustomerSession;
  } catch {
    localStorage.removeItem(CUSTOMER_SESSION_KEY);
    return null;
  }
}

export function saveCustomerSession(
  token: string,
  customer: CustomerProfile,
  expiresIn = CUSTOMER_SESSION_DURATION_SECONDS,
): StoredCustomerSession {
  if (!token?.trim()) {
    throw new Error("El servidor no devolvió un token de acceso válido.");
  }

                                                                         
                                                                                
  const requestedDuration = Number.isFinite(expiresIn) && expiresIn > 0
    ? expiresIn
    : CUSTOMER_SESSION_DURATION_SECONDS;
  const duration = Math.min(requestedDuration, CUSTOMER_SESSION_DURATION_SECONDS);

  const session: StoredCustomerSession = {
    token,
    customer,
    expiresAt: Date.now() + duration * 1000,
    version: CUSTOMER_SESSION_VERSION,
  };

  localStorage.setItem(CUSTOMER_SESSION_KEY, JSON.stringify(session));
  return session;
}

export function clearCustomerSession() {
  localStorage.removeItem(CUSTOMER_SESSION_KEY);
}

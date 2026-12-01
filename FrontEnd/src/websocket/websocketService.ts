import type { AppDispatch } from "../store/store.ts";
import { getClientId } from "../services/api.ts";
import { getAccessToken } from "../services/authStorage.ts";

import { getProductsAPI } from "../services/productService.ts";
import { getOrdersAPI } from "../services/orderService.ts";
import { getCashRegistersAPI } from "../services/cashRegisterService.ts";
import { getCashMovementsAPI } from "../services/cashMovementService.ts";
import { getPromotionsAPI } from "../services/promotionService.ts";
import { getUsersAPI } from "../services/userService.ts";
import { getSettingsAPI, getCommercialSettingsAPI, getEstablishmentAPI, getAuditRetentionAPI } from "../services/settingsService.ts";
import { getStoreSettingsAPI } from "../services/storeSettingsService.ts";
import { invalidateRequestCache } from "../services/requestCache.ts";

import { setProducts } from "../store/slices/productSlice.ts";
import { setOrders } from "../store/slices/orderSlice.ts";
import { setCashRegisters } from "../store/slices/cashRegisterSlice.ts";
import { setCashMovements } from "../store/slices/cashMovementSlice.ts";
import { setPromotions } from "../store/slices/promotionSlice.ts";
import { setPrintAgentStatus } from "../store/slices/printAgentSlice.ts";

import { buildOrderTicket } from "../components/Tickets/OrderTicket.ts";
import type { IOrder } from "../interfaces/Order.ts";
import type { PrinterStatus } from "../interfaces/PrintAgent.ts";

interface WebSocketChangeEvent {
  type: "DATA_CHANGED";
  resource: string;
  action: "created" | "updated";
  data: unknown;
  source_client_id: string | null;
  timestamp: string;
}

interface AgentResponseMessage {
  type: "PRINT_AGENT_RESPONSE" | "PRINT_RESULT";
  request_id: string;
  success: boolean;
  response?: unknown;
  error?: string;
}

const PRINT_SERVER_STORAGE_KEY = "boutique-sabores-print-server";
const PRINTED_ORDER_STORAGE_KEY = "boutique-sabores-printed-orders";
const PRINTED_ORDER_TTL_MS = 5 * 60 * 1000;
const DEFAULT_REQUEST_TIMEOUT = 15000;
const SOCKET_AUTH_TIMEOUT = 10000;
const SELECTED_PRINT_AGENT_KEY = "mag-print-agent-device";

let socket: WebSocket | null = null;
let reconnectTimer: number | null = null;
let heartbeatTimer: number | null = null;
let refreshTimer: number | null = null;
let authTimer: number | null = null;
let reconnectDelay = 1000;
let stopped = false;
let authenticated = false;
let hasAuthenticatedConnection = false;
let currentDispatch: AppDispatch | null = null;

type PendingRequest = {
  resolve: (value: unknown) => void;
  reject: (error: Error) => void;
  timeout: number;
};

const pendingRequests = new Map<string, PendingRequest>();

const getWebSocketURL = (): string => {
  const configuredUrl = import.meta.env.VITE_API_WS_URL as string | undefined;
  if (configuredUrl?.trim()) {
    const normalized = configuredUrl.trim();
    const secure = /^wss:\/\//i.test(normalized);
    const localDevelopment =
      import.meta.env.DEV && /^ws:\/\//i.test(normalized);
    if (!secure && !localDevelopment) {
      throw new Error("VITE_API_WS_URL debe utilizar wss:// en producción.");
    }
    return normalized;
  }

  const apiUrl = import.meta.env.VITE_API_URL as string | undefined;
  if (!apiUrl?.trim()) throw new Error("VITE_API_URL no está configurada.");

  const normalizedApiUrl = apiUrl.trim().replace(/\/+$/, "");
  const websocketBaseUrl = normalizedApiUrl
    .replace(/^https:\/\//i, "wss://")
    .replace(/^http:\/\//i, "ws://");

  const secure = /^wss:\/\//i.test(websocketBaseUrl);
  const localDevelopment =
    import.meta.env.DEV && /^ws:\/\//i.test(websocketBaseUrl);
  if (!secure && !localDevelopment) {
    throw new Error(
      "La conexión WebSocket de producción debe utilizar wss://.",
    );
  }

  return `${websocketBaseUrl}/ws`;
};

   
                                                                             
                                                                                 
   
export const isPrintServer = (): boolean => {
  const configured = localStorage.getItem(PRINT_SERVER_STORAGE_KEY);
  if (configured === "true") return true;
  if (configured === "false") return false;

  const isSmallScreen = window.innerWidth <= 700;
  const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
  const isMobileUserAgent = /Android|iPhone|iPod|Mobile/i.test(
    navigator.userAgent,
  );
  return !isSmallScreen && !isCoarsePointer && !isMobileUserAgent;
};

const refreshChangedResource = async (dispatch: AppDispatch, resource: string) => {
  try {
    invalidateRequestCache(resource);
    switch (resource) {
      case "product":
      case "stock_movement": {
        const products = await getProductsAPI();
        dispatch(setProducts(products));
        break;
      }
      case "order": {
        const orders = await getOrdersAPI();
        dispatch(setOrders(orders));
        break;
      }
      case "cash_register":
      case "cash_registers": {
        const cashRegisters = await getCashRegistersAPI();
        dispatch(setCashRegisters(cashRegisters));
        break;
      }
      case "cash_movement":
      case "cash_movements": {
        const movements = await getCashMovementsAPI();
        dispatch(setCashMovements(movements));
        break;
      }
      case "promotion": {
        const promotions = await getPromotionsAPI();
        dispatch(setPromotions(promotions));
        break;
      }
      case "settings": {
        // Los ajustes pueden cambiar precios, disponibilidad y datos de la tienda.
        const [products] = await Promise.all([getProductsAPI(), getSettingsAPI(), getCommercialSettingsAPI(), getEstablishmentAPI(), getStoreSettingsAPI(), getAuditRetentionAPI()]);
        dispatch(setProducts(products));
        break;
      }
      case "user":
      case "users":
        await getUsersAPI();
        break;
      case "online_order":
        window.dispatchEvent(new CustomEvent("online-order-refresh"));
        break;
      default:
        break;
    }
  } catch (error) {
    console.error(`No se pudo sincronizar ${resource} tras un evento WebSocket:`, error);
  }
};

const pendingRefreshResources = new Set<string>();
const scheduleRefresh = (dispatch: AppDispatch, resource: string) => {
  pendingRefreshResources.add(resource);
  if (refreshTimer !== null) window.clearTimeout(refreshTimer);
  refreshTimer = window.setTimeout(() => {
    refreshTimer = null;
    const resources = [...pendingRefreshResources];
    pendingRefreshResources.clear();
    void Promise.all(resources.map((item) => refreshChangedResource(dispatch, item)));
  }, 100);
};

const disconnectedStatus = (): PrinterStatus => ({
  agent_connected: false,
  connected: false,
  online: false,
  status: "DISCONNECTED",
  status_message: "El Print Agent no está conectado al backend.",
  printer: "",
  printer_type: "",
  driver: null,
  server: null,
  queue_count: 0,
  jobs: [],
  agent_queue_count: 0,
});

const rejectPendingRequests = (reason: string) => {
  for (const [requestId, pending] of pendingRequests.entries()) {
    window.clearTimeout(pending.timeout);
    pending.reject(new Error(reason));
    pendingRequests.delete(requestId);
  }
};

const createRequestId = (): string =>
  typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(16).slice(2)}`;

const waitForSocketOpen = async (timeoutMs: number): Promise<WebSocket> => {
  const startedAt = Date.now();

  while (Date.now() - startedAt < timeoutMs) {
    if (socket?.readyState === WebSocket.OPEN && authenticated) return socket;
    if (stopped) throw new Error("La conexión WebSocket está detenida.");
    if (!getAccessToken()) {
      throw new Error(
        "No hay una sesión autenticada para conectar con el backend.",
      );
    }
    await new Promise((resolve) => window.setTimeout(resolve, 100));
  }

  throw new Error(
    "No se pudo autenticar la conexión WebSocket con el backend.",
  );
};

                                                                                
export const requestPrintAgentCommand = async <T = unknown>(
  action: string,
  payload: Record<string, unknown> = {},
  timeoutMs = DEFAULT_REQUEST_TIMEOUT,
): Promise<T> => {
  const activeSocket = await waitForSocketOpen(
    Math.min(timeoutMs, SOCKET_AUTH_TIMEOUT),
  );
  const requestId = createRequestId();

  return new Promise<T>((resolve, reject) => {
    const timeout = window.setTimeout(() => {
      pendingRequests.delete(requestId);
      reject(
        new Error(
          `El Print Agent no respondió a la operación "${action}" a tiempo.`,
        ),
      );
    }, timeoutMs);

    pendingRequests.set(requestId, {
      resolve: (value) => resolve(value as T),
      reject,
      timeout,
    });

    try {
      activeSocket.send(
        JSON.stringify({
          type: "PRINT_AGENT_REQUEST",
          request_id: requestId,
          device_id: localStorage.getItem(SELECTED_PRINT_AGENT_KEY) || undefined,
          action,
          payload,
        }),
      );
    } catch (error) {
      window.clearTimeout(timeout);
      pendingRequests.delete(requestId);
      reject(
        error instanceof Error
          ? error
          : new Error("No se pudo enviar la operación al backend."),
      );
    }
  });
};

export const requestPrintFromPrintServer = async (
  ticket: string,
  timeoutMs = DEFAULT_REQUEST_TIMEOUT,
): Promise<boolean> => {
  try {
    const result = await requestPrintAgentCommand<{ success?: boolean }>(
      "print",
      { ticket },
      timeoutMs,
    );
    return result?.success === true;
  } catch (error) {
    console.error("No se pudo enviar la impresión mediante el backend:", error);
    return false;
  }
};

const hasRecentlyClaimedOrderPrint = (order: IOrder): boolean => {
  const orderId = order.id;
  if (!orderId) return false;

  const now = Date.now();
  let claims: Record<string, number> = {};

  try {
    const stored = localStorage.getItem(PRINTED_ORDER_STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored) as Record<string, number>;
      claims = Object.fromEntries(
        Object.entries(parsed).filter(
          ([, timestamp]) =>
            typeof timestamp === "number" &&
            now - timestamp < PRINTED_ORDER_TTL_MS,
        ),
      );
    }
  } catch (error) {
    console.warn("No se pudo leer el registro de comandas impresas:", error);
  }

  const key = String(orderId);
  if (claims[key]) {
    return true;
  }

                                                                         
                                                                              
  claims[key] = now;
  try {
    localStorage.setItem(PRINTED_ORDER_STORAGE_KEY, JSON.stringify(claims));
  } catch (error) {
    console.warn(
      "No se pudo guardar la marca de impresión de la comanda:",
      error,
    );
  }
  return false;
};

const printRemoteOrder = async (event: WebSocketChangeEvent) => {
  if (event.resource !== "order" || event.action !== "created") return;
  if (event.source_client_id === getClientId()) return;
  if (!isPrintServer()) return;

  const order = event.data as IOrder;
  if (!order || typeof order !== "object") return;
  if (hasRecentlyClaimedOrderPrint(order)) {
    console.info(
      `Se omitió la impresión duplicada de la comanda #${order.order_number}.`,
    );
    return;
  }

  try {
    const ticket = buildOrderTicket(order);
    const success = await requestPrintFromPrintServer(ticket);
    if (!success) {
      console.error(
        `La comanda #${order.order_number} no pudo enviarse al Print Agent.`,
      );
    }
  } catch (error) {
    console.error(
      `No se pudo generar/enviar la comanda #${order.order_number}:`,
      error,
    );
  }
};

const handleAgentResponse = (event: AgentResponseMessage) => {
  if (!event.request_id) return;
  const pending = pendingRequests.get(event.request_id);
  if (!pending) return;

  window.clearTimeout(pending.timeout);
  pendingRequests.delete(event.request_id);

  if (!event.success) {
    pending.reject(
      new Error(event.error || "El Print Agent rechazó la operación."),
    );
    return;
  }

  pending.resolve(event.response);
};

const clearTimers = () => {
  if (reconnectTimer !== null) {
    window.clearTimeout(reconnectTimer);
    reconnectTimer = null;
  }
  if (heartbeatTimer !== null) {
    window.clearInterval(heartbeatTimer);
    heartbeatTimer = null;
  }
  if (refreshTimer !== null) {
    window.clearTimeout(refreshTimer);
    refreshTimer = null;
  }
  if (authTimer !== null) {
    window.clearTimeout(authTimer);
    authTimer = null;
  }
};

const scheduleReconnect = () => {
  if (stopped || reconnectTimer !== null || !getAccessToken()) return;

  reconnectTimer = window.setTimeout(() => {
    reconnectTimer = null;
    connectWebSocket();
  }, reconnectDelay);
  reconnectDelay = Math.min(reconnectDelay * 2, 10000);
};

const connectWebSocket = () => {
  if (stopped || !getAccessToken()) return;
  if (
    socket &&
    (socket.readyState === WebSocket.OPEN ||
      socket.readyState === WebSocket.CONNECTING)
  ) {
    return;
  }

  try {
    const baseUrl = getWebSocketURL();
    const clientId = encodeURIComponent(getClientId());
    const nextSocket = new WebSocket(`${baseUrl}?client_id=${clientId}`);
    socket = nextSocket;
    authenticated = false;

    nextSocket.onopen = () => {
      const accessToken = getAccessToken();
      if (!accessToken) {
        nextSocket.close(1008, "No active session");
        return;
      }

      try {
        nextSocket.send(
          JSON.stringify({ type: "AUTHENTICATE", token: accessToken }),
        );
      } catch (error) {
        console.error("No se pudo autenticar el WebSocket:", error);
        nextSocket.close();
        return;
      }

      if (authTimer !== null) window.clearTimeout(authTimer);
      authTimer = window.setTimeout(() => {
        authTimer = null;
        if (!authenticated && nextSocket.readyState === WebSocket.OPEN) {
          nextSocket.close(1008, "WebSocket authentication timeout");
        }
      }, SOCKET_AUTH_TIMEOUT);
    };

    nextSocket.onmessage = (message) => {
      try {
        const event = JSON.parse(message.data) as Record<string, unknown>;

        if (event.type === "AUTHENTICATED") {
          const isReconnect = hasAuthenticatedConnection;
          authenticated = true;
          hasAuthenticatedConnection = true;
          reconnectDelay = 1000;
          if (isReconnect && currentDispatch) {
            // Durante una desconexión pudieron perderse eventos: reconciliar recursos base.
            invalidateRequestCache();
            ["product", "order", "cash_register", "cash_movement", "promotion", "settings", "user", "online_order"].forEach((resource) => scheduleRefresh(currentDispatch!, resource));
          }
          if (authTimer !== null) {
            window.clearTimeout(authTimer);
            authTimer = null;
          }
          if (heartbeatTimer !== null) window.clearInterval(heartbeatTimer);
          heartbeatTimer = window.setInterval(() => {
            if (
              socket === nextSocket &&
              authenticated &&
              nextSocket.readyState === WebSocket.OPEN
            ) {
              nextSocket.send(JSON.stringify({ type: "ping" }));
            }
          }, 20000);
          return;
        }

        if (event.type === "AUTH_ERROR") {
          authenticated = false;
          console.error("El backend rechazó la autenticación WebSocket.");
          nextSocket.close(1008, "WebSocket authentication failed");
          return;
        }

        if (!authenticated) return;

        if (event.type === "PRINT_STATUS") {
          const selectedDevice = localStorage.getItem(SELECTED_PRINT_AGENT_KEY);
          if (selectedDevice && event.device_id && event.device_id !== selectedDevice) return;
          const status = event.data as PrinterStatus;
          currentDispatch?.(
            setPrintAgentStatus({
              connected: Boolean(status?.agent_connected ?? status?.connected),
              status: status ?? disconnectedStatus(),
              timestamp: String(event.timestamp ?? new Date().toISOString()),
            }),
          );
          return;
        }

        if (
          event.type === "PRINT_AGENT_RESPONSE" ||
          event.type === "PRINT_RESULT"
        ) {
          handleAgentResponse(event as unknown as AgentResponseMessage);
          return;
        }

        if (event.type === "DATA_CHANGED") {
          const resource = typeof event.resource === "string" ? event.resource : "";
          invalidateRequestCache(resource);
          if (currentDispatch) scheduleRefresh(currentDispatch, resource);
          if (event.resource === "online_order") {
            window.dispatchEvent(
              new CustomEvent("online-order-refresh", {
                detail: { action: event.action, data: event.data },
              }),
            );
            if (event.action === "created" || event.action === "refund_requested") {
              window.dispatchEvent(
                new CustomEvent("online-order-notification", {
                  detail: { action: event.action, data: event.data },
                }),
              );
            }
          }
          if (
            event.resource === "order" &&
            event.action === "created" &&
            (event.data as { source?: string } | undefined)?.source === "online"
          ) {
            window.dispatchEvent(
              new CustomEvent("online-comanda-notification", {
                detail: { action: event.action, data: event.data },
              }),
            );
          }
          void printRemoteOrder(event as unknown as WebSocketChangeEvent);
        }
      } catch (error) {
        console.error("Mensaje WebSocket inválido:", error);
      }
    };

    nextSocket.onerror = () => {
      console.error("Error en la conexión WebSocket con el backend.");
    };

    nextSocket.onclose = () => {
      authenticated = false;
      if (heartbeatTimer !== null) {
        window.clearInterval(heartbeatTimer);
        heartbeatTimer = null;
      }
      if (authTimer !== null) {
        window.clearTimeout(authTimer);
        authTimer = null;
      }

      currentDispatch?.(
        setPrintAgentStatus({
          connected: false,
          status: disconnectedStatus(),
          timestamp: new Date().toISOString(),
        }),
      );
      rejectPendingRequests("Se perdió la conexión WebSocket con el backend.");
      if (socket === nextSocket) socket = null;
      scheduleReconnect();
    };
  } catch (error) {
    console.error("No se pudo iniciar WebSocket:", error);
    scheduleReconnect();
  }
};

export const startWebSocket = (dispatch: AppDispatch) => {
  currentDispatch = dispatch;
  stopped = false;
  hasAuthenticatedConnection = false;
  connectWebSocket();
};

export const stopWebSocket = () => {
  stopped = true;
  authenticated = false;
  hasAuthenticatedConnection = false;
  currentDispatch = null;
  clearTimers();
  rejectPendingRequests("La conexión WebSocket fue detenida.");

  if (socket) {
    const current = socket;
    socket = null;
    current.close();
  }
};

export const isWebSocketConnected = (): boolean =>
  authenticated && socket?.readyState === WebSocket.OPEN;

export const refreshLocalPrintAgentStatus = async (): Promise<void> => {
  await requestPrintAgentCommand("printer_status", {}, 20000);
};

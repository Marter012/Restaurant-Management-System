type StoreChangeHandler = (event: { resource: string; action: string; timestamp: string; notification?: { title: string; body: string; url?: string } }) => void;
type StatusHandler = (connected: boolean) => void;

const RECONNECT_BASE_MS = 1000;
const RECONNECT_MAX_MS = 15000;

const resolveWebSocketUrl = (): string => {
  const configured = import.meta.env.VITE_API_WS_URL?.trim();
  if (configured) {
    const secure = /^wss:\/\//i.test(configured);
    const localDevelopment = import.meta.env.DEV && /^ws:\/\//i.test(configured);
    if (!secure && !localDevelopment) {
      throw new Error("VITE_API_WS_URL debe utilizar wss:// en producción.");
    }
    return configured.replace(/\/$/, "");
  }

  const apiUrl = import.meta.env.VITE_API_URL?.trim();
  if (!apiUrl) throw new Error("VITE_API_URL no está configurada.");
  const wsBase = apiUrl.replace(/^https:\/\//i, "wss://").replace(/^http:\/\//i, "ws://").replace(/\/$/, "");
  if (!wsBase.startsWith("wss://") && !(import.meta.env.DEV && wsBase.startsWith("ws://"))) {
    throw new Error("La conexión WebSocket de producción debe utilizar wss://.");
  }
  return `${wsBase}/ws`;
};

/** Read-only, unauthenticated subscription. The backend only sends redacted invalidation events. */
export class StoreWebSocketService {
  private socket: WebSocket | null = null;
  private reconnectTimer: number | null = null;
  private heartbeatTimer: number | null = null;
  private reconnectDelay = RECONNECT_BASE_MS;
  private stopped = true;
  private url = "";
  private onChange: StoreChangeHandler | null = null;
  private onStatus: StatusHandler | null = null;

  connect(onChange: StoreChangeHandler, onStatus?: StatusHandler): void {
    this.onChange = onChange;
    this.onStatus = onStatus ?? null;
    if (!this.stopped && this.socket && (this.socket.readyState === WebSocket.CONNECTING || this.socket.readyState === WebSocket.OPEN)) return;
    this.stopped = false;
    this.url = resolveWebSocketUrl();
    this.open();
  }

  private open(): void {
    if (this.stopped) return;
    try {
      this.socket = new WebSocket(this.url);
    } catch {
      this.scheduleReconnect();
      return;
    }
    const current = this.socket;
    current.onopen = () => {
      if (current !== this.socket) return;
      current.send(JSON.stringify({ type: "SUBSCRIBE_PUBLIC_STORE" }));
      this.reconnectDelay = RECONNECT_BASE_MS;
      this.onStatus?.(true);
      this.heartbeatTimer = window.setInterval(() => {
        if (current.readyState === WebSocket.OPEN) current.send(JSON.stringify({ type: "ping" }));
      }, 25000);
    };
    current.onmessage = (event) => {
      if (current !== this.socket) return;
      try {
        const message = JSON.parse(String(event.data));
        if (message?.type === "STORE_PUSH_NOTIFICATION" && typeof message.title === "string") {
          this.onChange?.({ resource: "notification", action: "push", timestamp: message.timestamp || new Date().toISOString(), notification: { title: message.title, body: message.body || "", url: message.url || "/" } });
          return;
        }
        if (message?.type === "STORE_DATA_CHANGED" && typeof message.resource === "string") {
          this.onChange?.({
            resource: message.resource,
            action: typeof message.action === "string" ? message.action : "updated",
            timestamp: typeof message.timestamp === "string" ? message.timestamp : new Date().toISOString(),
          });
        }
      } catch {
        // Ignore malformed/unrelated messages; the next heartbeat/reconnect remains active.
      }
    };
    current.onclose = () => {
      if (current !== this.socket) return;
      this.clearHeartbeat();
      this.onStatus?.(false);
      this.scheduleReconnect();
    };
    current.onerror = () => current.close();
  }

  private scheduleReconnect(): void {
    if (this.stopped || this.reconnectTimer !== null) return;
    this.reconnectTimer = window.setTimeout(() => {
      this.reconnectTimer = null;
      this.open();
    }, this.reconnectDelay);
    this.reconnectDelay = Math.min(this.reconnectDelay * 2, RECONNECT_MAX_MS);
  }

  private clearHeartbeat(): void {
    if (this.heartbeatTimer !== null) window.clearInterval(this.heartbeatTimer);
    this.heartbeatTimer = null;
  }

  disconnect(): void {
    this.stopped = true;
    if (this.reconnectTimer !== null) window.clearTimeout(this.reconnectTimer);
    this.reconnectTimer = null;
    this.clearHeartbeat();
    const current = this.socket;
    this.socket = null;
    if (current) {
      current.onclose = null;
      current.onerror = null;
      current.onmessage = null;
      current.onopen = null;
      current.close();
    }
    this.onStatus?.(false);
  }
}

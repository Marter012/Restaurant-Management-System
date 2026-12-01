import { useState } from "react";
import { publicApiClient } from "../services/http/client.ts";

function decodeKey(value: string) {
  const padding = "=".repeat((4 - (value.length % 4)) % 4);
  const base64 = (value + padding).replace(/-/g, "+").replace(/_/g, "/");
  const raw = window.atob(base64);
  return Uint8Array.from(raw, (char) => char.charCodeAt(0));
}

export function NotificationsOptIn() {
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const enable = async () => {
    if (!("serviceWorker" in navigator) || !("PushManager" in window)) {
      setStatus("Este navegador no admite notificaciones push."); return;
    }
    setBusy(true);
    try {
      const permission = await Notification.requestPermission();
      if (permission !== "granted") { setStatus("No se otorgó permiso para notificaciones."); return; }
      const { data } = await publicApiClient.get("/notifications/public-key");
      if (!data.public_key) throw new Error("Las notificaciones todavía no están configuradas.");
      const registration = await navigator.serviceWorker.ready;
      let subscription = await registration.pushManager.getSubscription();
      if (!subscription) subscription = await registration.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: decodeKey(data.public_key) });
      await publicApiClient.post("/notifications/subscriptions", subscription.toJSON());
      setStatus("¡Listo! Vas a recibir novedades de la tienda en este dispositivo.");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "No se pudieron activar las notificaciones.");
    } finally { setBusy(false); }
  };
  return <aside style={{ position: "fixed", zIndex: 30, right: 14, bottom: 14, maxWidth: 310, padding: 12, borderRadius: 12, background: "var(--app-surface, #fff)", boxShadow: "0 4px 20px #0002" }}><button type="button" onClick={enable} disabled={busy} style={{ border: 0, borderRadius: 8, padding: "9px 12px", cursor: "pointer" }}>{busy ? "Activando…" : "Activar notificaciones"}</button>{status && <small style={{ display: "block", marginTop: 7 }}>{status}</small>}</aside>;
}

import { useEffect, useState } from "react";
import { publicApiClient } from "../services/http/client.ts";

function decodeKey(value: string) {
  const padding = "=".repeat((4 - (value.length % 4)) % 4);
  const base64 = (value + padding).replace(/-/g, "+").replace(/_/g, "/");
  const raw = window.atob(base64);
  return Uint8Array.from(raw, (char) => char.charCodeAt(0));
}

function phoneDevice() {
  return /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) || (/Macintosh/i.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
}

export function NotificationsOptIn() {
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const [available, setAvailable] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const installed = window.matchMedia("(display-mode: standalone)").matches || Boolean((navigator as Navigator & { standalone?: boolean }).standalone);
    if (phoneDevice() && !installed) {
      setStatus("En celulares, instalá primero el Store como aplicación; después activá las notificaciones desde la PWA.");
      return;
    }
    if (!window.isSecureContext) { setStatus("Las notificaciones requieren abrir la tienda por HTTPS."); return; }
    if (!("serviceWorker" in navigator) || !("PushManager" in window) || !("Notification" in window)) {
      setStatus("Este navegador no ofrece notificaciones push. Probá con Chrome o Edge actualizado.");
      return;
    }
    if (Notification.permission === "denied") { setStatus("El permiso está bloqueado en el navegador. Habilitalo en los permisos del sitio y recargá."); return; }
    setAvailable(true);
    void navigator.serviceWorker.ready.then(async (registration) => {
      const subscription = await registration.pushManager.getSubscription();
      setEnabled(Boolean(subscription));
      if (subscription) setStatus("Este dispositivo ya está suscripto a las novedades de la tienda.");
    }).catch(() => setStatus("No se pudo preparar el servicio de notificaciones. Recargá e intentá de nuevo."));
  }, []);

  const enable = async () => {
    if (!available || busy) return;
    setBusy(true);
    try {
      const permission = await Notification.requestPermission();
      if (permission !== "granted") { setStatus(permission === "denied" ? "El navegador bloqueó el permiso. Habilitalo desde los permisos del sitio." : "No se otorgó el permiso para notificaciones."); return; }
      const { data } = await publicApiClient.get("/notifications/public-key");
      if (!data.public_key) throw new Error("Las notificaciones todavía no están configuradas en el Backend.");
      const registration = await navigator.serviceWorker.ready;
      let subscription = await registration.pushManager.getSubscription();
      if (!subscription) subscription = await registration.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: decodeKey(data.public_key) });
      await publicApiClient.post("/notifications/subscriptions", subscription.toJSON());
      setEnabled(true);
      setStatus("¡Listo! Vas a recibir novedades de la tienda en este dispositivo.");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "No se pudieron activar las notificaciones.");
    } finally { setBusy(false); }
  };
  return <aside style={{ position: "fixed", zIndex: 30, right: 14, bottom: 14, maxWidth: 310, padding: 12, borderRadius: 12, background: "var(--app-surface, #fff)", boxShadow: "0 4px 20px #0002" }}>
    {available && <button type="button" onClick={enable} disabled={busy || enabled} style={{ border: 0, borderRadius: 8, padding: "9px 12px", cursor: "pointer" }}>{busy ? "Activando…" : enabled ? "Notificaciones activas" : "Activar notificaciones"}</button>}
    {status && <small role="status" style={{ display: "block", marginTop: 7 }}>{status}</small>}
  </aside>;
}

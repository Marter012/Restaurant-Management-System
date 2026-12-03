import { useEffect, useState } from "react";
import { BellRingingIcon } from "@phosphor-icons/react";
import { api } from "../../services/api.ts";

function decodeVapidKey(value: string): Uint8Array {
  const base64 = (value + "=".repeat((4 - value.length % 4) % 4)).replace(/-/g, "+").replace(/_/g, "/");
  const raw = window.atob(base64);
  return Uint8Array.from(raw, (character) => character.charCodeAt(0));
}

function isMobileDevice(): boolean {
  const userAgent = navigator.userAgent || "";
  return /Android|iPhone|iPad|iPod|Mobile/i.test(userAgent) || (/Macintosh/i.test(userAgent) && navigator.maxTouchPoints > 1);
}

function isInstalledPwa(): boolean {
  return window.matchMedia("(display-mode: standalone)").matches || Boolean((navigator as Navigator & { standalone?: boolean }).standalone);
}

export default function ManagementPushSetup({ configured }: { configured: boolean }) {
  const [state, setState] = useState("Comprobando este dispositivo…");
  const [supported, setSupported] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let active = true;
    const check = async () => {
      const mobile = isMobileDevice();
      if (mobile && !isInstalledPwa()) {
        if (active) setState("En el celular, instalá primero Gestión como aplicación y después activá los avisos desde la PWA.");
        return;
      }
      if (!window.isSecureContext) {
        if (active) setState("Las notificaciones requieren abrir Gestión por HTTPS.");
        return;
      }
      const capable = "Notification" in window && "serviceWorker" in navigator && "PushManager" in window;
      if (!capable) {
        if (active) setState("Este navegador no ofrece notificaciones push. Probá con Chrome o Edge actualizado.");
        return;
      }
      if (Notification.permission === "denied") {
        if (active) setState("El permiso está bloqueado en el navegador. Habilitalo en los permisos del sitio y recargá.");
        return;
      }
      if (!configured) {
        if (active) setState("El Backend todavía no tiene configuradas las claves VAPID para enviar notificaciones.");
        return;
      }
      try {
        const registration = await navigator.serviceWorker.ready;
        const current = await registration.pushManager.getSubscription();
        if (active) {
          setSupported(true);
          setSubscribed(Boolean(current));
          setState(current ? "Este dispositivo recibirá avisos de nuevas comandas." : "Activá los avisos para recibir nuevas comandas aunque Gestión esté cerrada.");
        }
      } catch {
        if (active) setState("No se pudo preparar el servicio de notificaciones. Recargá Gestión e intentá de nuevo.");
      }
    };
    void check();
    return () => { active = false; };
  }, [configured]);

  const toggle = async () => {
    if (!supported || busy) return;
    setBusy(true);
    try {
      const registration = await navigator.serviceWorker.ready;
      const current = await registration.pushManager.getSubscription();
      if (current) {
        await api.delete("/notifications/management-subscriptions", { data: current.toJSON() });
        await current.unsubscribe();
        setSubscribed(false);
        setState("Se desactivaron los avisos en este dispositivo.");
      } else {
        const permission = await Notification.requestPermission();
        if (permission !== "granted") {
          setState(permission === "denied" ? "El navegador bloqueó el permiso. Habilitalo desde los permisos del sitio." : "No se otorgó el permiso para notificaciones.");
          return;
        }
        const { data } = await api.get<{ public_key?: string | null }>("/notifications/public-key");
        if (!data.public_key) throw new Error("El Backend no publicó la clave VAPID.");
        const subscription = await registration.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: decodeVapidKey(data.public_key) as BufferSource });
        await api.post("/notifications/management-subscriptions", subscription.toJSON());
        setSubscribed(true);
        setState("Listo. Este dispositivo recibirá avisos de nuevas comandas.");
      }
    } catch (error) {
      const message = (error as { response?: { data?: { detail?: string } }; message?: string })?.response?.data?.detail || (error as Error)?.message || "No se pudieron configurar los avisos.";
      setState(message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <section style={{ display: "grid", gap: 9, margin: "10px 0 20px", padding: 14, border: "1px solid var(--color-border, #e5e0d7)", borderRadius: 14, background: "var(--color-surface, #fff)" }}>
      <strong style={{ display: "flex", alignItems: "center", gap: 8 }}><BellRingingIcon size={20} /> Avisos de Gestión en este dispositivo</strong>
      <span style={{ fontSize: ".8rem", lineHeight: 1.45 }}>{state}</span>
      {supported && <button className="submit" type="button" onClick={() => void toggle()} disabled={busy}>{busy ? "Actualizando…" : subscribed ? "Desactivar avisos en este dispositivo" : "Activar avisos de comandas"}</button>}
    </section>
  );
}

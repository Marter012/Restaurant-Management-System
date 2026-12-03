import { useCallback, useEffect, useState } from "react";
import { BellRinging, BellSlash } from "@phosphor-icons/react";
import { publicApiClient } from "../services/http/client.ts";
import {
  NotificationAction,
  NotificationHeading,
  NotificationPanel,
  NotificationStatus,
} from "./NotificationsOptInStyles.ts";

type PushKeyResponse = { public_key?: string | null };
type StatusKind = "info" | "success" | "error";

function decodeVapidKey(value: string): Uint8Array {
  const normalized = value.trim().replace(/-/g, "+").replace(/_/g, "/");
  const padded = normalized + "=".repeat((4 - (normalized.length % 4)) % 4);
  const binary = window.atob(padded);
  return Uint8Array.from(binary, (character) => character.charCodeAt(0));
}

function isMobileDevice(): boolean {
  return /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) ||
    (/Macintosh/i.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
}

function isInstalledPwa(): boolean {
  return window.matchMedia("(display-mode: standalone)").matches ||
    Boolean((navigator as Navigator & { standalone?: boolean }).standalone);
}

function getErrorMessage(error: unknown): string {
  if (typeof error === "object" && error !== null && "response" in error) {
    const detail = (error as { response?: { data?: { detail?: unknown } } }).response?.data?.detail;
    if (typeof detail === "string") return detail;
  }
  return error instanceof Error ? error.message : "No se pudieron actualizar las notificaciones.";
}

export function NotificationsOptIn() {
  const [status, setStatus] = useState("Comprobando este dispositivo…");
  const [statusKind, setStatusKind] = useState<StatusKind>("info");
  const [available, setAvailable] = useState(false);
  const [enabled, setEnabled] = useState(false);
  const [busy, setBusy] = useState(false);

  const checkSupport = useCallback(async () => {
    setAvailable(false);
    if (isMobileDevice() && !isInstalledPwa()) {
      setStatus("En el celular, instalá primero el Store como aplicación. Después podrás activar los avisos desde la app instalada.");
      setStatusKind("info");
      return;
    }
    if (!window.isSecureContext) {
      setStatus("Las notificaciones requieren una conexión HTTPS segura.");
      setStatusKind("error");
      return;
    }
    if (!("serviceWorker" in navigator) || !("PushManager" in window) || !("Notification" in window)) {
      setStatus("Este navegador no ofrece notificaciones push. Actualizá el navegador o probá con Safari, Chrome o Edge.");
      setStatusKind("error");
      return;
    }
    if (Notification.permission === "denied") {
      setStatus("El permiso está bloqueado. Habilitá las notificaciones para este sitio desde los ajustes del navegador y recargá.");
      setStatusKind("error");
      return;
    }
    try {
      const registration = await navigator.serviceWorker.ready;
      const subscription = await registration.pushManager.getSubscription();
      setEnabled(Boolean(subscription));
      setAvailable(true);
      setStatus(subscription
        ? "Este dispositivo está suscripto a las novedades de la tienda."
        : "Activá los avisos para recibir novedades de la tienda en este dispositivo.");
      setStatusKind(subscription ? "success" : "info");
    } catch {
      setStatus("No se pudo preparar el servicio de notificaciones. Recargá el Store e intentá de nuevo.");
      setStatusKind("error");
    }
  }, []);

  useEffect(() => { void checkSupport(); }, [checkSupport]);

  const toggleNotifications = async () => {
    if (!available || busy) return;
    setBusy(true);
    try {
      const registration = await navigator.serviceWorker.ready;
      const current = await registration.pushManager.getSubscription();
      if (current) {
        await publicApiClient.delete("/notifications/subscriptions", { data: current.toJSON() });
        await current.unsubscribe();
        setEnabled(false);
        setStatus("Se desactivaron los avisos en este dispositivo.");
        setStatusKind("info");
        return;
      }

      const permission = Notification.permission === "granted"
        ? "granted"
        : await Notification.requestPermission();
      if (permission !== "granted") {
        setStatus(permission === "denied"
          ? "El navegador bloqueó el permiso. Habilitalo en los permisos del sitio."
          : "No se otorgó el permiso para notificaciones.");
        setStatusKind("error");
        return;
      }

      const { data } = await publicApiClient.get<PushKeyResponse>("/notifications/public-key");
      if (!data.public_key) throw new Error("Las notificaciones todavía no están configuradas en el Backend.");
      const subscription = await registration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: decodeVapidKey(data.public_key) as BufferSource,
      });
      try {
        await publicApiClient.post("/notifications/subscriptions", subscription.toJSON());
      } catch (error) {
        await subscription.unsubscribe();
        throw error;
      }
      setEnabled(true);
      setStatus("Listo. Este dispositivo recibirá novedades de la tienda.");
      setStatusKind("success");
    } catch (error) {
      setStatus(getErrorMessage(error));
      setStatusKind("error");
    } finally {
      setBusy(false);
    }
  };

  return (
    <NotificationPanel aria-label="Notificaciones de la tienda">
      <NotificationHeading>
        {enabled ? <BellRinging size={21} weight="duotone" /> : <BellSlash size={21} weight="duotone" />}
        <span>Avisos de la tienda</span>
      </NotificationHeading>
      <NotificationStatus $kind={statusKind} role="status" aria-live="polite">{status}</NotificationStatus>
      {available && (
        <NotificationAction type="button" onClick={() => void toggleNotifications()} disabled={busy} $enabled={enabled}>
          {busy ? "Actualizando…" : enabled ? "Desactivar notificaciones" : "Activar notificaciones"}
        </NotificationAction>
      )}
    </NotificationPanel>
  );
}

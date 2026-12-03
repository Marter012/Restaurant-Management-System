import { useEffect, useState } from "react";

type InstallPromptEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: "accepted" | "dismissed" }> };
const standalone = () => window.matchMedia("(display-mode: standalone)").matches || Boolean((navigator as Navigator & { standalone?: boolean }).standalone);

export function PWAInstallPrompt() {
  const [event, setEvent] = useState<InstallPromptEvent | null>(null);
  const [installed, setInstalled] = useState(false);
  const [help, setHelp] = useState(false);
  useEffect(() => {
    setInstalled(standalone());
    const onPrompt = (value: Event) => { value.preventDefault(); setEvent(value as InstallPromptEvent); };
    const onInstalled = () => { setInstalled(true); setEvent(null); setHelp(false); };
    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => { window.removeEventListener("beforeinstallprompt", onPrompt); window.removeEventListener("appinstalled", onInstalled); };
  }, []);
  if (installed) return null;
  const install = async () => {
    if (!event) { setHelp((current) => !current); return; }
    await event.prompt();
    const result = await event.userChoice;
    if (result.outcome === "accepted") setInstalled(true);
    setEvent(null);
  };
  return <aside style={{ position: "fixed", zIndex: 90, right: 16, bottom: 82, display: "grid", justifyItems: "end", gap: 7 }}>
    {help && <span role="status" style={{ maxWidth: 280, padding: 12, borderRadius: 12, background: "#fff", color: "#28231f", boxShadow: "0 8px 24px #0003", fontSize: ".8rem", lineHeight: 1.45 }}>En el menú del navegador elegí “Instalar aplicación” o “Agregar a pantalla de inicio”. Necesitás abrir el Store por HTTPS.</span>}
    <button type="button" onClick={() => void install()} style={{ padding: "10px 14px", border: 0, borderRadius: 999, background: "var(--app-primary, #173f35)", color: "#fff", fontWeight: 800, boxShadow: "0 6px 20px #0003", cursor: "pointer" }}>{event ? "Instalar tienda" : "Descargar tienda"}</button>
  </aside>;
}

import { useEffect, useState } from "react";
import { DownloadSimpleIcon, XIcon } from "@phosphor-icons/react";

type InstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

const isInstalled = () =>
  window.matchMedia("(display-mode: standalone)").matches ||
  Boolean((navigator as Navigator & { standalone?: boolean }).standalone);

export default function PWAInstall() {
  const [installEvent, setInstallEvent] = useState<InstallPromptEvent | null>(null);
  const [installed, setInstalled] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);

  useEffect(() => {
    setInstalled(isInstalled());
    const handleBeforeInstall = (event: Event) => {
      event.preventDefault();
      setInstallEvent(event as InstallPromptEvent);
    };
    const handleInstalled = () => {
      setInstalled(true);
      setInstallEvent(null);
      setHelpOpen(false);
    };
    window.addEventListener("beforeinstallprompt", handleBeforeInstall);
    window.addEventListener("appinstalled", handleInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstall);
      window.removeEventListener("appinstalled", handleInstalled);
    };
  }, []);

  if (installed) return null;

  const install = async () => {
    if (!installEvent) {
      setHelpOpen((open) => !open);
      return;
    }
    await installEvent.prompt();
    const choice = await installEvent.userChoice;
    if (choice.outcome === "accepted") setInstalled(true);
    setInstallEvent(null);
  };

  return (
    <aside className="pwa-install-widget" aria-label="Instalar Gestión">
      <button type="button" onClick={() => void install()}>
        <DownloadSimpleIcon size={18} />
        {installEvent ? "Instalar Gestión" : "Descargar Gestión"}
      </button>
      {helpOpen && (
        <div className="pwa-install-help" role="status">
          <button type="button" aria-label="Cerrar" onClick={() => setHelpOpen(false)}><XIcon size={16} /></button>
          <strong>Instalá Gestión desde el navegador</strong>
          <span>En el menú del navegador elegí “Instalar aplicación” o “Agregar a pantalla de inicio”. Si no aparece, abrí el sitio con HTTPS y actualizá la página.</span>
        </div>
      )}
      <style>{`
        .pwa-install-widget{position:fixed;z-index:90;right:18px;bottom:18px;font:inherit}
        .pwa-install-widget>button{display:flex;align-items:center;gap:8px;padding:11px 15px;border:0;border-radius:999px;background:var(--color-primary,#4a2818);color:#fff;font:inherit;font-size:.84rem;font-weight:700;box-shadow:0 8px 24px #0003;cursor:pointer}
        .pwa-install-help{position:absolute;right:0;bottom:54px;display:grid;gap:8px;width:min(300px,calc(100vw - 36px));padding:16px 40px 16px 16px;border:1px solid #ddd;border-radius:14px;background:#fff;color:#252525;box-shadow:0 10px 32px #0002;font-size:.82rem;line-height:1.45}
        .pwa-install-help>button{position:absolute;right:10px;top:10px;border:0;background:transparent;cursor:pointer}
        .pwa-install-help strong{font-size:.9rem}
        @media(min-width:760px){.pwa-install-widget{bottom:22px;right:22px}}
      `}</style>
    </aside>
  );
}

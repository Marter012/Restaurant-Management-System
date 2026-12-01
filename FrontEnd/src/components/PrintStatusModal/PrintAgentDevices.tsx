import { useCallback, useEffect, useState } from "react";
import { api } from "../../services/api.ts";

type Device = { device_id: string; name: string; status: string; connected: boolean; created_at: string; last_seen?: string | null };
const selectedKey = "mag-print-agent-device";

export default function PrintAgentDevices() {
  const [devices, setDevices] = useState<Device[]>([]);
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [selected, setSelected] = useState(() => localStorage.getItem(selectedKey) || "");
  const load = useCallback(async () => {
    try {
      const { data } = await api.get<Device[]>("/print-agents"); setDevices(data);
      const current = localStorage.getItem(selectedKey);
      if (!current || !data.some(item => item.device_id === current && item.status === "active")) {
        const fallback = data.find(item => item.status === "active")?.device_id || "";
        if (fallback) localStorage.setItem(selectedKey, fallback); else localStorage.removeItem(selectedKey);
        setSelected(fallback);
      }
    }
    catch { setError("No se pudieron cargar los dispositivos. Verificá que tu usuario sea administrador."); }
  }, []);
  useEffect(() => { void Promise.resolve().then(load); }, [load]);

  const createCode = async () => {
    setBusy(true); setError("");
    try { const { data } = await api.post<{code: string}>("/print-agents/pairing-codes", { name: name || "Print Agent" }); setCode(data.code); }
    catch { setError("No se pudo crear el código temporal."); }
    finally { setBusy(false); }
  };
  const perform = async (device: Device, action: "disconnect" | "revoke" | "delete") => {
    if (action === "delete" && !window.confirm(`¿Eliminar ${device.name}?`)) return;
    setBusy(true); setError("");
    try {
      if (action === "delete") await api.delete(`/print-agents/${encodeURIComponent(device.device_id)}`);
      else await api.post(`/print-agents/${encodeURIComponent(device.device_id)}/${action}`);
      if (localStorage.getItem(selectedKey) === device.device_id) localStorage.removeItem(selectedKey);
      await load();
    } catch { setError("No se pudo actualizar el dispositivo."); }
    finally { setBusy(false); }
  };

  return <section aria-labelledby="agent-devices-title" style={{ margin: "20px 0", padding: 20, border: "1px solid #d8dee8", borderRadius: 12, background: "#fff" }}>
    <h2 id="agent-devices-title" style={{ marginTop: 0 }}>Print Agents vinculados</h2>
    <p>Vinculá varios equipos. El código de 10 dígitos vence en cinco minutos y se usa una sola vez.</p>
    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
      <input aria-label="Nombre del dispositivo" value={name} onChange={e => setName(e.target.value)} placeholder="Nombre del dispositivo" maxLength={80} />
      <button type="button" disabled={busy} onClick={() => void createCode()}>Generar código</button>
      <button type="button" disabled={busy} onClick={() => void load()}>Actualizar lista</button>
    </div>
    {code && <p role="status">Código de vinculación: <strong style={{ fontSize: 22, letterSpacing: 3 }}>{code}</strong> · ingresalo en MAG Print Agent.</p>}
    {error && <p role="alert" style={{ color: "#b42318" }}>{error}</p>}
    {devices.length === 0 ? <p>No hay dispositivos vinculados.</p> : <ul style={{ paddingLeft: 20 }}>
      {devices.map(device => <li key={device.device_id} style={{ margin: "12px 0" }}>
        <strong>{device.name}</strong> · {device.status === "active" ? (device.connected ? "Conectado" : "Desconectado") : "Revocado"}
        <label style={{ marginLeft: 12 }}><input type="radio" name="selected-print-agent" checked={selected === device.device_id} disabled={device.status !== "active"} onChange={() => { localStorage.setItem(selectedKey, device.device_id); setSelected(device.device_id); }} /> Usar para imprimir</label>
        <div style={{ display: "flex", gap: 8, marginTop: 6 }}>
          <button type="button" disabled={busy || !device.connected} onClick={() => void perform(device, "disconnect")}>Desconectar</button>
          {device.status === "disconnected" && <button type="button" disabled={busy} onClick={() => void api.post(`/print-agents/${encodeURIComponent(device.device_id)}/connect`).then(load).catch(() => setError("No se pudo reconectar el dispositivo."))}>Reconectar</button>}
          <button type="button" disabled={busy || device.status !== "active"} onClick={() => void perform(device, "revoke")}>Revocar</button>
          <button type="button" disabled={busy} onClick={() => void perform(device, "delete")}>Eliminar</button>
        </div>
      </li>)}
    </ul>}
  </section>;
}

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  BellRingingIcon,
  CalendarBlankIcon,
  ClockCounterClockwiseIcon,
  EyeIcon,
  GiftIcon,
  MagnifyingGlassIcon,
  MegaphoneIcon,
  PaperPlaneTiltIcon,
  TrashIcon,
  UsersThreeIcon,
  ArrowClockwiseIcon,
} from "@phosphor-icons/react";
import { api } from "../../services/api.ts";
import ManagementPushSetup from "../../components/Notifications/ManagementPushSetup.tsx";
import { ContainerPage } from "../../components/Pages/PageStyles.ts";
import {
  Layout,
  Composer,
  Content,
  Metrics,
  Metric,
  Toolbar,
  List,
  Row,
  Empty,
} from "./NotificationsStyles.ts";

type Category = "commercial" | "transactional";
type Tab = "all" | Category | "deleted";
interface NotificationRecord {
  _id: string;
  title: string;
  body: string;
  url: string;
  category: Category;
  sent: number;
  failed: number;
  created_at: string;
  deleted_at?: string | null;
}

export default function Notifications() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [url, setUrl] = useState("/");
  const [category, setCategory] = useState<Category>("commercial");
  const [tab, setTab] = useState<Tab>("all");
  const [records, setRecords] = useState<NotificationRecord[]>([]);
  const [subscribers, setSubscribers] = useState(0);
  const [supported, setSupported] = useState(false);
  const [busy, setBusy] = useState(false);
  const [actionId, setActionId] = useState("");
  const [query, setQuery] = useState("");
  const [feedback, setFeedback] = useState("");

  const load = useCallback(async () => {
    try {
      const [history, status] = await Promise.all([
        api.get<NotificationRecord[]>("/notifications/history", {
          params: { include_deleted: true },
        }),
        api.get("/notifications/status"),
      ]);
      setRecords(history.data);
      setSupported(Boolean(status.data.push_configured));
      setSubscribers(Number(status.data.subscribers || 0));
    } catch {
      setFeedback("No se pudo actualizar el historial de notificaciones.");
    }
  }, []);
  useEffect(() => {
    void load();
  }, [load]);

  const visible = useMemo(
    () =>
      records.filter((item) => {
        const deleted = Boolean(item.deleted_at);
        const tabMatch =
          tab === "deleted"
            ? deleted
            : deleted
              ? false
              : tab === "all"
                ? true
                : item.category === tab;
        const textMatch = `${item.title} ${item.body}`
          .toLowerCase()
          .includes(query.toLowerCase());
        return tabMatch && textMatch;
      }),
    [records, tab, query],
  );
  const sentCount = records
    .filter((item) => !item.deleted_at)
    .reduce((sum, item) => sum + item.sent, 0);
  const deletedCount = records.filter((item) =>
    Boolean(item.deleted_at),
  ).length;

  const send = async () => {
    if (!title.trim() || !body.trim()) return;
    setBusy(true);
    setFeedback("");
    try {
      const { data } = await api.post("/notifications/send", {
        title: title.trim(),
        body: body.trim(),
        url: url.trim() || "/",
        category,
        audience: "all_subscribers",
      });
      setFeedback(
        `Notificación enviada. Entregas aceptadas: ${data.sent}; fallidas: ${data.failed}.`,
      );
      setTitle("");
      setBody("");
      await load();
    } catch (error: any) {
      setFeedback(
        error?.response?.data?.detail || "No se pudo enviar la notificación.",
      );
    } finally {
      setBusy(false);
    }
  };
  const resend = async (id: string) => {
    setActionId(id);
    setFeedback("");
    try {
      const { data } = await api.post(`/notifications/${id}/resend`);
      setFeedback(
        `Reenvío procesado. Enviadas: ${data.sent}; fallidas: ${data.failed}.`,
      );
      await load();
    } catch (error: any) {
      setFeedback(error?.response?.data?.detail || "No se pudo reenviar.");
    } finally {
      setActionId("");
    }
  };
  const remove = async (id: string) => {
    if (!window.confirm("¿Mover esta notificación a eliminadas?")) return;
    setActionId(id);
    try {
      await api.delete(`/notifications/${id}`);
      await load();
    } catch (error: any) {
      setFeedback(error?.response?.data?.detail || "No se pudo eliminar.");
    } finally {
      setActionId("");
    }
  };

  return (
    <ContainerPage>
      <Layout>
        <Composer>
          <MegaphoneIcon
            size={30}
            weight="duotone"
            color="var(--color-primary)"
          />
          <h2>Nueva notificación</h2>
          <p>
            Enviá comunicaciones a los clientes que aceptaron recibir
            notificaciones push.
          </p>
          <div className="hint">
            {supported
              ? `Push configurado · ${subscribers.toLocaleString("es-AR")} dispositivos suscriptos`
              : "Push no configurado. Revisá las variables VAPID del backend."}
          </div>
          <ManagementPushSetup configured={supported} />
          <label htmlFor="notification-category">Tipo de notificación</label>
          <div className="choice">
            <button
              type="button"
              className={category === "commercial" ? "active" : ""}
              onClick={() => setCategory("commercial")}
            >
              <GiftIcon size={19} /> Comercial
            </button>
            <button
              type="button"
              className={category === "transactional" ? "active" : ""}
              onClick={() => setCategory("transactional")}
            >
              <UsersThreeIcon size={19} /> Transaccional
            </button>
          </div>
          <div className="hint">
            {category === "commercial"
              ? "Ofertas, promociones, nuevos productos y descuentos."
              : "Avisos relacionados con pedidos, confirmaciones, estados y entregas."}
          </div>
          <label htmlFor="notification-title">Título</label>
          <input
            id="notification-title"
            maxLength={80}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder={
              category === "commercial"
                ? "Ej: ¡Nueva promoción!"
                : "Ej: Tu pedido fue confirmado"
            }
          />
          <label htmlFor="notification-body">Mensaje</label>
          <textarea
            id="notification-body"
            maxLength={240}
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder={
              category === "commercial"
                ? "Contales a tus clientes qué hay de nuevo..."
                : "Escribí la actualización que recibirá el cliente..."
            }
          />
          <label htmlFor="notification-url">Enlace de destino (opcional)</label>
          <input
            id="notification-url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="/ofertas o /mis-pedidos"
          />
          <div className="hint">
            Destinatarios: todos los dispositivos con suscripción push activa.
            La segmentación individual por cliente requiere vincular cada
            suscripción con su cuenta.
          </div>
          <button
            className="submit"
            type="button"
            disabled={busy || !title.trim() || !body.trim() || !supported}
            onClick={send}
          >
            <PaperPlaneTiltIcon size={19} />
            {busy ? "Enviando..." : "Enviar notificación"}
          </button>
          {feedback && (
            <div className="feedback" role="status">
              {feedback}
            </div>
          )}
        </Composer>
        <Content>
          <Metrics>
            <Metric>
              <div className="icon">
                <UsersThreeIcon size={23} />
              </div>
              <div>
                <strong>{subscribers.toLocaleString("es-AR")}</strong>
                <span>Dispositivos suscriptos</span>
              </div>
            </Metric>
            <Metric>
              <div className="icon">
                <PaperPlaneTiltIcon size={23} />
              </div>
              <div>
                <strong>{sentCount.toLocaleString("es-AR")}</strong>
                <span>Entregas aceptadas</span>
              </div>
            </Metric>
            <Metric>
              <div className="icon">
                <TrashIcon size={23} />
              </div>
              <div>
                <strong>{deletedCount}</strong>
                <span>En papelera</span>
              </div>
            </Metric>
          </Metrics>
          <Toolbar>
            <div className="tabs">
              <button
                className={tab === "all" ? "active" : ""}
                onClick={() => setTab("all")}
              >
                <BellRingingIcon /> Todas
              </button>
              <button
                className={tab === "commercial" ? "active" : ""}
                onClick={() => setTab("commercial")}
              >
                <GiftIcon /> Comerciales
              </button>
              <button
                className={tab === "transactional" ? "active" : ""}
                onClick={() => setTab("transactional")}
              >
                <UsersThreeIcon /> Clientes
              </button>
              <button
                className={tab === "deleted" ? "active" : ""}
                onClick={() => setTab("deleted")}
              >
                <TrashIcon /> Eliminadas
              </button>
            </div>
            <div className="search">
              <MagnifyingGlassIcon />
              <input
                aria-label="Buscar notificaciones"
                placeholder="Buscar notificación..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
          </Toolbar>
          <List>
            {visible.map((item) => (
              <Row key={item._id}>
                <div className="thumb">
                  {item.category === "commercial" ? (
                    <GiftIcon size={25} />
                  ) : (
                    <UsersThreeIcon size={25} />
                  )}
                </div>
                <div className="copy">
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
                <div className="meta">
                  <CalendarBlankIcon
                    size={13}
                    style={{ verticalAlign: "-2px", marginRight: 5 }}
                  />
                  {new Date(item.created_at).toLocaleString("es-AR", {
                    dateStyle: "medium",
                    timeStyle: "short",
                  })}
                </div>
                <span className={`status ${item.deleted_at ? "deleted" : ""}`}>
                  {item.deleted_at
                    ? "Eliminada"
                    : item.failed
                      ? `${item.sent} enviadas · ${item.failed} fallidas`
                      : "Enviada"}
                </span>
                <div className="actions">
                  {!item.deleted_at && (
                    <button
                      title="Reenviar"
                      aria-label="Reenviar"
                      disabled={actionId === item._id}
                      onClick={() => void resend(item._id)}
                    >
                      <ArrowClockwiseIcon size={18} />
                    </button>
                  )}
                  <button
                    title="Ver detalle"
                    aria-label="Ver detalle"
                    onClick={() =>
                      window.alert(
                        `${item.title}\n\n${item.body}\n\nDestino: ${item.url}\nEnviadas: ${item.sent}\nFallidas: ${item.failed}`,
                      )
                    }
                  >
                    <EyeIcon size={18} />
                  </button>
                  {!item.deleted_at && (
                    <button
                      title="Eliminar"
                      aria-label="Eliminar"
                      disabled={actionId === item._id}
                      onClick={() => void remove(item._id)}
                    >
                      <TrashIcon size={18} />
                    </button>
                  )}
                  {item.deleted_at && (
                    <span title="Fecha de eliminación">
                      <ClockCounterClockwiseIcon size={18} />
                    </span>
                  )}
                </div>
              </Row>
            ))}
            {!visible.length && (
              <Empty>No hay notificaciones para mostrar en esta sección.</Empty>
            )}
          </List>
        </Content>
      </Layout>
    </ContainerPage>
  );
}

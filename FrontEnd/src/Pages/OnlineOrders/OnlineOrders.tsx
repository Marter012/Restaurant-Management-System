import ProcessingOverlay from "../../components/ProcessingOverlay/ProcessingOverlay.tsx";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useSelector } from "react-redux";
import type { RootState } from "../../store/store.ts";
import {
  ArrowsClockwiseIcon,
  MagnifyingGlassIcon,
  ShoppingBagIcon,
} from "@phosphor-icons/react";
import {
  getOnlineOrdersAPI,
  refundOnlineOrderAPI,
  retryOnlineOrderConversionAPI,
  updateOnlineOrderAPI,
} from "../../services/onlineOrderService.ts";
import { ContainerPage } from "../PageStyles.ts";
import PageHeader from "../../components/PageHeaders/PageHeaders.tsx";
import {
  OnlineOrdersWrap,
  OnlineOrderCard,
  OnlineOrderGrid,
  StatusSelect,
} from "./OnlineOrdersStyles.ts";
type OnlineOrder = {
  id: string;
  order_number: number;
  customer_name: string;
  phone: string;
  fulfillment: string;
  address?: string;
  pickup_time?: string;
  items: {
    name: string;
    quantity: number;
    unit_price: number;
    garnish?: string;
    note?: string;
  }[];
  total: number;
  payment_status: string;
  status: string;
  created_at: string;
  note?: string;
  administrative_order_number?: number;
  administrative_order_id?: string;
  conversion_error?: string;
  refund_status?: string | null;
  refund_error?: string;
  refund_sync_error?: string;
};
const labels: Record<string, string> = {
  pending_payment: "Pendiente de pago",
  paid: "Pagado",
  preparing: "En preparación",
  ready: "Listo",
  delivered: "Entregado",
  cancelled: "Cancelado",
  payment_error: "Error de pago",
  payment_not_configured: "Pago sin configurar",
  paid_pending_cash: "Pagado · pendiente de caja",
};
const money = (value: number) =>
  new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 2,
  }).format(value || 0);
export default function OnlineOrders() {
  const selectedDay = useSelector((state: RootState) => state.daySelected.day);
  const [orders, setOrders] = useState<OnlineOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [refundingId, setRefundingId] = useState<string | null>(null);
  const [convertingId, setConvertingId] = useState<string | null>(null);
  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getOnlineOrdersAPI<OnlineOrder[]>();
      setOrders(Array.isArray(data) ? data : []);
      setError("");
    } catch {
      setError("No se pudieron cargar los pedidos online.");
    } finally {
      setLoading(false);
    }
  }, []);
  useEffect(() => {
    void load();
  }, [load]);

  useEffect(() => {
    const refreshOnlineOrders = () => void load();
    window.addEventListener("online-order-notification", refreshOnlineOrders);
    return () =>
      window.removeEventListener(
        "online-order-notification",
        refreshOnlineOrders,
      );
  }, [load]);

  const filteredOrders = useMemo(
    () =>
      orders.filter((order) => {
        if (!order.created_at) return false;
        const date = new Date(order.created_at);
        if (Number.isNaN(date.getTime())) return false;
        const orderDay = [
          date.getFullYear(),
          String(date.getMonth() + 1).padStart(2, "0"),
          String(date.getDate()).padStart(2, "0"),
        ].join("-");
        return orderDay === selectedDay;
      }),
    [orders, selectedDay],
  );
  const visibleOrders = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLocaleLowerCase("es-AR");
    if (!normalizedSearch) return filteredOrders;

    const normalizedOrderNumber = normalizedSearch.replace(/^#/, "");
    return filteredOrders.filter((order) => {
      const customerName = (order.customer_name || "").toLocaleLowerCase(
        "es-AR",
      );
      const orderNumber = String(order.order_number ?? "");
      return (
        customerName.includes(normalizedSearch) ||
        orderNumber.includes(normalizedOrderNumber)
      );
    });
  }, [filteredOrders, searchTerm]);

  const processRefund = async (id: string) => {
    if (refundingId) return;
    setRefundingId(id);
    try {
      const data = await refundOnlineOrderAPI<OnlineOrder>(id);
      setOrders((old) => old.map((order) => (order.id === id ? data : order)));
      setError("");
    } catch (error) {
      const message =
        typeof error === "object" && error && "response" in error
          ? String(
              (error as { response?: { data?: { detail?: string } } }).response
                ?.data?.detail || "No se pudo procesar el reembolso.",
            )
          : "No se pudo procesar el reembolso.";
      setError(message);
      await load();
    } finally {
      setRefundingId(null);
    }
  };

  const retryConversion = async (id: string) => {
    if (convertingId) return;
    setConvertingId(id);
    try {
      const data = await retryOnlineOrderConversionAPI<OnlineOrder>(id);
      setOrders((old) => old.map((order) => (order.id === id ? data : order)));
      setError("");
    } catch (error) {
      const message =
        typeof error === "object" && error && "response" in error
          ? String(
              (error as { response?: { data?: { detail?: string } } }).response
                ?.data?.detail || "No se pudo generar la comanda.",
            )
          : "No se pudo generar la comanda.";
      setError(message);
      await load();
    } finally {
      setConvertingId(null);
    }
  };

  const changeStatus = async (id: string, status: string) => {
    if (status === "cancelled") {
      const target = orders.find((order) => order.id === id);
      if (
        target?.payment_status === "approved" &&
        target.refund_status !== "refunded"
      ) {
        setError(
          "Los pedidos pagados deben cancelarse procesando primero el reembolso.",
        );
        return;
      }
    }
    try {
      const data = await updateOnlineOrderAPI<OnlineOrder>(id, status);
      setOrders((old) => old.map((o) => (o.id === id ? data : o)));
    } catch {
      setError("No se pudo actualizar el estado del pedido.");
    }
  };
  return (
    <ContainerPage>
      <PageHeader
        title="Pedidos online"
        description={`Compras recibidas desde la tienda Online para el día ${selectedDay} y su estado de pago y preparación.`}
      />
      <OnlineOrdersWrap>
        <header>
          <div>
            <strong>
              {visibleOrders.length}{" "}
              {visibleOrders.length === 1 ? "pedido online" : "pedidos online"}
            </strong>
            <span>
              Los pedidos pagados se confirman mediante la notificación validada
              de Mercado Pago.
            </span>
          </div>
          <button type="button" onClick={() => void load()} disabled={loading}>
            <ArrowsClockwiseIcon /> Actualizar
          </button>
        </header>
        <label className="search" htmlFor="online-orders-search">
          <MagnifyingGlassIcon aria-hidden="true" />
          <input
            id="online-orders-search"
            type="search"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Buscar por nombre o número de pedido..."
            autoComplete="off"
          />
        </label>
        {error && <p role="alert">{error}</p>}
        {loading ? (
          <ProcessingOverlay
            title="Cargando pedidos online"
            message="Estamos obteniendo los pedidos disponibles."
          />
        ) : visibleOrders.length === 0 ? (
          <div className="empty">
            <ShoppingBagIcon />
            <h3>
              {searchTerm.trim()
                ? "No se encontraron pedidos"
                : "No hay pedidos online para el día seleccionado"}
            </h3>
            <p>
              {searchTerm.trim()
                ? "Probá con otro nombre o número de pedido."
                : "Las compras pagadas desde la tienda Online aparecerán acá."}
            </p>
          </div>
        ) : (
          <OnlineOrderGrid>
            {visibleOrders.map((order) => (
              <OnlineOrderCard key={order.id}>
                <div className="top">
                  <div>
                    <small>PEDIDO ONLINE</small>
                    <h3>
                      #{order.order_number} · {order.customer_name}
                    </h3>
                  </div>
                  <b
                    className={
                      order.payment_status === "approved" ||
                      order.payment_status === "paid" ||
                      order.payment_status === "refunded"
                        ? "paid"
                        : "pending"
                    }
                  >
                    {order.payment_status === "approved"
                      ? "Pago aprobado"
                      : order.payment_status === "refunded"
                        ? "Reembolsado"
                        : order.payment_status}
                  </b>
                </div>
                <p>
                  {order.phone} ·{" "}
                  {order.fulfillment === "delivery"
                    ? `Entrega: ${order.address || "Sin dirección"}`
                    : "Retiro en local"}
                </p>
                {order.administrative_order_number && (
                  <p className="linked-order">
                    Comanda administrativa #
                    {String(order.administrative_order_number).padStart(4, "0")}
                  </p>
                )}
                {order.conversion_error && (
                  <p className="conversion-error">{order.conversion_error}</p>
                )}
                {order.refund_status && (
                  <p className={`refund-status ${order.refund_status}`}>
                    {order.refund_status === "requested"
                      ? "El cliente solicitó un reembolso"
                      : order.refund_status === "processing"
                        ? "Reembolso en proceso"
                        : order.refund_status === "refunded_needs_sync"
                          ? "Dinero devuelto · falta sincronizar la comanda"
                          : order.refund_status === "refunded"
                            ? "Reembolso completado · comanda cancelada"
                            : order.refund_status}
                  </p>
                )}
                {order.refund_sync_error && (
                  <p className="conversion-error">{order.refund_sync_error}</p>
                )}
                {order.payment_status === "approved" &&
                  !order.administrative_order_id && (
                    <button
                      type="button"
                      className="conversion-action"
                      disabled={convertingId !== null}
                      onClick={() => void retryConversion(order.id)}
                    >
                      {convertingId === order.id
                        ? "Generando comanda…"
                        : "Reintentar creación de comanda"}
                    </button>
                  )}
                <ul>
                  {order.items.map((item, i) => (
                    <li key={`${item.name}-${i}`}>
                      <span>
                        {item.quantity} × {item.name}
                        {item.garnish ? ` · ${item.garnish}` : ""}
                      </span>
                      <strong>{money(item.unit_price * item.quantity)}</strong>
                    </li>
                  ))}
                </ul>
                {order.note && <p className="note">Nota: {order.note}</p>}
                <div className="bottom">
                  <strong>{money(order.total)}</strong>
                  <StatusSelect
                    aria-label="Estado del pedido"
                    value={order.status}
                    onChange={(e) =>
                      void changeStatus(order.id, e.target.value)
                    }
                  >
                    {[
                      "pending_payment",
                      "paid",
                      "paid_pending_cash",
                      "preparing",
                      "ready",
                      "delivered",
                      ...(order.payment_status === "approved" &&
                      order.refund_status !== "refunded"
                        ? []
                        : ["cancelled"]),
                    ].map((status) => (
                      <option key={status} value={status}>
                        {labels[status]}
                      </option>
                    ))}
                  </StatusSelect>
                </div>
                {(order.payment_status === "approved" &&
                  order.refund_status !== "refunded") ||
                order.refund_status === "processing" ||
                order.refund_status === "refunded_needs_sync" ? (
                  <button
                    type="button"
                    className="refund-action"
                    disabled={refundingId !== null}
                    onClick={() => void processRefund(order.id)}
                  >
                    {refundingId === order.id
                      ? "Procesando reembolso…"
                      : order.refund_status === "refunded_needs_sync"
                        ? "Reintentar sincronización de comanda"
                        : order.refund_status === "processing"
                          ? "Reintentar / verificar reembolso"
                          : order.refund_status === "requested"
                            ? "Devolver dinero y cancelar comanda"
                            : "Reembolsar pago y cancelar comanda"}
                  </button>
                ) : null}
              </OnlineOrderCard>
            ))}
          </OnlineOrderGrid>
        )}
      </OnlineOrdersWrap>
    </ContainerPage>
  );
}

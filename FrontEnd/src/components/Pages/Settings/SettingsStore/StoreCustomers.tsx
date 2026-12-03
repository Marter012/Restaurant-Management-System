import { useEffect, useMemo, useState } from "react";
import { ArrowClockwise, MagnifyingGlass, Phone, Receipt, UserCircle, ArrowCounterClockwise, XCircle } from "@phosphor-icons/react";
import { getStoreCustomerOrders, getStoreCustomerPhones, cancelOnlineOrderRefundRequest, type StoreCustomerOrder, type StoreCustomerPhone } from "../../../../services/storeCustomersService.ts";
import { refundOnlineOrderAPI } from "../../../../services/onlineOrderService.ts";
import ModalForm from "../../../../components/ModalForm/ModalForm.tsx";
import { CustomerOrdersGrid, CustomerOrdersPanel, CustomerPhoneList, CustomerPhoneRow, CustomerSearch, CustomerSection, CustomerStatus, CustomerSummary, CustomerTop, CustomerOrderActions, CustomerOrderModal } from "./StoreCustomersStyles.ts";

const money = (value: number) => new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 2 }).format(Number(value) || 0);
const payments: Record<string, string> = { approved: "Pagado", pending: "Pendiente de pago", refunded: "Reembolsado", rejected: "Rechazado", cancelled: "Cancelado", in_process: "En proceso" };
const statuses: Record<string, string> = { pending_payment: "Pendiente de pago", paid: "Pagado", paid_pending_cash: "Pagado · pendiente de caja", preparing: "En preparación", ready: "Listo", delivered: "Entregado", cancelled: "Cancelado", payment_error: "Error de pago" };
const refunds: Record<string, string> = { requested: "Reembolso solicitado", processing: "Reembolso en proceso", refunded_needs_sync: "Reembolso aprobado, falta sincronizar", refunded: "Reembolsado", cancelled: "Reembolso cancelado" };
const date = (value?: string | null) => value ? new Date(value).toLocaleString("es-AR", { dateStyle: "medium", timeStyle: "short" }) : "Sin fecha";

export default function StoreCustomers() {
  const [phones, setPhones] = useState<StoreCustomerPhone[]>([]);
  const [phone, setPhone] = useState("");
  const [orders, setOrders] = useState<StoreCustomerOrder[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [loadingOrders, setLoadingOrders] = useState(false);
  const [error, setError] = useState("");
  const [selectedOrder, setSelectedOrder] = useState<StoreCustomerOrder | null>(null);
  const [actionBusy, setActionBusy] = useState(false);

  const loadOrders = async (selected: string) => {
    setLoadingOrders(true);
    try { setOrders(await getStoreCustomerOrders(selected)); setError(""); }
    catch { setOrders([]); setError("No se pudieron cargar los pedidos de este teléfono."); }
    finally { setLoadingOrders(false); }
  };
  const loadPhones = async () => {
    setLoading(true); setError("");
    try {
      const data = await getStoreCustomerPhones(); setPhones(data);
      const next = data.some((row) => row.phone === phone) ? phone : data[0]?.phone || "";
      setPhone(next); if (next) await loadOrders(next); else setOrders([]);
    } catch { setError("No se pudieron cargar los teléfonos del Store. Revisá la conexión y tus permisos."); }
    finally { setLoading(false); }
  };
  useEffect(() => { void loadPhones(); }, []);
  const visible = useMemo(() => { const term = search.replace(/\D/g, ""); return phones.filter((row) => !term || row.phone.includes(term)); }, [phones, search]);

  const updateOrder = (updated: StoreCustomerOrder) => {
    setOrders((current) => current.map((order) => order.id === updated.id ? updated : order));
    setSelectedOrder(updated);
  };
  const processRefund = async () => {
    if (!selectedOrder || actionBusy) return;
    setActionBusy(true); setError("");
    try { updateOrder(await refundOnlineOrderAPI<StoreCustomerOrder>(selectedOrder.id)); }
    catch (caught) { setError(caught instanceof Error ? caught.message : "No se pudo procesar el reembolso."); }
    finally { setActionBusy(false); }
  };
  const cancelRefund = async () => {
    if (!selectedOrder || actionBusy) return;
    setActionBusy(true); setError("");
    try { updateOrder(await cancelOnlineOrderRefundRequest(selectedOrder.id)); }
    catch (caught) { setError(caught instanceof Error ? caught.message : "No se pudo cancelar la solicitud."); }
    finally { setActionBusy(false); }
  };

  return <CustomerSection>
    <CustomerTop><div><span>CLIENTES DEL STORE</span><h2>Teléfonos y pedidos</h2><p>Incluye teléfonos de cuentas registradas y pedidos realizados como invitado.</p></div><button type="button" onClick={() => void loadPhones()} disabled={loading || loadingOrders}><ArrowClockwise size={18}/> Actualizar</button></CustomerTop>
    <CustomerOrdersGrid>
      <CustomerPhoneList><h3><Phone size={19}/> Teléfonos <small>{phones.length}</small></h3><CustomerSearch><MagnifyingGlass size={17}/><input aria-label="Buscar teléfono" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Buscar por número"/></CustomerSearch>
        {loading ? <p className="empty">Cargando teléfonos…</p> : visible.length ? visible.map((row) => <CustomerPhoneRow key={row.phone} type="button" $active={phone === row.phone} onClick={() => { setPhone(row.phone); void loadOrders(row.phone); }}><span><strong>{row.phone}</strong><small>{row.order_count} {row.order_count === 1 ? "pedido" : "pedidos"}{row.has_account ? " · tiene cuenta" : " · invitado"}</small></span><Receipt size={18}/></CustomerPhoneRow>) : <p className="empty">No hay teléfonos que coincidan.</p>}
      </CustomerPhoneList>
      <CustomerOrdersPanel><h3><UserCircle size={20}/> {phone ? `Pedidos de ${phone}` : "Seleccioná un teléfono"}</h3>{error && <CustomerStatus role="alert">{error}</CustomerStatus>}
        {loadingOrders ? <p className="empty">Cargando pedidos…</p> : !phone ? <p className="empty">Todavía no hay teléfonos registrados en cuentas o pedidos.</p> : !orders.length ? <p className="empty">Este teléfono todavía no tiene pedidos.</p> : <div className="orders-list">{orders.map((order) => <button className="order-card" type="button" key={order.id} onClick={() => setSelectedOrder(order)} aria-label={`Ver acciones del pedido ${order.order_number}`}>
          <CustomerSummary><div><span>PEDIDO #{order.order_number}</span><small>{date(order.created_at)}</small></div><strong>{money(order.total)}</strong></CustomerSummary>
          <div className="badges"><span className={`badge ${order.payment_status === "approved" ? "success" : order.payment_status === "refunded" ? "muted" : "warning"}`}>{payments[order.payment_status] || order.payment_status || "Pago sin estado"}</span><span className="badge neutral">{statuses[order.status] || order.status || "Sin estado"}</span>{order.refund_status && <span className="badge danger">{refunds[order.refund_status] || order.refund_status}</span>}</div>
          <dl><div><dt>Cliente</dt><dd>{order.customer_name || "Sin nombre"}</dd></div><div><dt>Modalidad</dt><dd>{order.fulfillment === "delivery" ? "Envío a domicilio" : order.fulfillment === "pickup" ? "Retiro" : "No indicada"}</dd></div>{order.payment_method && <div><dt>Medio de pago</dt><dd>{order.payment_method}</dd></div>}{order.email && <div><dt>Email</dt><dd>{order.email}</dd></div>}{order.address && <div><dt>Dirección</dt><dd>{order.address}</dd></div>}{order.pickup_time && <div><dt>Horario</dt><dd>{order.pickup_time}</dd></div>}{order.administrative_order_number && <div><dt>Comanda Gestión</dt><dd>#{order.administrative_order_number}</dd></div>}</dl>
          <div className="items"><strong>Productos</strong>{order.items?.map((item, index) => <div key={`${order.id}-${index}`}><span>{item.quantity} × {item.name}{item.note ? ` · ${item.note}` : ""}</span><b>{money(item.line_total ?? (item.unit_price ?? 0) * item.quantity)}</b></div>)}</div>{order.note && <p className="note"><strong>Nota:</strong> {order.note}</p>}
        </button>)}</div>}
      </CustomerOrdersPanel>
    </CustomerOrdersGrid>
    <ModalForm isOpen={Boolean(selectedOrder)} title={selectedOrder ? `Pedido #${selectedOrder.order_number}` : "Pedido"} description="Detalle y acciones del pedido del cliente" icon={<Receipt size={22}/>} onClose={() => setSelectedOrder(null)} size="large" footerActions={selectedOrder && <CustomerOrderActions>
      {selectedOrder.refund_status === "requested" && <button type="button" onClick={() => void cancelRefund()} disabled={actionBusy}><XCircle size={18}/> Cancelar solicitud</button>}
      {selectedOrder.payment_status === "approved" && selectedOrder.refund_status !== "refunded" && selectedOrder.refund_status !== "cancelled" && <button type="button" onClick={() => void processRefund()} disabled={actionBusy}><ArrowCounterClockwise size={18}/> {actionBusy ? "Procesando…" : "Aceptar y procesar reembolso"}</button>}
      {selectedOrder.refund_status === "refunded_needs_sync" && <button type="button" onClick={() => void processRefund()} disabled={actionBusy}><ArrowCounterClockwise size={18}/> Reintentar sincronización</button>}
      <button type="button" onClick={() => setSelectedOrder(null)}>Cerrar</button>
    </CustomerOrderActions>} showCancelButton={false}>
      {selectedOrder && <CustomerOrderModal>
        {error && <CustomerStatus role="alert">{error}</CustomerStatus>}
        <div><strong>{selectedOrder.customer_name || "Cliente sin nombre"}</strong><span>{selectedOrder.phone}</span></div>
        <div className="badges"><span className="badge neutral">{payments[selectedOrder.payment_status] || selectedOrder.payment_status}</span><span className="badge neutral">{statuses[selectedOrder.status] || selectedOrder.status}</span>{selectedOrder.refund_status && <span className="badge danger">{refunds[selectedOrder.refund_status] || selectedOrder.refund_status}</span>}</div>
        <p>{date(selectedOrder.created_at)}{selectedOrder.fulfillment === "delivery" ? ` · Envío: ${selectedOrder.address || "Dirección no indicada"}` : " · Retiro"}</p>
        {selectedOrder.administrative_order_number && <p>Comanda Gestión #{selectedOrder.administrative_order_number}</p>}
        <div className="items"><strong>Productos</strong>{selectedOrder.items?.map((item, index) => <div key={`${selectedOrder.id}-${index}`}><span>{item.quantity} × {item.name}{item.note ? ` · ${item.note}` : ""}</span><b>{money(item.line_total ?? (item.unit_price ?? 0) * item.quantity)}</b></div>)}</div>
        {selectedOrder.note && <p><strong>Descripción extra:</strong> {selectedOrder.note}</p>}
        <strong className="modal-total">Total {money(selectedOrder.total)}</strong>
      </CustomerOrderModal>}
    </ModalForm>
  </CustomerSection>;
}

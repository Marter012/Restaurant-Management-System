import { useCallback, useEffect, useState } from "react";
import axios from "axios";
import {
  ArrowsClockwiseIcon,
  ReceiptIcon,
  SignOutIcon,
  UserCircleIcon,
  WarningCircleIcon,
  XIcon,
  ClockIcon,
  CreditCardIcon,
  BasketIcon,
  CheckIcon
} from "../../utils/icons.ts";
import {
  accessCustomer,
  changeCustomerPassword,
  deleteCustomerAccount,
  registerCustomer,
  getCustomerOrders,
  requestCustomerOrderRefund,
  updateCustomerMe,
  type CustomerOrder,
  type CustomerProfile,
} from "../../services/customer/customerService.ts";
import { NotificationsOptIn } from "../NotificationsOptIn.tsx";
import { money } from "../../utils/money.ts";
import {
  clearCustomerSession,
  readCustomerSession,
  saveCustomerSession,
} from "../../utils/customerSession.ts";
import {
  AccountPage,
  AccountHeading,
  AccountGrid,
  ProfileCard,
  ProfileAvatar,
  OrdersPanel,
  OrdersHeader,
  LoginPanel,
  LoginField,
  LoginButton,
  OrderCards,
  OrderMiniCard,
  OrderMiniTop,
  OrderBadges,
  Badge,
  OrderMiniMeta,
  EmptyOrders,
  Logout,
  DetailShade,
  DetailModal,
  DetailHeader,
  DetailContent,
  DetailGrid,
  DetailBlock,
  DetailItems,
  DetailItem,
  ProfileEditFields,
  SaveProfileButton,
  OrderCardOpenButton,
  CardRefundButton,
  PayNowButton,
  PaymentCountdown,
  RefundStatus,
} from "./CustomerAccountStyles.ts";

type Props = {
  storeName: string;
  onToast: (message: string, kind: "success" | "error") => void;
  onAuthenticated?: (profile: CustomerProfile) => void;
};

function getApiError(error: unknown): string {
  if (axios.isAxiosError(error)) {
    const detail = error.response?.data?.detail;
    if (typeof detail === "string") return detail;
    if (Array.isArray(detail))
      return detail
        .map((item: { msg?: string }) => item.msg || "Error de validación")
        .join(". ");
    if (typeof error.response?.data?.message === "string")
      return error.response.data.message;
    if (error.response?.status)
      return `El servidor respondió ${error.response.status}. ${error.message}`;
  }
  return error instanceof Error
    ? error.message
    : "Ocurrió un error inesperado.";
}

const paymentLabels: Record<string, string> = {
  approved: "Aprobado",
  pending: "Pendiente",
  refunded: "Reembolsado",
  rejected: "Rechazado",
  cancelled: "Cancelado",
  in_process: "En proceso",
};
const orderStatusLabels: Record<string, string> = {
  pending_payment: "Pendiente de pago",
  paid: "Pagado",
  paid_pending_cash: "Pagado · pendiente de caja",
  preparing: "En preparación",
  ready: "Listo",
  delivered: "Entregado",
  cancelled: "Cancelado",
  payment_error: "Error de pago",
};
const paymentLabel = (value?: string) =>
  paymentLabels[value || ""] || value || "Sin información";
const orderStatusLabel = (value?: string) =>
  orderStatusLabels[value || ""] || value || "Sin estado";
const fulfillmentLabel = (value?: string) =>
  value === "delivery" ? "Envío a domicilio" : "Retiro en el local";
const refundLabels: Record<string, string> = {
  requested: "Reembolso solicitado",
  processing: "Reembolso en proceso",
  refunded_needs_sync: "Reembolso aprobado",
  refunded: "Reembolsado",
};
const refundLabel = (status?: string | null) =>
  refundLabels[status || ""] || "";

function paymentTimeLeft(
  expiresAt?: string | null,
  now = Date.now(),
): number | null {
  if (!expiresAt) return null;
  const timestamp = new Date(expiresAt).getTime();
  if (!Number.isFinite(timestamp)) return null;
  return Math.max(0, timestamp - now);
}

function formatPaymentCountdown(milliseconds: number): string {
  const totalSeconds = Math.ceil(milliseconds / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function refundKind(
  status?: string | null,
): "requested" | "processing" | "approved" | "refunded" {
  if (status === "refunded") return "refunded";
  if (status === "refunded_needs_sync") return "approved";
  if (status === "processing") return "processing";
  return "requested";
}

export function CustomerAccount({
  storeName,
  onToast,
  onAuthenticated,
}: Props) {
  const [session, setSession] = useState(readCustomerSession);
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [registering, setRegistering] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [changingPassword, setChangingPassword] = useState(false);
  const [orders, setOrders] = useState<CustomerOrder[]>([]);
  const [busy, setBusy] = useState(false);
  const [loadingOrders, setLoadingOrders] = useState(false);
  const [ordersError, setOrdersError] = useState("");
  const [selectedOrder, setSelectedOrder] = useState<CustomerOrder | null>(
    null,
  );
  const [refundOrder, setRefundOrder] = useState<number | null>(null);
  const [profileDraft, setProfileDraft] = useState({
    first_name: "",
    last_name: "",
    location: "",
  });
  const [savingProfile, setSavingProfile] = useState(false);
  const [clockNow, setClockNow] = useState(() => Date.now());

                                                                                  
  useEffect(() => {
    const interval = window.setInterval(() => setClockNow(Date.now()), 1000);
    return () => window.clearInterval(interval);
  }, []);

  const loadOrders = useCallback(
    async (token: string) => {
      setLoadingOrders(true);
      setOrdersError("");
      try {
        const result = await getCustomerOrders(token);
        setOrders(result);
      } catch (error) {
        const message = getApiError(error);
        setOrdersError(message);
                                                                              
                                                                                     
                                                                          
        onToast(`No pudimos cargar el historial: ${message}`, "error");
      } finally {
        setLoadingOrders(false);
      }
    },
    [onToast],
  );

  useEffect(() => {
    if (session?.token) void loadOrders(session.token);
  }, [session?.token, loadOrders]);
  useEffect(() => {
    if (!session) return;
    const remaining = Math.max(0, session.expiresAt - Date.now());
    const timer = window.setTimeout(() => {
      clearCustomerSession();
      setSession(null);
      setOrders([]);
      setOrdersError("");
      onToast(
        "Tu sesión venció después de 10 minutos. Ingresá nuevamente.",
        "error",
      );
    }, remaining);
    return () => window.clearTimeout(timer);
  }, [session?.expiresAt, onToast]);

  const submit = async () => {
    setBusy(true);
    try {
      const normalizedPhone = phone.replace(/\D/g, "");
      const result = registering
        ? await registerCustomer({ phone: normalizedPhone, password, first_name: firstName.trim(), last_name: lastName.trim() })
        : await accessCustomer({ phone: normalizedPhone, password });
      if (!result.token)
        throw new Error("El servidor no devolvió el token de acceso.");
      const profile: CustomerProfile = {
        first_name: result.first_name || "",
        last_name: result.last_name || "",
        phone: result.phone || normalizedPhone,
        location: result.location || "",
      };
      const next = saveCustomerSession(
        result.token,
        profile,
        result.expires_in,
      );
      setSession(next);
      onAuthenticated?.(profile);
      onToast(result.legacy_history_reset
        ? "Cuenta protegida con contraseña. Los pedidos anteriores no verificados no se asociaron a esta cuenta."
        : registering ? "Cuenta creada. La sesión vence en 10 minutos." : "Sesión iniciada. La sesión vence en 10 minutos.", "success");
    } catch (error) {
      onToast(getApiError(error), "error");
    } finally {
      setBusy(false);
    }
  };

  const logout = () => {
    clearCustomerSession();
    setSession(null);
    setOrders([]);
    setOrdersError("");
    setPhone("");
    onToast("Cerraste sesión.", "success");
  };

  const deleteAccount = async () => {
    if (!session || !window.confirm("¿Eliminar tu cuenta del Store? Tus pedidos anteriores se conservarán en el historial del comercio, pero se desvincularán de tu cuenta. Esta acción no se puede deshacer.")) return;
    setBusy(true);
    try {
      await deleteCustomerAccount(session.token);
      clearCustomerSession();
      setSession(null);
      setOrders([]);
      setOrdersError("");
      onToast("Tu cuenta fue eliminada. Los pedidos se conservaron en el historial del comercio.", "success");
    } catch (error) {
      onToast(getApiError(error), "error");
    } finally {
      setBusy(false);
    }
  };

  const submitPasswordChange = async () => {
    if (!session) return;
    if (newPassword.length < 12) {
      onToast("La nueva contraseña debe tener al menos 12 caracteres.", "error");
      return;
    }
    if (newPassword !== confirmPassword) {
      onToast("Las contraseñas nuevas no coinciden.", "error");
      return;
    }
    setChangingPassword(true);
    try {
      await changeCustomerPassword(session.token, {
        current_password: currentPassword,
        new_password: newPassword,
      });
      clearCustomerSession();
      setSession(null);
      setOrders([]);
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      onToast("Contraseña actualizada. Iniciá sesión nuevamente.", "success");
    } catch (error) {
      onToast(getApiError(error), "error");
    } finally {
      setChangingPassword(false);
    }
  };

  const submitRefund = async (order: CustomerOrder) => {
    if (!session || refundOrder !== null) return;
    setRefundOrder(order.order_number);
    try {
      await requestCustomerOrderRefund(session.token, order.order_number);
      onToast(
        `La solicitud de reembolso del pedido #${order.order_number} fue enviada al comercio.`,
        "success",
      );
      await loadOrders(session.token);
    } catch (error) {
      onToast(getApiError(error), "error");
    } finally {
      setRefundOrder(null);
    }
  };

  const profile = session?.customer;
  useEffect(() => {
    if (profile)
      setProfileDraft({
        first_name: profile.first_name || "",
        last_name: profile.last_name || "",
        location: profile.location || "",
      });
  }, [
    profile?.first_name,
    profile?.last_name,
    profile?.location,
    profile?.phone,
  ]);
  const profileChanged =
    Boolean(profile) &&
    (profileDraft.first_name !== (profile?.first_name || "") ||
      profileDraft.last_name !== (profile?.last_name || "") ||
      profileDraft.location !== (profile?.location || ""));
  const saveProfile = async () => {
    if (!session || !profileChanged) return;
    setSavingProfile(true);
    try {
      const updated = await updateCustomerMe(session.token, profileDraft);
      const normalized: CustomerProfile = {
        first_name: updated.first_name || profileDraft.first_name,
        last_name: updated.last_name || profileDraft.last_name,
        phone: updated.phone || session.customer.phone,
        location: updated.location || "",
      };
      const remainingSeconds = Math.max(
        1,
        Math.floor((session.expiresAt - Date.now()) / 1000),
      );
      const refreshed = saveCustomerSession(
        session.token,
        normalized,
        remainingSeconds,
      );
      setSession(refreshed);
      onAuthenticated?.(normalized);
      onToast("Tus datos se actualizaron correctamente.", "success");
    } catch (error) {
      onToast(getApiError(error), "error");
    } finally {
      setSavingProfile(false);
    }
  };
  return (
    <AccountPage>
      <AccountHeading>
        <span>MI CUENTA</span>
        <h1>Tu espacio en {storeName}</h1>
        <p>Consultá tus datos y revisá el estado de tus pedidos.</p>
      </AccountHeading>
      {!session ? (
        <LoginPanel>
          <div className="login-icon">
            <UserCircleIcon size={34} weight="duotone" />
          </div>
          <h2>{registering ? "Crear una cuenta" : "Iniciar sesión"}</h2>
          <p>
            Usá tu teléfono y una contraseña para proteger los datos de tu cuenta.
          </p>
          <LoginField>
            {" "}
            Número de teléfono
            <input
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              autoComplete="tel"
              inputMode="tel"
              placeholder="Ej. +54 9 351 123 4567"
              maxLength={30}
              onKeyDown={(event) => {
                if (
                  event.key === "Enter" &&
                  phone.replace(/\D/g, "").length >= 8
                )
                  void submit();
              }}
            />
          </LoginField>
          {registering && <>
            <LoginField>Nombre<input value={firstName} onChange={(event) => setFirstName(event.target.value)} autoComplete="given-name" maxLength={80} /></LoginField>
            <LoginField>Apellido<input value={lastName} onChange={(event) => setLastName(event.target.value)} autoComplete="family-name" maxLength={80} /></LoginField>
          </>}
          <LoginField>Contraseña<input type="password" value={password} onChange={(event) => setPassword(event.target.value)} autoComplete={registering ? "new-password" : "current-password"} minLength={12} maxLength={128} /></LoginField>
          <LoginButton
            type="button"
            disabled={busy || phone.replace(/\D/g, "").length < 8 || password.length < 12 || (registering && (!firstName.trim() || !lastName.trim()))}
            onClick={() => void submit()}
          >
            {busy ? "Procesando…" : registering ? "Crear cuenta" : "Ingresar"}
          </LoginButton>
          <small>
            Usamos contraseña protegida en el Backend. No se envían códigos SMS ni se usa un servicio externo.
          </small>
          <button type="button" onClick={() => setRegistering((value) => !value)} style={{ marginTop: 12, border: 0, background: "transparent", color: "var(--app-primary)", fontWeight: 800, cursor: "pointer" }}>{registering ? "Ya tengo cuenta: iniciar sesión" : "Crear una cuenta nueva"}</button>
        </LoginPanel>
      ) : (
        <AccountGrid>
          <ProfileCard>
            <ProfileAvatar>
              <UserCircleIcon size={42} weight="duotone" />
            </ProfileAvatar>
            <span className="eyebrow">DATOS DEL CLIENTE</span>
            <h2>
              {[profile?.first_name, profile?.last_name]
                .filter(Boolean)
                .join(" ") || "Cliente"}
            </h2>
            <ProfileEditFields>
              <label>
                Teléfono
                <input value={profile?.phone || ""} disabled readOnly />
                <span className="hint">
                  El teléfono identifica la cuenta y no se puede modificar desde
                  el Store.
                </span>
              </label>
              <label>
                Nombre
                <input
                  value={profileDraft.first_name}
                  onChange={(event) =>
                    setProfileDraft((current) => ({
                      ...current,
                      first_name: event.target.value,
                    }))
                  }
                  maxLength={80}
                  placeholder="Tu nombre"
                />
              </label>
              <label>
                Apellido
                <input
                  value={profileDraft.last_name}
                  onChange={(event) =>
                    setProfileDraft((current) => ({
                      ...current,
                      last_name: event.target.value,
                    }))
                  }
                  maxLength={80}
                  placeholder="Tu apellido"
                />
              </label>
              <label>
                Dirección
                <input
                  value={profileDraft.location}
                  onChange={(event) =>
                    setProfileDraft((current) => ({
                      ...current,
                      location: event.target.value,
                    }))
                  }
                  maxLength={300}
                  placeholder="Tu dirección (opcional)"
                />
              </label>
            </ProfileEditFields>
            {profileChanged && (
              <SaveProfileButton
                type="button"
                onClick={() => void saveProfile()}
                disabled={savingProfile}
              >
                <CheckIcon size={17} />
                {savingProfile ? "Guardando datos…" : "Guardar datos"}
              </SaveProfileButton>
            )}
            <span className="eyebrow">SEGURIDAD</span>
            <LoginField>
              Contraseña actual
              <input type="password" autoComplete="current-password" minLength={12} maxLength={128} value={currentPassword} onChange={(event) => setCurrentPassword(event.target.value)} />
            </LoginField>
            <LoginField>
              Nueva contraseña
              <input type="password" autoComplete="new-password" minLength={12} maxLength={128} value={newPassword} onChange={(event) => setNewPassword(event.target.value)} />
            </LoginField>
            <LoginField>
              Repetir contraseña
              <input type="password" autoComplete="new-password" minLength={12} maxLength={128} value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} />
            </LoginField>
            <SaveProfileButton type="button" onClick={() => void submitPasswordChange()} disabled={changingPassword || !currentPassword || newPassword.length < 12 || newPassword !== confirmPassword}>
              {changingPassword ? "Actualizando…" : "Cambiar contraseña"}
            </SaveProfileButton>
            <p className="profile-note">
              Tus compras se asocian al número de teléfono de esta cuenta.
            </p>
            <NotificationsOptIn />
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 12 }}>
              <Logout type="button" onClick={logout}>
                <SignOutIcon size={18} /> Cerrar sesión
              </Logout>
              <button type="button" onClick={() => void deleteAccount()} disabled={busy} style={{ border: "1px solid #a6382f", borderRadius: 10, padding: "10px 14px", background: "transparent", color: "#a6382f", fontWeight: 800, cursor: busy ? "wait" : "pointer" }}>
                {busy ? "Procesando…" : "Eliminar cuenta"}
              </button>
            </div>
          </ProfileCard>
          <OrdersPanel>
            <OrdersHeader>
              <div>
                <span>ACTIVIDAD</span>
                <h2>Mis pedidos</h2>
                <p>
                  Consultá el pago, la preparación y el detalle de cada compra.
                </p>
              </div>
              <button
                type="button"
                onClick={() => session && void loadOrders(session.token)}
                disabled={loadingOrders}
              >
                <ArrowsClockwiseIcon
                  className={loadingOrders ? "spin" : ""}
                  size={18}
                />{" "}
                Actualizar
              </button>
            </OrdersHeader>
            {loadingOrders && orders.length === 0 ? (
              <EmptyOrders>
                <ArrowsClockwiseIcon className="spin" size={28} />
                <strong>Cargando tus pedidos…</strong>
              </EmptyOrders>
            ) : ordersError && orders.length === 0 ? (
              <EmptyOrders>
                <WarningCircleIcon size={30} />
                <strong>No pudimos cargar tu historial</strong>
                <span>{ordersError}</span>
                <button
                  type="button"
                  onClick={() => session && void loadOrders(session.token)}
                >
                  Reintentar
                </button>
              </EmptyOrders>
            ) : orders.length === 0 ? (
              <EmptyOrders>
                <ReceiptIcon size={30} />
                <strong>Todavía no tenés pedidos</strong>
                <span>
                  Cuando realices una compra con este teléfono, aparecerá acá.
                </span>
              </EmptyOrders>
            ) : (
              <OrderCards>
                {orders.map((order) => {
                  const canRequestRefund =
                    order.payment_status === "approved" &&
                    order.status !== "delivered" &&
                    !order.refund_status;
                  const isAwaitingPayment =
                    order.payment_status === "pending" &&
                    Boolean(order.checkout_url);
                  const paymentRemaining = isAwaitingPayment
                    ? paymentTimeLeft(order.payment_expires_at, clockNow)
                    : null;
                  const paymentExpired =
                    isAwaitingPayment &&
                    paymentRemaining !== null &&
                    paymentRemaining <= 0;
                  return (
                    <OrderMiniCard key={order.order_number}>
                      <OrderCardOpenButton
                        type="button"
                        onClick={() => setSelectedOrder(order)}
                      >
                        <OrderMiniTop>
                          <div>
                            <span className="order-number">
                              PEDIDO #{order.order_number}
                            </span>
                            <strong>{money(order.total)}</strong>
                          </div>
                          <span className="date">
                            {new Date(order.created_at).toLocaleString(
                              "es-AR",
                              { dateStyle: "medium", timeStyle: "short" },
                            )}
                          </span>
                        </OrderMiniTop>
                        <OrderBadges>
                          <Badge
                            $kind={
                              order.payment_status === "approved"
                                ? "success"
                                : order.payment_status === "refunded"
                                  ? "muted"
                                  : "warning"
                            }
                          >
                            <CreditCardIcon size={14} />
                            {paymentLabel(order.payment_status)}
                          </Badge>
                          <Badge $kind="neutral">
                            {orderStatusLabel(order.status)}
                          </Badge>
                        </OrderBadges>
                        <OrderMiniMeta>
                          <span>
                            <CreditCardIcon size={15} />
                            {order.payment_method ||
                              (order.payment_provider === "mercadopago"
                                ? "Mercado Pago"
                                : "Medio de pago pendiente")}
                          </span>
                          <span>
                            <ClockIcon size={15} />
                            {order.fulfillment === "delivery"
                              ? "Envío"
                              : "Retiro"}
                          </span>
                        </OrderMiniMeta>
                        <span className="open-detail">
                          Ver detalle del pedido →
                        </span>
                      </OrderCardOpenButton>
                      {isAwaitingPayment && paymentRemaining !== null && (
                        <PaymentCountdown
                          $expired={paymentExpired}
                          $urgent={
                            !paymentExpired && paymentRemaining <= 5 * 60 * 1000
                          }
                        >
                          <ClockIcon size={16} />
                          <span>
                            {paymentExpired ? (
                              "El plazo para abonar finalizó"
                            ) : (
                              <>
                                Tiempo para abonar{" "}
                                <strong>
                                  {formatPaymentCountdown(paymentRemaining)}
                                </strong>
                              </>
                            )}
                          </span>
                        </PaymentCountdown>
                      )}
                      {isAwaitingPayment && !paymentExpired && (
                        <PayNowButton
                          type="button"
                          onClick={() =>
                            window.location.assign(order.checkout_url!)
                          }
                        >
                          Abonar ahora
                        </PayNowButton>
                      )}
                      {canRequestRefund && (
                        <CardRefundButton
                          type="button"
                          disabled={refundOrder !== null}
                          onClick={() => void submitRefund(order)}
                        >
                          {refundOrder === order.order_number
                            ? "Enviando solicitud…"
                            : "Solicitar reembolso"}
                        </CardRefundButton>
                      )}
                      {order.status === "delivered" && (
                        <span className="open-detail">
                          Pedido entregado · reembolso no disponible desde la
                          tienda
                        </span>
                      )}
                      {order.refund_status && (
                        <RefundStatus $kind={refundKind(order.refund_status)}>
                          <CheckIcon size={15} />
                          {refundLabel(order.refund_status)}
                        </RefundStatus>
                      )}
                    </OrderMiniCard>
                  );
                })}
              </OrderCards>
            )}
          </OrdersPanel>
        </AccountGrid>
      )}
      {selectedOrder && (
        <DetailShade
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelectedOrder(null);
          }}
        >
          <DetailModal
            role="dialog"
            aria-modal="true"
            aria-labelledby="order-detail-title"
          >
            <DetailHeader>
              <div>
                <span>DETALLE DE COMPRA</span>
                <h2 id="order-detail-title">
                  Pedido #{selectedOrder.order_number}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedOrder(null)}
                aria-label="Cerrar"
              >
                <XIcon size={21} />
              </button>
            </DetailHeader>
            <DetailContent>
              <DetailGrid>
                <DetailBlock>
                  <span>Fecha y horario</span>
                  <strong>
                    {new Date(selectedOrder.created_at).toLocaleString(
                      "es-AR",
                      { dateStyle: "full", timeStyle: "short" },
                    )}
                  </strong>
                </DetailBlock>
                <DetailBlock>
                  <span>Tipo de pago</span>
                  <strong>
                    {selectedOrder.payment_method ||
                      (selectedOrder.payment_provider === "mercadopago"
                        ? "Mercado Pago"
                        : "No informado")}
                  </strong>
                </DetailBlock>
                <DetailBlock>
                  <span>Estado del pago</span>
                  <strong>{paymentLabel(selectedOrder.payment_status)}</strong>
                </DetailBlock>
                <DetailBlock>
                  <span>Estado del pedido</span>
                  <strong>{orderStatusLabel(selectedOrder.status)}</strong>
                </DetailBlock>
                <DetailBlock>
                  <span>Modalidad</span>
                  <strong>{fulfillmentLabel(selectedOrder.fulfillment)}</strong>
                </DetailBlock>
                {selectedOrder.address && (
                  <DetailBlock>
                    <span>Dirección de entrega</span>
                    <strong>{selectedOrder.address}</strong>
                  </DetailBlock>
                )}
                {selectedOrder.pickup_time && (
                  <DetailBlock>
                    <span>Horario solicitado</span>
                    <strong>{selectedOrder.pickup_time}</strong>
                  </DetailBlock>
                )}
              </DetailGrid>
              <h3>
                <BasketIcon size={19} /> Productos
              </h3>
              <DetailItems>
                {selectedOrder.items.map((item, index) => (
                  <DetailItem key={`${selectedOrder.order_number}-${index}`}>
                    <div>
                      <strong>
                        {item.quantity} × {item.name}
                      </strong>
                      {item.garnish && <span>Guarnición: {item.garnish}</span>}
                      {item.removed_ingredients?.length ? (
                        <span>Sin: {item.removed_ingredients.join(", ")}</span>
                      ) : null}
                      {item.note && <span>Nota: {item.note}</span>}
                    </div>
                    <b>
                      {money(
                        item.line_total ??
                          (item.unit_price ?? 0) * item.quantity,
                      )}
                    </b>
                  </DetailItem>
                ))}
              </DetailItems>
              {selectedOrder.note && (
                <DetailBlock>
                  <span>Comentarios del pedido</span>
                  <strong>{selectedOrder.note}</strong>
                </DetailBlock>
              )}
              {selectedOrder.applied_promotions?.length ? (
                <DetailBlock>
                  <span>Promociones aplicadas</span>
                  <strong>
                    {selectedOrder.applied_promotions
                      .map((item) => item.name)
                      .join(", ")}
                  </strong>
                </DetailBlock>
              ) : null}
              <div className="total">
                <span>Total</span>
                <strong>{money(selectedOrder.total)}</strong>
              </div>
              {selectedOrder.payment_status === "pending" &&
                selectedOrder.checkout_url &&
                (() => {
                  const remaining = paymentTimeLeft(
                    selectedOrder.payment_expires_at,
                    clockNow,
                  );
                  const expired = remaining !== null && remaining <= 0;
                  return (
                    <>
                      {remaining !== null && (
                        <PaymentCountdown
                          $expired={expired}
                          $urgent={!expired && remaining <= 5 * 60 * 1000}
                        >
                          <ClockIcon size={16} />
                          <span>
                            {expired ? (
                              "El plazo para abonar finalizó"
                            ) : (
                              <>
                                Tiempo para abonar{" "}
                                <strong>
                                  {formatPaymentCountdown(remaining)}
                                </strong>
                              </>
                            )}
                          </span>
                        </PaymentCountdown>
                      )}
                      {!expired && (
                        <PayNowButton
                          type="button"
                          onClick={() =>
                            window.location.assign(selectedOrder.checkout_url!)
                          }
                        >
                          Abonar ahora en Mercado Pago
                        </PayNowButton>
                      )}
                    </>
                  );
                })()}
              {selectedOrder.refund_status && (
                <RefundStatus $kind={refundKind(selectedOrder.refund_status)}>
                  <CheckIcon size={16} />
                  {refundLabel(selectedOrder.refund_status)}
                </RefundStatus>
              )}
            </DetailContent>
          </DetailModal>
        </DetailShade>
      )}
    </AccountPage>
  );
}

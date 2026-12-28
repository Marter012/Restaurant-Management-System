import { useEffect, useMemo, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import SearchInput from "../../components/SearchInput/SearchInput.tsx";

import {
  DotsThreeIcon,
  EyeIcon,
  PrinterIcon,
  PlusIcon,
  StackIcon,
  ReceiptIcon,
  ClockIcon,
  CheckCircleIcon,
  XCircleIcon,
  CalendarBlankIcon,
  PencilSimpleIcon,
  TrashIcon,
} from "@phosphor-icons/react";

import ListTable from "../../components/Tables/ListTable.tsx";
import ModalForm from "../../components/ModalForm/ModalForm.tsx";

import type { AppDispatch, RootState } from "../../store/store.ts";
import { setOrders } from "../../store/slices/orderSlice.ts";
import { updateOrderAPI } from "../../services/orderService.ts";
import { getCashMovementsAPI } from "../../services/cashMovementService.ts";
import { setCashMovements } from "../../store/slices/cashMovementSlice.ts";
import { useAlert } from "../context/AlertContext.tsx";
import type { IOrder } from "../../interfaces/Order.ts";

import {
  ContainerManageOrders,
  EmptyMessage,
  OrdersTableRow,
  OrderActionsMenu,
} from "./ManageOrderStyles.ts";

import { getDateOnly } from "../Utils/Formats.tsx";

import usePrintAgent from "../../hooks/usePrintOrder.ts";
import { buildOrderTicket } from "../Tickets/OrderTicket.ts";

import ModalPrintFalse from "../ModalPrintFalse/ModalPrintFalse.tsx";

import ModalOrderEdit from "../Modals/ModalOrder/ModalOrderEdit.tsx";
import ModalOrderOptions from "../Modals/ModalOrder/ModalOrderOptions.tsx";
import ModalOrderCancel from "../Modals/ModalOrder/ModalOrderCancel.tsx";
import { getAxiosErrorMessage } from "../Utils/ErrorAxios.tsx";
import { ActionButton } from "../Utils/ButtonStyles.ts";
import { OrderModalActionButton } from "../Modals/ModalOrder/ModalOrderOptionsStyles.ts";

interface ManageOrderProps {
  orderIdToEdit?: string;
  onCreateOrder?: () => void;
  onAddAdditionalOrder?: (order: IOrder) => void;
  readOnly?: boolean;
}

type PaymentFilter =
  | "all"
  | "paid"
  | "pending"
  | "partially_paid"
  | "cancelled";

type OrderStateFilter = "all" | "active" | "cancelled";
type QuickFilter = "all" | "pending" | "active" | "cancelled";

const headers = [
  "N.º",
  "Cliente",
  "Productos",
  "Total",
  "Pago",
  "Estado",
  "Acciones",
];

const normalizeSearch = (value: unknown): string => {
  if (value === null || value === undefined) return "";

  return String(value)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("es")
    .trim();
};

const normalizeDigits = (value: unknown): string => {
  return String(value ?? "").replace(/\D/g, "");
};

const ManageOrder = ({
  orderIdToEdit,
  onCreateOrder,
  onAddAdditionalOrder,
  readOnly = false,
}: ManageOrderProps) => {
  const dispatch = useDispatch<AppDispatch>();
  const orders = useSelector((state: RootState) => state.orders.orders);
  const { showAlert } = useAlert();

  const cashRegisters = useSelector(
    (state: RootState) => state.cashRegister.cashRegister,
  );

  const selectedDay = useSelector((state: RootState) => state.daySelected.day);

  const selectedShift = useSelector(
    (state: RootState) => state.daySelected.shift,
  );

  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"options" | "edit" | "cancel">(
    "options",
  );
  const [menuOrderId, setMenuOrderId] = useState<string | null>(null);
  const [orderMenuPosition, setOrderMenuPosition] = useState({
    top: 0,
    left: 0,
  });
  const [selectedOrder, setSelectedOrder] = useState<IOrder | null>(null);
  const actionsMenuRef = useRef<HTMLDivElement>(null);
  const [search, setSearch] = useState("");

  const [statusFilter, setStatusFilter] = useState<PaymentFilter>("all");
  const [orderStateFilter, setOrderStateFilter] =
    useState<OrderStateFilter>("all");
  const [quickFilter, setQuickFilter] = useState<QuickFilter>("all");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const selectedCashRegister = useMemo(
    () =>
      cashRegisters.find((cashRegister) => {
        const cashDate = cashRegister.date
          ? getDateOnly(cashRegister.date)
          : getDateOnly(cashRegister.opened_at);

        return cashDate === selectedDay && cashRegister.shift === selectedShift;
      }),
    [cashRegisters, selectedDay, selectedShift],
  );

  const { printTicket, showPrinterModal, setShowPrinterModal } =
    usePrintAgent();

  const handlePrint = async (order: IOrder) => {
    await printTicket(buildOrderTicket(order));
  };

  const canModifyOrder = (order: IOrder) =>
    !readOnly &&
    selectedCashRegister?.status_cash_register === "open" &&
    String(order.cash_register_id) === String(selectedCashRegister.id);

  const canCancelOrder = (order: IOrder) =>
    canModifyOrder(order) &&
    order.status_payment !== "cancelled" &&
    order.status &&
    (order.source !== "online" ||
      Boolean(
        (order as IOrder & { online_refund_confirmed?: boolean })
          .online_refund_confirmed,
      ));

  const handleOpenOrder = (order: IOrder) => {
    setSelectedOrder(order);
    setMenuOrderId(null);
    setModalMode("options");
    setModalOpen(true);
  };

  const handleEdit = (order: IOrder) => {
    if (!canModifyOrder(order)) return;

    setSelectedOrder(order);
    setMenuOrderId(null);
    setModalMode("edit");
    setModalOpen(true);
  };

  const handleClose = () => {
    setModalOpen(false);
    setSelectedOrder(null);
    setMenuOrderId(null);
    setModalMode("options");
    setIsSubmitting(false);
  };

  const handleEditAction = () => {
    if (!selectedOrder || !canModifyOrder(selectedOrder)) return;

    setModalMode("edit");
  };

  useEffect(() => {
    if (!menuOrderId) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (!actionsMenuRef.current?.contains(event.target as Node)) {
        setMenuOrderId(null);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOrderId(null);
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOrderId]);

  const handleCancelOrder = async () => {
    if (!selectedOrder || !canModifyOrder(selectedOrder) || isSubmitting)
      return;

    setIsSubmitting(true);
    const ordersToCancel = selectedOrder.parent_order_id
      ? [selectedOrder]
      : orders.filter(
          (order) =>
            order.id === selectedOrder.id ||
            order.parent_order_id === selectedOrder.id,
        );

    try {
      const updatedOrders = [...orders];
      for (const orderToCancel of ordersToCancel) {
        if (
          orderToCancel.status_payment === "cancelled" &&
          !orderToCancel.status
        )
          continue;
        const updated = await updateOrderAPI(orderToCancel.id, {
          status_payment: "cancelled",
          status: false,
        });
        const index = updatedOrders.findIndex((item) => item.id === updated.id);
        if (index >= 0) updatedOrders[index] = updated;
        dispatch(setOrders([...updatedOrders]));
      }

      try {
        dispatch(setCashMovements(await getCashMovementsAPI()));
      } catch (movementError) {
        console.error(
          "No se pudieron actualizar los movimientos de caja:",
          movementError,
        );
      }
      showAlert("La comanda fue cancelada y anulada correctamente.", "success");
      handleClose();
    } catch (error) {
      const message = getAxiosErrorMessage(
        error,
        "No se pudo cancelar la comanda.",
      );
      showAlert(
        typeof message === "string"
          ? message
          : "No se pudo cancelar la comanda.",
        "error",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    if (!orderIdToEdit) return;

    const order = orders.find(
      (item) => String(item.id) === String(orderIdToEdit),
    );

    if (order) {
      setSelectedOrder(order);
      setModalMode(canModifyOrder(order) ? "edit" : "options");
      setModalOpen(true);
    }
  }, [orderIdToEdit, orders, readOnly, selectedCashRegister]);

  const allOrders = useMemo(
    () =>
      selectedCashRegister
        ? orders.filter(
            (order) => order.cash_register_id === selectedCashRegister.id,
          )
        : [],
    [orders, selectedCashRegister],
  );

  const paymentLabel = (order: IOrder) => {
    const labels: Record<string, string> = {
      cash: "Efectivo",
      transfer: "Transferencia",
      qr: "QR",
      debit: "Débito",
      debit_card: "Débito",
      mercado_pago: "Mercado Pago",
      pending: "Pendiente",
    };

    const payments = order.payments?.length
      ? order.payments
      : [
          {
            method_payment: order.method_payment,
            amount: order.total_price,
          },
        ];

    if (payments.length > 2) {
      return "Más de 2 pagos";
    }
    return [
      ...new Set(
        payments.map(
          (payment) => labels[payment.method_payment] ?? payment.method_payment,
        ),
      ),
    ].join(" + ");
  };

  const paymentStatusLabel = (order: IOrder) => {
    switch (order.status_payment) {
      case "paid":
        return "Pagada";

      case "pending":
        return "Pendiente";

      case "partially_paid":
        return "Parcial";

      case "cancelled":
        return "Cancelada";

      default:
        return "Sin estado";
    }
  };

  const paymentStatusClass = (order: IOrder) => {
    switch (order.status_payment) {
      case "paid":
        return "paid";

      case "pending":
        return "pending";

      case "partially_paid":
        return "partially_paid";

      case "cancelled":
        return "cancelled";

      default:
        return "unknown";
    }
  };

  const orderStateLabel = (order: IOrder) =>
    !order.status || order.status_payment === "cancelled" ? "Cancelada" : "Activa";

  const orderStateClass = (order: IOrder) =>
    !order.status || order.status_payment === "cancelled" ? "cancelled" : "active";

  const summary = useMemo(
    () => ({
      total: allOrders.length,
      pending: allOrders.filter(
        (order) =>
          order.status &&
          (order.status_payment === "pending" ||
            order.status_payment === "partially_paid"),
      ).length,
      active: allOrders.filter(
        (order) => order.status && order.status_payment !== "cancelled",
      ).length,
      cancelled: allOrders.filter(
        (order) => !order.status || order.status_payment === "cancelled",
      ).length,
    }),
    [allOrders],
  );

  const selectedDayLabel = useMemo(() => {
    if (!selectedDay) return "Fecha de caja";
    const parsedDate = new Date(`${selectedDay}T00:00:00`);
    if (Number.isNaN(parsedDate.getTime())) return String(selectedDay);
    return new Intl.DateTimeFormat("es-AR", {
      day: "2-digit",
      month: "short",
    }).format(parsedDate).replace(".", "");
  }, [selectedDay]);

  const money = (value: number) =>
    new Intl.NumberFormat("es-AR", {
      style: "currency",
      currency: "ARS",
      maximumFractionDigits: 0,
    }).format(Number(value) || 0);

  const orderMatchesSearch = (order: IOrder, searchTerm: string) => {
    const term = normalizeSearch(searchTerm);

    if (!term) return true;

    const digitsTerm = normalizeDigits(term);
    const orderNumber = String(order.order_number ?? "");
    const paddedOrderNumber = orderNumber.padStart(4, "0");
    const additionalNumber = order.additional_number
      ? String(order.additional_number).padStart(2, "0")
      : "";
    const fullOrderNumber = additionalNumber
      ? `${paddedOrderNumber}.${additionalNumber}`
      : paddedOrderNumber;

    const numberMatches =
      normalizeSearch(orderNumber).includes(term) ||
      normalizeSearch(paddedOrderNumber).includes(term) ||
      normalizeSearch(fullOrderNumber).includes(term) ||
      (digitsTerm.length > 0 &&
        normalizeDigits(fullOrderNumber).includes(digitsTerm));
    const customerMatches = normalizeSearch(order.customer_name).includes(term);
    const statusLabels: Record<string, string> = {
      paid: "pagada pagado pagadas pagados",
      pending: "pendiente pendientes",
      partially_paid: "parcial parcialmente parcialmente pagada pago parcial",
      cancelled: "cancelada cancelado canceladas cancelados",
    };

    const statusMatches = normalizeSearch(
      `${order.status_payment ?? ""} ${
        statusLabels[order.status_payment] ?? ""
      } ${paymentStatusLabel(order)}`,
    ).includes(term);
    const paymentMethodMatches = normalizeSearch(
      `${paymentLabel(order)} ${order.method_payment ?? ""}`,
    ).includes(term);
    const total = Number(order.total_price) || 0;

    const formattedTotal = money(total);

    const totalMatches =
      normalizeSearch(String(total)).includes(term) ||
      normalizeSearch(formattedTotal).includes(term) ||
      (digitsTerm.length > 0 && normalizeDigits(total).includes(digitsTerm));
    const paymentsMatches = (order.payments ?? []).some((payment) => {
      const amount = Number(payment.amount) || 0;

      return (
        normalizeSearch(String(amount)).includes(term) ||
        normalizeSearch(money(amount)).includes(term) ||
        (digitsTerm.length > 0 && normalizeDigits(amount).includes(digitsTerm))
      );
    });
    const productsMatches = order.items?.some((item) =>
      normalizeSearch(
        `${item.name ?? ""} ${item.quantity ?? ""} ${item.subtotal ?? ""}`,
      ).includes(term),
    );
    const orderStatusMatches = normalizeSearch(
      order.status ? "activa activa" : "inactiva inactivo",
    ).includes(term);

    return (
      numberMatches ||
      customerMatches ||
      statusMatches ||
      paymentMethodMatches ||
      totalMatches ||
      paymentsMatches ||
      productsMatches ||
      orderStatusMatches
    );
  };

  const applyQuickFilter = (filter: QuickFilter) => {
    setQuickFilter(filter);
    setStatusFilter("all");
    setOrderStateFilter("all");
  };

  const visibleOrders = useMemo(() => {
    return allOrders
      .filter((order) => {
        const matchesSearch = orderMatchesSearch(order, search);

        const matchesPayment =
          statusFilter === "all" || order.status_payment === statusFilter;
        const isCancelled = !order.status || order.status_payment === "cancelled";
        const matchesOrderState =
          orderStateFilter === "all" ||
          (orderStateFilter === "active" && !isCancelled) ||
          (orderStateFilter === "cancelled" && isCancelled);
        const matchesQuickFilter =
          quickFilter === "all" ||
          (quickFilter === "pending" &&
            order.status &&
            (order.status_payment === "pending" ||
              order.status_payment === "partially_paid")) ||
          (quickFilter === "active" && !isCancelled) ||
          (quickFilter === "cancelled" && isCancelled);

        return matchesSearch && matchesPayment && matchesOrderState && matchesQuickFilter;
      })
      .sort(
        (a, b) =>
          new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
      );
  }, [allOrders, search, statusFilter, orderStateFilter, quickFilter]);

  return (
    <ContainerManageOrders>
      {!readOnly && onCreateOrder && (
        <div className="orders-topbar">
          <button
            className="create-order-button"
            type="button"
            onClick={onCreateOrder}
          >
            <PlusIcon />
            <span>Nueva comanda</span>
          </button>
        </div>
      )}

      <div className="orders-summary" aria-label="Resumen de comandas">
        <button
          type="button"
          className={`summary-card summary-all ${quickFilter === "all" ? "selected" : ""}`}
          aria-pressed={quickFilter === "all"}
          onClick={() => applyQuickFilter("all")}
        >
          <span className="summary-icon"><ReceiptIcon weight="regular" /></span>
          <span className="summary-copy"><span>Todas</span><strong>{summary.total}</strong></span>
        </button>
        <button
          type="button"
          className={`summary-card summary-pending ${quickFilter === "pending" ? "selected" : ""}`}
          aria-pressed={quickFilter === "pending"}
          onClick={() => applyQuickFilter("pending")}
        >
          <span className="summary-icon"><ClockIcon weight="regular" /></span>
          <span className="summary-copy"><span>Pendientes de pago</span><strong>{summary.pending}</strong></span>
        </button>
        <button
          type="button"
          className={`summary-card summary-active ${quickFilter === "active" ? "selected" : ""}`}
          aria-pressed={quickFilter === "active"}
          onClick={() => applyQuickFilter("active")}
        >
          <span className="summary-icon"><CheckCircleIcon weight="regular" /></span>
          <span className="summary-copy"><span>Activas</span><strong>{summary.active}</strong></span>
        </button>
        <button
          type="button"
          className={`summary-card summary-cancelled ${quickFilter === "cancelled" ? "selected" : ""}`}
          aria-pressed={quickFilter === "cancelled"}
          onClick={() => applyQuickFilter("cancelled")}
        >
          <span className="summary-icon"><XCircleIcon weight="regular" /></span>
          <span className="summary-copy"><span>Canceladas</span><strong>{summary.cancelled}</strong></span>
        </button>
      </div>

      <div className="orders-filters">
        <SearchInput
          className="orders-search"
          value={search}
          onChange={setSearch}
          placeholder="Buscar por N.º de comanda o cliente..."
          ariaLabel="Buscar por número de comanda o cliente"
        />

        <label className="select-filter payment-filter">
          <span>Estado de pago</span>
          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value as PaymentFilter)}
            aria-label="Filtrar por estado de pago"
          >
            <option value="all">Todos</option>
            <option value="paid">Pagadas</option>
            <option value="pending">Pendientes</option>
            <option value="partially_paid">Parcialmente pagadas</option>
            <option value="cancelled">Canceladas</option>
          </select>
        </label>

        <label className="select-filter order-state-filter">
          <span>Estado de comanda</span>
          <select
            value={orderStateFilter}
            onChange={(event) => setOrderStateFilter(event.target.value as OrderStateFilter)}
            aria-label="Filtrar por estado de comanda"
          >
            <option value="all">Todos</option>
            <option value="active">Activas</option>
            <option value="cancelled">Canceladas</option>
          </select>
        </label>

        <div className="orders-date" aria-label={`Fecha seleccionada: ${selectedDayLabel}`}>
          <CalendarBlankIcon weight="regular" />
          <span><small>Fecha</small><strong>{selectedDayLabel}</strong></span>
        </div>
      </div>

      <ListTable headers={headers} variant="orders">
        {visibleOrders.length === 0 ? (
          <EmptyMessage>
            No hay comandas para los filtros seleccionados.
          </EmptyMessage>
        ) : (
          visibleOrders.map((order) => {
            const productQuantity = (order.items ?? []).reduce(
              (sum, item) => sum + Number(item.quantity ?? 0),
              0,
            );

            const parentOrder = order.parent_order_id
              ? orders.find(
                  (candidate) => candidate.id === order.parent_order_id,
                )
              : null;

            const displayOrderNumber =
              parentOrder?.order_number ?? order.order_number;

            const orderCanBeModified = canModifyOrder(order);

            return (
              <OrdersTableRow
                key={order.id}
                $columns={headers.length}
                $online={order.source === "online"}
                onClick={() => handleOpenOrder(order)}
                role="button"
                tabIndex={0}
                aria-label={`Abrir comanda ${displayOrderNumber}`}
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    handleOpenOrder(order);
                  }
                }}
              >
                <span className="order-number">
                  #{String(displayOrderNumber).padStart(4, "0")}
                  {order.additional_number
                    ? `-${String(order.additional_number).padStart(2, "0")}`
                    : ""}
                </span>

                <span className="customer">
                  {order.customer_name || "Sin nombre"}
                  {order.source === "online" && (
                    <small className="online-origin">● ONLINE</small>
                  )}
                </span>

                <span className="product-count" title={`${productQuantity} unidades`}>
                  {productQuantity}
                </span>

                <strong className="total">{money(order.total_price)}</strong>

                <span
                  className={`payment-status ${paymentStatusClass(order)}`}
                  title={`Medio de pago: ${paymentLabel(order)}`}
                >
                  {paymentStatusLabel(order)}
                </span>

                <span className={`order-state ${orderStateClass(order)}`}>
                  <i aria-hidden="true" />
                  {orderStateLabel(order)}
                </span>

                <div className="actions">
                  <div
                    className="order-actions-menu-wrap"
                    ref={menuOrderId === order.id ? actionsMenuRef : null}
                  >
                    <ActionButton
                      type="button"
                      className="order-menu-trigger"
                      title="Acciones de comanda"
                      aria-label={`Acciones de comanda #${displayOrderNumber}`}
                      aria-haspopup="menu"
                      aria-expanded={menuOrderId === order.id}
                      onClick={(event) => {
                        event.stopPropagation();
                        if (menuOrderId === order.id) {
                          setMenuOrderId(null);
                          return;
                        }
                        const bounds = event.currentTarget.getBoundingClientRect();
                        setOrderMenuPosition({
                          top: Math.max(8, Math.min(window.innerHeight - 170, bounds.bottom + 6)),
                          left: Math.max(8, Math.min(window.innerWidth - 196, bounds.right - 188)),
                        });
                        setMenuOrderId(order.id);
                      }}
                    >
                      <DotsThreeIcon weight="bold" />
                    </ActionButton>

                    {menuOrderId === order.id && (
                      <OrderActionsMenu
                        role="menu"
                        aria-label={`Acciones de comanda #${displayOrderNumber}`}
                        $top={orderMenuPosition.top}
                        $left={orderMenuPosition.left}
                        onClick={(event) => event.stopPropagation()}
                      >
                        <button
                          type="button"
                          role="menuitem"
                          onClick={() => {
                            setMenuOrderId(null);
                            handleOpenOrder(order);
                          }}
                        >
                          <EyeIcon /> Ver comanda
                        </button>
                        {orderCanBeModified && (
                          <button
                            type="button"
                            role="menuitem"
                            onClick={() => {
                              setMenuOrderId(null);
                              handleEdit(order);
                            }}
                          >
                            <PencilSimpleIcon /> Editar comanda
                          </button>
                        )}
                        {canCancelOrder(order) && (
                          <button
                            type="button"
                            role="menuitem"
                            className="danger"
                            onClick={() => {
                              setMenuOrderId(null);
                              setSelectedOrder(order);
                              setModalMode("cancel");
                              setModalOpen(true);
                            }}
                          >
                            <TrashIcon /> Cancelar comanda
                          </button>
                        )}
                        {orderCanBeModified &&
                          !order.parent_order_id &&
                          onAddAdditionalOrder && (
                            <button
                              type="button"
                              role="menuitem"
                              onClick={() => {
                                setMenuOrderId(null);
                                onAddAdditionalOrder(order);
                              }}
                            >
                              <StackIcon /> Agregar adicional
                            </button>
                          )}
                      </OrderActionsMenu>
                    )}
                  </div>
                </div>
              </OrdersTableRow>
            );
          })
        )}
      </ListTable>

      <ModalPrintFalse show={showPrinterModal} setShow={setShowPrinterModal} />

      <ModalForm
        isOpen={modalOpen}
        title={
          modalMode === "edit"
            ? "Editar comanda"
            : modalMode === "cancel"
              ? "Cancelar comanda"
              : selectedOrder
                ? `Comanda #${String(selectedOrder.order_number).padStart(4, "0")}${
                    selectedOrder.additional_number
                      ? `.${String(selectedOrder.additional_number).padStart(2, "0")}`
                      : ""
                  }`
                : "Comanda"
        }
        description={
          (modalMode === "options" || modalMode === "edit") && selectedOrder?.created_at
            ? `Creada el ${new Date(selectedOrder.created_at).toLocaleString("es-AR", {
                day: "2-digit",
                month: "short",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              })}`
            : undefined
        }
        icon={modalMode === "options" || modalMode === "edit" ? <ReceiptIcon /> : undefined}
        onClose={handleClose}
        size={modalMode === "cancel" ? "compact" : "large"}
        showCancelButton={modalMode !== "options"}
        footerActions={
          modalMode === "options" && selectedOrder ? (
            <>
              {canCancelOrder(selectedOrder) ? (
                <OrderModalActionButton
                  type="button"
                  $variant="danger"
                  onClick={() => setModalMode("cancel")}
                >
                  <TrashIcon /> Cancelar comanda
                </OrderModalActionButton>
              ) : null}
              <OrderModalActionButton
                type="button"
                onClick={() => void handlePrint(selectedOrder)}
              >
                <PrinterIcon /> Imprimir
              </OrderModalActionButton>
              {canModifyOrder(selectedOrder) ? (
                <OrderModalActionButton type="button" onClick={handleEditAction}>
                  <PencilSimpleIcon /> Editar comanda
                </OrderModalActionButton>
              ) : null}
            </>
          ) : modalMode === "cancel" && selectedOrder && !readOnly ? (
            <ActionButton
              type="button"
              className="danger"
              disabled={isSubmitting}
              onClick={() => void handleCancelOrder()}
            >
              {isSubmitting ? "Cancelando..." : "Confirmar cancelación y anulación"}
            </ActionButton>
          ) : modalMode === "edit" && selectedOrder && !readOnly ? (
            <ActionButton
              key="save-order-button"
              type="submit"
              form="manage-order-form"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Guardando..." : "Guardar modificaciones"}
            </ActionButton>
          ) : undefined
        }
      >
        {modalMode === "options" ? (
          <ModalOrderOptions order={selectedOrder} />
        ) : modalMode === "cancel" && selectedOrder ? (
          <ModalOrderCancel
            order={selectedOrder}
            relatedOrdersCount={
              selectedOrder.parent_order_id
                ? 1
                : orders.filter(
                    (item) =>
                      item.id === selectedOrder.id ||
                      item.parent_order_id === selectedOrder.id,
                  ).length
            }
          />
        ) : (
          <ModalOrderEdit
            order={selectedOrder}
            onClose={handleClose}
            readOnly={readOnly}
            onSubmittingChange={setIsSubmitting}
          />
        )}
      </ModalForm>
    </ContainerManageOrders>
  );
};

export default ManageOrder;

import { useEffect, useState } from "react";
import { CashRegisterIcon } from "@phosphor-icons/react";
import {
  WarningIcon,
  CalendarBlankIcon,
  ClockIcon,
} from "@phosphor-icons/react";
import { useSelector, useDispatch } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";

import ManageOrder from "../../components/ManageOrder/ManageOrder.tsx";

import {
  CashMessage,
  CashMessageLink,
  ContainerOrder,
  CashBlockedActions,
  OrderNotice,
  OrderNoticeIcon,
  OrderNoticeContent,
  OrderNoticeDetails,
  OrderNoticeDetail,
} from "./OrdersStyles.ts";

import type { RootState, AppDispatch } from "../../store/store.ts";

import {
  selectDay,
  selectShift,
} from "../../store/slices/daySelectedSlice.ts";

import { getDateOnly, formatDate } from "../../components/Utils/Formats.tsx";

import PageHeader from "../../components/PageHeaders/PageHeaders.tsx";
import { ContainerPage } from "../PageStyles.ts";
import type { IOrder } from "../../interfaces/Order.ts";

import { StatusButton } from "../../components/Utils/ButtonStyles.ts";

const Orders = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const [showBlockedNotice, setShowBlockedNotice] = useState(false);
  const [showReadOnlyOrders, setShowReadOnlyOrders] = useState(false);

  const location = useLocation();
  const orderToEdit = location.state?.orderId as string | undefined;

  const { day, shift } = useSelector((state: RootState) => state.daySelected);

  const cashRegisters = useSelector(
    (state: RootState) => state.cashRegister.cashRegister,
  );

  const cashRegister = cashRegisters.find(
    (item) =>
      getDateOnly(item.date || item.opened_at) === day && item.shift === shift,
  );

  const anotherOpenCashRegister = cashRegisters.find((item) => {
    const cashDate = item.date
      ? getDateOnly(item.date)
      : getDateOnly(item.opened_at);

    return (
      item.status_cash_register === "open" &&
      (cashDate !== day || item.shift !== shift)
    );
  });

  const isSelectedCashOpen = cashRegister?.status_cash_register === "open";

  const isSelectedCashClosed = Boolean(cashRegister) && !isSelectedCashOpen;

  const isReadOnlyMode = showReadOnlyOrders;

  const canManageOrders = isSelectedCashOpen;

  const canViewOrders = isSelectedCashOpen || showReadOnlyOrders;

  const isCashBlocked = Boolean(anotherOpenCashRegister) && !isSelectedCashOpen;

  useEffect(() => {
    if (!isCashBlocked) {
      setShowBlockedNotice(false);
      return;
    }

    if (isCashBlocked && !showReadOnlyOrders) {
      setShowBlockedNotice(true);
    }
  }, [isCashBlocked, showReadOnlyOrders]);

  const selectedDay = useSelector((state: RootState) => state.daySelected.day);

  const selectedShift = useSelector(
    (state: RootState) => state.daySelected.shift,
  );

  const handleGoToOpenCash = () => {
    if (!anotherOpenCashRegister) return;

    const cashDate = anotherOpenCashRegister.date
      ? getDateOnly(anotherOpenCashRegister.date)
      : getDateOnly(anotherOpenCashRegister.opened_at);

    dispatch(selectDay(cashDate));
    dispatch(selectShift(anotherOpenCashRegister.shift));

    setShowBlockedNotice(false);
    setShowReadOnlyOrders(false);
  };

  const handleOpenSelectedDayOrders = () => {
    setShowReadOnlyOrders(true);
    setShowBlockedNotice(false);
  };

  const openNewOrder = () => navigate("/orders/new");

  const openAdditionalOrder = (order: IOrder) =>
    navigate("/orders/new", { state: { parentOrder: order } });

  const anotherCashDate = anotherOpenCashRegister
    ? anotherOpenCashRegister.date
      ? getDateOnly(anotherOpenCashRegister.date)
      : getDateOnly(anotherOpenCashRegister.opened_at)
    : "";

  return (
    <ContainerPage>
      <PageHeader
        title="Comandas"
        description="Gestioná las comandas, su estado y seguimiento."
      />

      {showBlockedNotice && anotherOpenCashRegister && (
        <OrderNotice role="status" aria-live="polite">
          <OrderNoticeIcon>
            <WarningIcon />
          </OrderNoticeIcon>

          <OrderNoticeContent>
            <h2>Hay otra caja abierta</h2>

            <p>
              Podés ingresar a la caja abierta o consultar las comandas del día
              y turno que tenés seleccionados en modo de solo lectura.
            </p>

            <OrderNoticeDetails>
              <OrderNoticeDetail>
                <CalendarBlankIcon />
                <span>
                  <strong>Día de la caja abierta:</strong>{" "}
                  {formatDate(anotherCashDate)}
                </span>
              </OrderNoticeDetail>

              <OrderNoticeDetail>
                <ClockIcon />
                <span>
                  <strong>Turno:</strong>{" "}
                  {anotherOpenCashRegister.shift === "morning"
                    ? "Mañana"
                    : "Noche"}
                </span>
              </OrderNoticeDetail>
            </OrderNoticeDetails>

            <CashBlockedActions>
              <StatusButton
                className="danger"
                type="button"
                onClick={handleGoToOpenCash}
              >
                <CashRegisterIcon /> Caja Abierta ¬{" "}
                {formatDate(anotherOpenCashRegister?.opened_at || "")} | Turno{" "}
                {anotherOpenCashRegister?.shift === "morning"
                  ? "Mañana"
                  : "Noche"}
              </StatusButton>

              <StatusButton type="button" onClick={handleOpenSelectedDayOrders}>
                <CashRegisterIcon />
                Dia Seleccionado ¬ {selectedDay} | Turno{" "}
                {selectedShift === "morning" ? "Mañana" : "Noche"}
              </StatusButton>
            </CashBlockedActions>
          </OrderNoticeContent>
        </OrderNotice>
      )}

      {isSelectedCashClosed &&
        !anotherOpenCashRegister &&
        !showReadOnlyOrders && (
          <OrderNotice role="status" aria-live="polite">
            <OrderNoticeIcon>
              <WarningIcon />
            </OrderNoticeIcon>

            <OrderNoticeContent>
              <h2>La caja seleccionada está cerrada</h2>

              <p>
                Esta caja pertenece al día y turno seleccionados. Podés
                consultar sus comandas en modo de solo lectura.
              </p>

              <OrderNoticeDetails>
                <OrderNoticeDetail>
                  <CalendarBlankIcon />
                  <span>
                    <strong>Fecha:</strong> {formatDate(day)}
                  </span>
                </OrderNoticeDetail>

                <OrderNoticeDetail>
                  <ClockIcon />
                  <span>
                    <strong>Turno:</strong>{" "}
                    {shift === "morning" ? "Mañana" : "Noche"}
                  </span>
                </OrderNoticeDetail>
              </OrderNoticeDetails>

              <CashBlockedActions>
                <StatusButton
                  type="button"
                  onClick={handleOpenSelectedDayOrders}
                >
                  <CashRegisterIcon />
                  Comandas | {formatDate(day)} | Turno{" "}
                  {shift === "morning" ? "Mañana" : "Noche"}
                </StatusButton>
              </CashBlockedActions>
            </OrderNoticeContent>
          </OrderNotice>
        )}

      {!cashRegister && !anotherOpenCashRegister && !showReadOnlyOrders && (
        <CashMessageLink to="/cashRegister">
          <CashMessage>
            <CashRegisterIcon />

            <h2>No hay una caja disponible</h2>

            <p>No existe una caja para el día y turno seleccionados.</p>

            <span>Abrí una caja antes de gestionar las comandas.</span>
          </CashMessage>
        </CashMessageLink>
      )}

      {canViewOrders && (
        <ContainerOrder>
          <ManageOrder
            key={`${day}-${shift}-${isReadOnlyMode ? "readonly" : "manage"}`}
            orderIdToEdit={isReadOnlyMode ? undefined : orderToEdit}
            readOnly={isReadOnlyMode}
            onCreateOrder={canManageOrders ? openNewOrder : undefined}
            onAddAdditionalOrder={
              canManageOrders ? openAdditionalOrder : undefined
            }
          />
        </ContainerOrder>
      )}
    </ContainerPage>
  );
};

export default Orders;

import { Formik, Form } from "formik";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import type { IOrder, IUpdateOrder, OrderFormValues } from "../../../interfaces/Order.ts";
import type { AppDispatch, RootState } from "../../../store/store.ts";
import { updateOrderAPI } from "../../../services/orderService.ts";
import { setOrders } from "../../../store/slices/orderSlice.ts";
import { getCashMovementsAPI } from "../../../services/cashMovementService.ts";
import { setCashMovements } from "../../../store/slices/cashMovementSlice.ts";
import { getOrderInitialValues } from "../../Schemas/OrderSchema.tsx";
import OrderForm from "../../Forms/OrderForm/OrderForm.tsx";
import { useAlert } from "../../context/AlertContext.tsx";
import { getAxiosErrorMessage } from "../../Utils/ErrorAxios.tsx";
import { OrderOptions } from "./ModalOrderOptionsStyles.ts";

interface Props {
  order: IOrder | null;
  onClose: () => void;
  readOnly?: boolean;
  onSubmittingChange: (value: boolean) => void;
}

const emptyAction = () => undefined;

export default function ModalOrderEdit({
  order,
  onClose,
  readOnly = false,
  onSubmittingChange,
}: Props) {
  const dispatch = useDispatch<AppDispatch>();
  const orders = useSelector((state: RootState) => state.orders.orders);
  const products = useSelector((state: RootState) => state.products.products);
  const { showAlert } = useAlert();

  if (!order) return null;

  const initialValues = getOrderInitialValues(order);
  const itemsSubtotal = (order.items ?? []).reduce(
    (sum, item) => sum + Number(item.subtotal ?? Number(item.unit_price ?? 0) * Number(item.quantity ?? 1)),
    0,
  );
  const extrasAreItems = (order.items ?? []).some((item) => item.item_type === "extra");
  const extrasSubtotal = extrasAreItems
    ? 0
    : (order.extra_items ?? []).reduce(
        (sum, extra) => sum + Number(extra.price) * Number(extra.quantity),
        0,
      );
  const subtotal = itemsSubtotal + extrasSubtotal;
  const totalPrice = Number(order.total_price ?? subtotal);
  const promotionDiscount = Math.max(0, subtotal - totalPrice);
  const appliedPromotions = (order.items ?? [])
    .filter((item) => item.item_type === "promotion")
    .map((item) => ({
      promotion: { id: item.promotion_id ?? item.id, name: item.name || "Promoción" },
      quantity: Number(item.quantity ?? 1),
      totalPrice: Number(item.subtotal ?? item.unit_price * item.quantity),
    }));
  const parentOrder = order.parent_order_id
    ? orders.find((candidate) => candidate.id === order.parent_order_id)
    : undefined;
  const orderLabel = `N.º de Orden: #${String(parentOrder?.order_number ?? order.order_number).padStart(4, "0")}${order.additional_number ? `-${String(order.additional_number).padStart(2, "0")}` : ""}`;

  const handleSubmit = async (
    values: OrderFormValues,
    { setSubmitting }: { setSubmitting: (value: boolean) => void },
  ) => {
    if (readOnly) {
      setSubmitting(false);
      return;
    }

    onSubmittingChange(true);
    try {
      const isPending = values.status_payment === "pending";
      const isCancelled = values.status_payment === "cancelled";
      const payments = isPending || isCancelled
        ? []
        : (values.payments ?? []).map((payment) => ({
            method_payment: payment.method_payment,
            amount: Math.max(0, Number(payment.amount) || 0),
          }));
      const paymentsTotal = payments.reduce((sum, payment) => sum + payment.amount, 0);

      if (values.status_payment === "partially_paid" && payments.length === 0) {
        showAlert("Agregá al menos un medio de pago para registrar un pago parcial.", "error");
        setSubmitting(false);
        onSubmittingChange(false);
        return;
      }

      if ((values.status_payment === "paid" || values.status_payment === "partially_paid") && payments.length) {
        if (payments.some((payment) => payment.amount <= 0)) {
          showAlert("Cada medio de pago debe tener un importe mayor a cero.", "error");
          setSubmitting(false);
          onSubmittingChange(false);
          return;
        }
        if (values.status_payment === "paid" && Math.abs(paymentsTotal - totalPrice) > 0.01) {
          showAlert("Para marcar la comanda como pagada, los medios de pago deben cubrir el total.", "error");
          setSubmitting(false);
          onSubmittingChange(false);
          return;
        }
        if (values.status_payment === "partially_paid" && (paymentsTotal >= totalPrice || paymentsTotal <= 0)) {
          showAlert("El pago parcial debe ser mayor a cero y menor que el total de la comanda.", "error");
          setSubmitting(false);
          onSubmittingChange(false);
          return;
        }
      }

      const updateData: IUpdateOrder = {
        order_number: values.order_number,
        customer_name: values.customer_name,
        customer_phone: values.customer_phone?.trim() || null,
        observations: values.observations?.trim() ?? "",
        method_payment: isPending ? "pending" : (payments[0]?.method_payment ?? values.method_payment),
        status_payment: values.status_payment,
        delivery_time: values.delivery_time,
        cash_register_id: order.cash_register_id,
        status: values.status,
        payments,
      };
      const response = await updateOrderAPI(order.id, updateData);
      dispatch(setOrders(orders.map((item) => item.id === order.id ? response : item)));

      try {
        const movements = await getCashMovementsAPI();
        dispatch(setCashMovements(movements));
      } catch (error) {
        if (axios.isAxiosError(error)) {
          console.error("Error actualizando movimientos de caja:", error.response?.data ?? error.message);
        } else {
          console.error("Error desconocido actualizando movimientos de caja:", error);
        }
      }

      showAlert("La comanda se actualizó correctamente.", "success");
      onClose();
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const message = getAxiosErrorMessage(error);
        showAlert(typeof message === "string" ? message : "Ocurrió un error al actualizar la comanda.", "error");
      } else {
        console.error("Error desconocido:", error);
        showAlert("Ocurrió un error inesperado.", "error");
      }
    } finally {
      setSubmitting(false);
      onSubmittingChange(false);
    }
  };

  return (
    <Formik initialValues={initialValues} onSubmit={handleSubmit} enableReinitialize>
      {({ values, setFieldValue, isSubmitting }) => (
        <Form id="manage-order-form">
          <OrderOptions className="order-edit-surface">
          <OrderForm
            mode="edit"
            order={order}
            readOnly={readOnly}
            nextOrderNumber={order.order_number}
            orderNumberLabel={orderLabel}
            values={values}
            subtotal={subtotal}
            promotionDiscount={promotionDiscount}
            totalPrice={totalPrice}
            getProduct={(id) => products.find((product) => product.id === id)}
            increaseQuantity={emptyAction}
            decreaseQuantity={emptyAction}
            allowOutOfStock
            unavailableIngredients={[]}
            isSubmitting={isSubmitting}
            appliedPromotions={appliedPromotions}
            setFieldValue={setFieldValue}
          />
          </OrderOptions>
        </Form>
      )}
    </Formik>
  );
}

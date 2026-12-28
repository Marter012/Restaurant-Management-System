import { Field, ErrorMessage, useFormikContext } from "formik";
import { useSelector } from "react-redux";
import { useEffect, useRef, useState } from "react";
import type { FieldProps } from "formik";
import type { RootState } from "../../../store/store.ts";
import type {
  IOrder,
  OrderItemForm,
  OrderFormValues,
} from "../../../interfaces/Order.ts";
import type { Product } from "../../../interfaces/Product.ts";
import {
  CombinedPayments,
  CombinedPaymentsHeading,
  CombinedPaymentRow,
  CustomerInput,
  DataSection,
  DataSectionHeading,
  Error,
  FieldsGrid,
  ObservationField,
  ObservationTextarea,
  OrderData,
  OrderFooter,
  OrderHeader,
  OrderItem,
  OrderItems,
  QuantityControls,
  OrderOptionsColumn,
  OrderSection,
  OrderSummaryColumn,
  SectionTitleSectionTitle,
  Select,
  SubtotalInfo,
  SubtotalRow,
  TotalInfo,
  TotalRow,
  TotalSection,
  DetailsNav,
  PaymentStatusButtons,
  PaymentStatusButton,
  PromotionRow,
  PromotionsDetails,
  PromotionsToggle,
  SmallTextAddedIngredients,
  SmallTextRemovedIngredients,
  SpanTextOptionStatus,
  DiscountRow,
  DiscountInfo,
  DiscountAmount,
  IngredientEditButton,
  IngredientModalHeading,
  IngredientOptionsList,
  IngredientSummary,
  OptionCard,
  OptionClear,
  SpanTextIngredientModalEyebrow,
  ExtraIngredientRemoveButton,
  ExtraIngredientTag,
  ExtraIngredientsAddButton,
  ExtraIngredientsEmpty,
  ExtraIngredientsForm,
  ExtraIngredientsHeader,
  ExtraIngredientsInput,
  ExtraIngredientsList,
  ExtraIngredientsSection,
} from "./OrderFormStyles.ts";
import {
  getProductImage,
  getProductFallbackImage,
} from "../../Utils/productImage.ts";
import ModalForm from "../../ModalForm/ModalForm.tsx";
import OrderConfigurationModals from "../../Modals/ModalOrder/OrderConfigurationModals/OrderConfigurationModals.tsx";
import { useAlert } from "../../context/AlertContext.tsx";
import { ActionButton } from "../../Utils/ButtonStyles.ts";
import {
  CheckIcon,
  PlusCircleIcon,
  XCircleIcon,
  SortDescendingIcon
} from "@phosphor-icons/react";

const formatOrderMoney = (value: number) =>
  `$${value.toLocaleString("es-AR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export interface OrderFormProps {
  mode?: "create" | "edit";
  order?: IOrder;
  readOnly?: boolean;
  nextOrderNumber: number;
  orderNumberLabel?: string;
  values: OrderFormValues;
  subtotal: number;
  promotionDiscount: number;
  totalPrice: number;
  getProduct: (id: string) => Product | undefined;
  increaseQuantity: (
    id: string,
    garnish?: string,
    removedIngredients?: string[],
  ) => void;
  decreaseQuantity: (
    id: string,
    garnish?: string,
    removedIngredients?: string[],
  ) => void;
  allowOutOfStock: boolean;
  unavailableIngredients: string[];
  isSubmitting: boolean;
  appliedPromotions: {
    instanceId?: string;
    promotion: {
      id: string;
      name: string;
    };
    quantity: number;
    totalPrice: number;
    selections?: { product_id: string; quantity: number }[];
  }[];
  removeAppliedPromotion?: (instanceId: string) => void;
  setFieldValue: (field: string, value: unknown) => void;
}

export default function OrderForm({
  mode = "create",
  order,
  readOnly = false,
  nextOrderNumber,
  orderNumberLabel,
  values,
  subtotal,
  promotionDiscount,
  totalPrice,
  getProduct,
  increaseQuantity,
  decreaseQuantity,
  allowOutOfStock,
  unavailableIngredients,
  appliedPromotions,
  removeAppliedPromotion,
  setFieldValue,
}: OrderFormProps) {
  const selectedDay = useSelector((state: RootState) => state.daySelected.day);
  const [showPromotions, setShowPromotions] = useState(false);
  const [ingredientItemIndex, setIngredientItemIndex] = useState<number | null>(
    null,
  );
  const [ingredientDraft, setIngredientDraft] = useState<string[]>([]);
  const [addedIngredientDraft, setAddedIngredientDraft] = useState("");
  const [activeDetails, setActiveDetails] = useState<
    "delivery" | "discount" | "extra"
  >("delivery");
  const [showDetailsModal, setShowDetailsModal] = useState(false);

  useEffect(() => {
    const currentPayments = values.payments ?? [];
    if (currentPayments.length > 0) return;
    if (!values.method_payment || values.status_payment === "pending") return;
    if (values.status_payment === "cancelled") return;

    setFieldValue("payments", [
      {
        method_payment: values.method_payment,
        amount: values.status_payment === "paid" ? totalPrice : 0,
      },
    ]);
  }, [
    values.method_payment,
    values.status_payment,
    values.payments,
    totalPrice,
    setFieldValue,
  ]);

  const previousTotalPrice = useRef(totalPrice);
  useEffect(() => {
    if (previousTotalPrice.current === totalPrice) return;
    previousTotalPrice.current = totalPrice;

    const currentPayments = values.payments ?? [];
    if (!currentPayments.length) return;

    let remaining = Math.max(0, totalPrice);
    const adjustedPayments = currentPayments.map((payment) => {
      const amount = Math.min(
        Math.max(0, Number(payment.amount) || 0),
        remaining,
      );
      remaining = Math.max(0, remaining - amount);
      return { ...payment, amount: Number(amount.toFixed(2)) };
    });

    setFieldValue("payments", adjustedPayments);
  }, [totalPrice]);

  const { showAlert } = useAlert();

  const rawOrderStatus = (order as (IOrder & { status?: boolean | string | number }) | undefined)?.status;
  const normalizedOrderStatus = String(rawOrderStatus ?? "active").toLowerCase();
  const isOrderActive = !["false", "0", "inactive", "inactivo", "cancelled", "cancelado"].includes(normalizedOrderStatus);
  const paymentStatusLabel = values.status_payment === "paid"
    ? "Pagada"
    : values.status_payment === "partially_paid"
      ? "Pago parcial"
      : values.status_payment === "cancelled"
        ? "Cancelada"
        : "Pendiente";

  const { errors, submitCount } = useFormikContext<OrderFormValues>();

  const lastAlertedSubmit = useRef(0);

  useEffect(() => {
    if (submitCount <= lastAlertedSubmit.current) return;

    lastAlertedSubmit.current = submitCount;

    if (Object.keys(errors).length > 0) {
      showAlert(
        "Revisá los campos del formulario. Hay información incompleta o incorrecta.",
        "error",
      );
    }
  }, [submitCount, errors, showAlert]);

  const handlePaymentStatusChange = (
    status: "pending" | "partially_paid" | "paid" | "cancelled",
  ) => {
    setFieldValue("status_payment", status);

    if (status === "pending" || status === "cancelled") {
      setFieldValue("method_payment", status === "pending" ? "pending" : values.method_payment);
      setFieldValue("payments", []);
      return;
    }

    if (mode === "edit" && (values.payments ?? []).length > 0) return;

    const method =
      values.method_payment && values.method_payment !== "pending"
        ? values.method_payment
        : "cash";

    setFieldValue("method_payment", method);

    setFieldValue("payments", [
      {
        method_payment: method,
        amount: status === "paid"
          ? totalPrice
          : mode === "edit"
            ? Number((totalPrice / 2).toFixed(2))
            : 0,
      },
    ]);
  };

                                                                            
                                                      
  const handlePaymentMethodChange = (method: string, index?: number) => {
    const currentPayments = [...(values.payments ?? [])];

    if (index === undefined) {
      setFieldValue("method_payment", method);

      if (currentPayments.length > 0) {
        currentPayments[0] = {
          ...currentPayments[0],
          method_payment: method,
        };
        setFieldValue("payments", currentPayments);
      }

      return;
    }

    if (!currentPayments[index]) return;

    currentPayments[index] = {
      ...currentPayments[index],
      method_payment: method,
    };

    setFieldValue("payments", currentPayments);

    if (index === 0) {
      setFieldValue("method_payment", method);
    }
  };

  const updatePaymentAmount = (index: number, rawValue: string) => {
    const current = [...(values.payments ?? [])];
    if (!current.length) return;

    const entered = Math.max(0, Number(rawValue) || 0);

                                                                         
    if (index === 0) {
      const otherPaymentsTotal = current
        .slice(1)
        .reduce(
          (sum, payment) => sum + Math.max(0, Number(payment.amount) || 0),
          0,
        );

      current[0] = {
        ...current[0],
        amount: Number(
          Math.min(
            entered,
            Math.max(0, totalPrice - otherPaymentsTotal),
          ).toFixed(2),
        ),
      };
    } else {
                                                       
      const otherPaymentsTotal = current.reduce(
        (sum, payment, itemIndex) =>
          itemIndex === 0 || itemIndex === index
            ? sum
            : sum + Math.max(0, Number(payment.amount) || 0),
        0,
      );

      const amount = Math.min(
        entered,
        Math.max(0, totalPrice - otherPaymentsTotal),
      );

      current[index] = {
        ...current[index],
        amount: Number(amount.toFixed(2)),
      };

                                                   
      const remainingPaymentsTotal = current
        .slice(1)
        .reduce(
          (sum, payment) => sum + Math.max(0, Number(payment.amount) || 0),
          0,
        );

      current[0] = {
        ...current[0],
        amount: Number(
          Math.max(0, totalPrice - remainingPaymentsTotal).toFixed(2),
        ),
      };
    }

    setFieldValue("payments", current);
  };

                                                                               
  const optionCards = [
    {
      key: "delivery",
      label: "Entrega",
      configured: Boolean(values.delivery_time),
      status: values.delivery_time ? "Configurada" : "Opcional",
      ariaLabel: values.delivery_time
        ? "Entrega configurada"
        : "Configurar entrega",
      clearAriaLabel: "Quitar configuración de entrega",
      clearTitle: "Restablecer entrega",
      onClear: () => setFieldValue("delivery_time", ""),
      onClick: () => {
        if (readOnly) return;
        setActiveDetails("delivery");
        setShowDetailsModal(true);
      },
    },
    {
      key: "discount",
      label: "Descuento",
      configured: Boolean(
        values.discount_type && Number(values.discount_value) > 0,
      ),
      status:
        values.discount_type && Number(values.discount_value) > 0
          ? "Aplicado"
          : "Opcional",
      ariaLabel:
        values.discount_type && Number(values.discount_value) > 0
          ? "Descuento configurado"
          : "Configurar descuento",
      clearAriaLabel: "Quitar descuento",
      clearTitle: "Quitar descuento",
      onClear: () => {
        if (mode === "edit") return;
        setFieldValue("discount_type", "");
        setFieldValue("discount_value", 0);
      },
      onClick: () => {
        if (mode === "edit") return;
        setActiveDetails("discount");
        setShowDetailsModal(true);
      },
    },
    {
      key: "extra",
      label: "Extra",
      configured: (values.extra_items ?? []).length > 0,
      status:
        (values.extra_items ?? []).length > 0
          ? `${(values.extra_items ?? []).length} agregado${(values.extra_items ?? []).length === 1 ? "" : "s"}`
          : "Opcional",
      ariaLabel:
        (values.extra_items ?? []).length > 0
          ? "Productos extra agregados"
          : "Agregar producto extra",
      clearAriaLabel: "Quitar todos los extras",
      clearTitle: "Quitar todos los extras",
      onClear: () => {
        if (mode === "edit") return;
        setFieldValue("extra_items", []);
        setFieldValue("extra_name", "");
        setFieldValue("extra_price", 0);
        setFieldValue("extra_quantity", 1);
      },
      onClick: () => {
        if (mode === "edit") return;
        setActiveDetails("extra");
        setShowDetailsModal(true);
      },
    },
  ];

  const remainingPromotionConsumption = new Map<string, number>();
  appliedPromotions.forEach((applied) => {
    (applied.selections ?? []).forEach((selection) => {
      remainingPromotionConsumption.set(
        selection.product_id,
        (remainingPromotionConsumption.get(selection.product_id) ?? 0) + selection.quantity,
      );
    });
  });

  return (
    <OrderSection className={mode === "edit" ? "order-edit-mode" : undefined}>
      <OrderHeader>
        <div className="order-heading">
          <h3>{mode === "edit" ? "Información del cliente" : "Comanda"}</h3>
          <div className="order-heading-meta">
            <span className="order-number-pill">{orderNumberLabel ?? (order ? `Comanda #${String(order.order_number).padStart(4, "0")}` : `N.º de Orden: ${nextOrderNumber}`)}</span>
            {mode === "edit" && order && (
              <div className="order-status-pills" aria-label="Estados de la comanda">
                <span className={isOrderActive ? "status-active" : "status-inactive"}>
                  <i aria-hidden="true" />{isOrderActive ? "Activa" : "Inactiva"}
                </span>
                <span className={`payment-${values.status_payment}`}>
                  {paymentStatusLabel}
                </span>
              </div>
            )}
          </div>
        </div>
        <div className="customer-field">
          <label htmlFor="new-order-customer">Cliente (opcional)</label>
          <Field
            as={CustomerInput}
            id="new-order-customer"
            name="customer_name"
            placeholder="Nombre del cliente"
            autoComplete="off"
            data-capitalize-words="true"
            disabled={readOnly}
          />
          <label htmlFor="new-order-customer-phone">Teléfono (opcional)</label>
          <Field
            as={CustomerInput}
            id="new-order-customer-phone"
            name="customer_phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="Ej. 351 123 4567"
            maxLength={30}
            disabled={readOnly}
          />
          <ErrorMessage name="customer_phone" component={Error} />
        </div>
        <ObservationField>
          <label htmlFor="new-order-observations">
            Comentarios u observaciones
          </label>
          <Field
            as={ObservationTextarea}
            id="new-order-observations"
            name="observations"
            placeholder="Agregá aclaraciones para preparar o entregar la comanda..."
            maxLength={500}
            data-capitalize-words="true"
            rows={3}
            disabled={readOnly}
          />
          <ErrorMessage name="observations" component={Error} />
        </ObservationField>
      </OrderHeader>

      
      <OrderSummaryColumn>
        <SectionTitleSectionTitle>
          {mode === "edit" ? `Productos de la comanda (${(order?.items ?? []).length})` : "Productos de la comanda"}
        </SectionTitleSectionTitle>

        <OrderItems>
          {mode === "edit" && order ? (
            order.items?.length || order.extra_items?.length ? (
              <>
                {(order.items ?? []).map((item, index) => {
                  const product = item.product_id ? getProduct(item.product_id) : undefined;
                  const imageProduct = product ?? (item.promotion_selections ?? [])
                    .map((selection) => getProduct(selection.product_id))
                    .find(Boolean);
                  const itemTotal = Number(item.subtotal ?? Number(item.unit_price ?? 0) * Number(item.quantity ?? 1));
                  return (
                    <OrderItem key={item.id ?? `historical-${index}`}>
                      <img
                        className="order-item-image"
                        src={getProductImage(imageProduct?.image, imageProduct?.category)}
                        alt={item.name || product?.name || "Producto"}
                        onError={(event) => {
                          event.currentTarget.src = getProductFallbackImage(imageProduct?.category);
                        }}
                      />
                      <div>
                        <h4>{item.name || product?.name || "Producto"}</h4>
                        {item.item_type === "promotion" && item.promotion_selections?.length ? (
                          <small>
                            Incluye: {item.promotion_selections.map((selection) => {
                              const selectedProduct = getProduct(selection.product_id);
                              return `${selection.product_name || selection.name || selectedProduct?.name || "Producto"} × ${Number(selection.quantity) * Number(item.quantity)}`;
                            }).join(", ")}
                          </small>
                        ) : null}
                        {item.item_type === "extra" && <small>Producto extra</small>}
                        {item.garnish && <small>Guarnición: {item.garnish}</small>}
                        {(item.removed_ingredients ?? []).length > 0 && (
                          <SmallTextRemovedIngredients>Sin: {item.removed_ingredients?.join(", ")}</SmallTextRemovedIngredients>
                        )}
                        <span>{formatOrderMoney(itemTotal)}</span>
                      </div>
                      <QuantityControls>
                        <strong>{item.quantity}</strong>
                      </QuantityControls>
                    </OrderItem>
                  );
                })}
                {!(order.items ?? []).some((item) => item.item_type === "extra") &&
                  (order.extra_items ?? []).map((extra, index) => (
                    <OrderItem key={`historical-extra-${index}`}>
                      <img className="order-item-image" src="/images/Products.png" alt={extra.name} />
                      <div>
                        <h4>{extra.name}</h4>
                        <small>Producto extra</small>
                        <span>{formatOrderMoney(Number(extra.price) * Number(extra.quantity))}</span>
                      </div>
                      <QuantityControls><strong>{extra.quantity}</strong></QuantityControls>
                    </OrderItem>
                  ))}
              </>
            ) : <p>No hay productos registrados en esta comanda.</p>
          ) : values.items.length === 0 && (values.extra_items ?? []).length === 0 ? (
            <p>No hay productos agregados a la comanda.</p>
          ) : (
            <>
              {appliedPromotions.map((applied) => {
                const firstSelection = applied.selections?.[0];
                const firstProduct = firstSelection ? getProduct(firstSelection.product_id) : undefined;
                const included = (applied.selections ?? []).map((selection) => {
                  const selectedProduct = getProduct(selection.product_id);
                  return `${selectedProduct?.name ?? "Producto"} ×${selection.quantity}`;
                }).join(", ");
                return (
                  <OrderItem className="order-promotion-item" key={applied.instanceId ?? applied.promotion.id}>
                    <img
                      className="order-item-image"
                      src={getProductImage(firstProduct?.image, firstProduct?.category)}
                      alt={applied.promotion.name}
                      onError={(event) => { event.currentTarget.src = getProductFallbackImage(firstProduct?.category); }}
                    />
                    <div>
                      <h4>{applied.promotion.name}</h4>
                      <small className="promotion-lock-label">Promoción aplicada · bloqueada</small>
                      <small>Incluye: {included}</small>
                      <span>{formatOrderMoney(applied.totalPrice)}</span>
                    </div>
                    {!readOnly && removeAppliedPromotion && applied.instanceId && (
                      <QuantityControls>
                        <button type="button" className="remove-promotion-button" aria-label={`Quitar promoción ${applied.promotion.name}`} title="Quitar promoción" onClick={() => removeAppliedPromotion(applied.instanceId!)}>×</button>
                      </QuantityControls>
                    )}
                  </OrderItem>
                );
              })}
              {values.items.map((item: OrderItemForm, itemIndex: number) => {
                const product = getProduct(item.product_id);
                if (!product) return null;
                const consumedForProduct = remainingPromotionConsumption.get(item.product_id) ?? 0;
                const consumedFromLine = Math.min(item.quantity, consumedForProduct);
                remainingPromotionConsumption.set(item.product_id, Math.max(0, consumedForProduct - consumedFromLine));
                const visibleQuantity = item.quantity - consumedFromLine;
                if (visibleQuantity <= 0) return null;
                return (
                  <OrderItem key={`${item.product_id}-${item.garnish ?? "sin-guarnicion"}-${(item.removed_ingredients ?? []).join("|")}`}>
                    <img
                      className="order-item-image"
                      src={getProductImage(product.image, product.category)}
                      alt={product.name}
                      onError={(event) => { event.currentTarget.src = getProductFallbackImage(product.category); }}
                    />
                    <div>
                      <h4>{product.name}</h4>
                      {item.garnish && <small>Guarnición: {item.garnish}</small>}
                      {(product.ingredients?.length ?? 0) > 0 && (
                        <IngredientSummary>
                          <small>Ingredientes: {(product.ingredients ?? []).filter((ingredient) => !(item.removed_ingredients ?? []).includes(ingredient)).join(", ") || "Sin ingredientes"}</small>
                          {(item.removed_ingredients ?? []).length > 0 && <SmallTextRemovedIngredients>Sin: {(item.removed_ingredients ?? []).join(", ")}</SmallTextRemovedIngredients>}
                          {((item as OrderItemForm & { added_ingredients?: string[] }).added_ingredients ?? []).length > 0 && (
                            <SmallTextAddedIngredients>Extra: {(item as OrderItemForm & { added_ingredients?: string[] }).added_ingredients?.join(", ")}</SmallTextAddedIngredients>
                          )}
                          <IngredientEditButton type="button" onClick={() => {
                            setIngredientItemIndex(itemIndex);
                            setIngredientDraft([...(item.removed_ingredients ?? [])]);
                            setAddedIngredientDraft("");
                          }}>Personalizar ingredientes</IngredientEditButton>
                        </IngredientSummary>
                      )}
                      {Number(product.effective_discount_percentage ?? product.discount_percentage ?? 0) > 0 && (
                        <small>
                          <s>{formatOrderMoney(Number(product.price) * item.quantity)}</s>
                          {` · -${Math.min(100, Number(product.effective_discount_percentage ?? product.discount_percentage ?? 0))}%`}
                        </small>
                      )}
                      <span>
                        {formatOrderMoney(
                          Number(product.final_price ?? product.price) * visibleQuantity,
                        )}
                      </span>
                    </div>
                    <QuantityControls>
                      <button type="button" onClick={() => decreaseQuantity(item.product_id, item.garnish, item.removed_ingredients ?? [])}>−</button>
                      <strong>{visibleQuantity}</strong>
                      <button type="button" onClick={() => increaseQuantity(item.product_id, item.garnish, item.removed_ingredients ?? [])}
                        disabled={!allowOutOfStock && values.items.filter((entry) => entry.product_id === item.product_id).reduce((sum, entry) => sum + entry.quantity, 0) >= (getProduct(item.product_id)?.quantity ?? 0)}>+</button>
                    </QuantityControls>
                  </OrderItem>
                );
              })}
              {(values.extra_items ?? []).map((extra, index) => (
                <OrderItem key={`extra-${index}`}>
                  <img className="order-item-image" src="/images/Products.png" alt={extra.name} />
                  <div>
                    <h4>{extra.name}</h4>
                    <small>Producto extra</small>
                    <span>{formatOrderMoney(Number(extra.price) * Number(extra.quantity))}</span>
                  </div>
                  <QuantityControls>
                    <button type="button" onClick={() => {
                      const updatedExtras = [...(values.extra_items ?? [])];
                      const quantity = Number(updatedExtras[index].quantity) - 1;
                      if (quantity <= 0) updatedExtras.splice(index, 1);
                      else updatedExtras[index] = { ...updatedExtras[index], quantity };
                      setFieldValue("extra_items", updatedExtras);
                    }}>−</button>
                    <strong>{extra.quantity}</strong>
                    <button type="button" onClick={() => {
                      const updatedExtras = [...(values.extra_items ?? [])];
                      updatedExtras[index] = { ...updatedExtras[index], quantity: Number(updatedExtras[index].quantity) + 1 };
                      setFieldValue("extra_items", updatedExtras);
                    }}>+</button>
                  </QuantityControls>
                </OrderItem>
              ))}
            </>
          )}
        </OrderItems>
      </OrderSummaryColumn>
      <DetailsNav>
        {optionCards.map((option) => (
          <OptionCard
            key={option.key}
            className={option.configured ? "is-modified" : ""}
          >
            <button
              type="button"
              aria-label={option.ariaLabel}
              disabled={readOnly || (mode === "edit" && option.key !== "delivery")}
              onClick={option.onClick}
            >
              <div className="containerInfo">
                <span>{option.label}</span>
                <small>{option.status}</small>
              </div>
              <SpanTextOptionStatus aria-hidden="true">
                {option.configured ? <CheckIcon /> : <PlusCircleIcon />}
              </SpanTextOptionStatus>
            </button>
            {option.configured && !readOnly && (mode === "create" || option.key === "delivery") && (
              <OptionClear
                type="button"
                className="button-delete"
                aria-label={option.clearAriaLabel}
                title={option.clearTitle}
                onClick={option.onClear}
              >
                <XCircleIcon />
              </OptionClear>
            )}
          </OptionCard>
        ))}
      </DetailsNav>

      <OrderOptionsColumn>
        <OrderData>
          <DataSection>
            <DataSectionHeading>
              <strong>{mode === "edit" ? "Estado y medios de pago" : "Tipo de pago"}</strong>
            </DataSectionHeading>
            <FieldsGrid>
              <label>
                Estado del pago
                <PaymentStatusButtons>
                  <PaymentStatusButton
                    type="button"
                    $status="pending"
                    $active={values.status_payment === "pending"}
                    disabled={readOnly}
                    onClick={() => handlePaymentStatusChange("pending")}
                  >
                    Pendiente
                  </PaymentStatusButton>

                  <PaymentStatusButton
                    type="button"
                    $status="partially_paid"
                    $active={values.status_payment === "partially_paid"}
                    disabled={readOnly}
                    onClick={() => handlePaymentStatusChange("partially_paid")}
                  >
                    Pago parcial
                  </PaymentStatusButton>

                  <PaymentStatusButton
                    type="button"
                    $status="paid"
                    $active={values.status_payment === "paid"}
                    disabled={readOnly}
                    onClick={() => handlePaymentStatusChange("paid")}
                  >
                    Pagado
                  </PaymentStatusButton>
                  {mode === "edit" && (
                    <PaymentStatusButton
                      type="button"
                      $status="cancelled"
                      $active={values.status_payment === "cancelled"}
                      disabled={readOnly}
                      onClick={() => handlePaymentStatusChange("cancelled")}
                    >
                      Cancelado
                    </PaymentStatusButton>
                  )}
                </PaymentStatusButtons>
                <ErrorMessage name="status_payment" component="span" />
              </label>
              {(values.status_payment === "paid" ||
                values.status_payment === "partially_paid") && (
                <label>
                  Medio de pago
                  <Field name="method_payment">
                    {({ field }: FieldProps<string>) => (
                      <Select
                        {...field}
                        disabled={readOnly}
                        onChange={(event) =>
                          handlePaymentMethodChange(event.target.value)
                        }
                      >
                        <option value="" disabled>
                          Seleccionar Pago
                        </option>
                        <option value="cash">Efectivo</option>
                        <option value="transfer">Transferencia</option>
                        <option value="debit_card">Débito</option>
                        <option value="qr">QR</option>
                      </Select>
                    )}
                  </Field>
                  <ErrorMessage
                    className="errorMessage"
                    name="method_payment"
                    component="span"
                  />
                </label>
              )}
            </FieldsGrid>

            {(values.status_payment === "paid" ||
              values.status_payment === "partially_paid") && (
              <CombinedPayments>
                <CombinedPaymentsHeading>
                  <span>Pago combinado</span>
                  {!readOnly && <button
                    type="button"
                    onClick={() => {
                      const current = values.payments ?? [];
                      if (current.length === 0) {
                        setFieldValue("payments", [
                          {
                            method_payment: values.method_payment || "cash",
                            amount:
                              values.status_payment === "paid" ? totalPrice : 0,
                          },
                          { method_payment: "debit_card", amount: 0 },
                        ]);
                      } else {
                        setFieldValue("payments", [
                          ...current,
                          { method_payment: "cash", amount: 0 },
                        ]);
                      }
                    }}
                  >
                    + Agregar medio
                  </button>}
                </CombinedPaymentsHeading>
                {(values.payments ?? []).map((_, index) => (
                  <CombinedPaymentRow key={`payment-${index}`}>
                    <Field name={`payments.${index}.method_payment`}>
                      {({ field }: FieldProps<string>) => (
                        <Select
                          {...field}
                          disabled={readOnly}
                          aria-label={`Medio de pago ${index + 1}`}
                          onChange={(event) =>
                            handlePaymentMethodChange(event.target.value, index)
                          }
                        >
                          <option value="cash">Efectivo</option>
                          <option value="transfer">Transferencia</option>
                          <option value="qr">QR</option>
                          <option value="debit_card">Débito</option>
                        </Select>
                      )}
                    </Field>
                    <Field name={`payments.${index}.amount`}>
                      {({ field }: FieldProps<number>) => (
                        <input
                          {...field}
                          aria-label={`Importe del medio de pago ${index + 1}`}
                          type="number"
                          min="0"
                          max={totalPrice}
                          step="0.01"
                          placeholder="Importe"
                          value={field.value ?? 0}
                          disabled={readOnly}
                          onChange={(event) =>
                            updatePaymentAmount(index, event.target.value)
                          }
                        />
                      )}
                    </Field>
                    {!readOnly && <button
                      type="button"
                      onClick={() => {
                        const updatedPayments = (values.payments ?? []).filter(
                          (_, itemIndex) => itemIndex !== index,
                        );

                        setFieldValue("payments", updatedPayments);

                                                                                            
                        if (index === 0 && updatedPayments[0]) {
                          setFieldValue(
                            "method_payment",
                            updatedPayments[0].method_payment,
                          );
                        }
                      }}
                    >
                      Quitar
                    </button>}
                  </CombinedPaymentRow>
                ))}
              </CombinedPayments>
            )}

            {(values.status_payment === "paid" ||
              values.status_payment === "partially_paid") && (
              <div className="payment-summary">
                {(() => {
                  const paid = (values.payments ?? []).reduce(
                    (sum, payment) =>
                      sum + Math.max(0, Number(payment.amount) || 0),
                    0,
                  );
                  const balance = Math.max(0, totalPrice - paid);
                  const fullyPaid = Math.abs(totalPrice - paid) < 0.01;
                  const noBalance = balance < 0.01;
                  const invalidPartialPayment =
                    values.status_payment === "partially_paid" && paid <= 0;
                  return (
                    <>
                      <div
                        className={
                          fullyPaid && totalPrice !== 0
                            ? "is-success"
                            : "is-danger"
                        }
                      >
                        <span>Total abonado</span>
                        <strong>${paid.toLocaleString("es-AR")}</strong>
                      </div>
                      <div className={noBalance ? "is-success" : "is-danger"}>
                        <span>Saldo pendiente</span>
                        <strong>${balance.toLocaleString("es-AR")}</strong>
                      </div>
                      {invalidPartialPayment && (
                        <small
                          role="alert"
                          className="payment-validation-error"
                        >
                          Ingresá un importe mayor a $0 para registrar un pago
                          parcial.
                        </small>
                      )}
                    </>
                  );
                })()}
              </div>
            )}
          </DataSection>

          {showDetailsModal && (mode === "create" || activeDetails === "delivery") && <OrderConfigurationModals
            isOpen={showDetailsModal}
            activeDetails={activeDetails}
            values={values}
            selectedDay={selectedDay}
            setFieldValue={setFieldValue}
            onClose={() => setShowDetailsModal(false)}
          />}
        </OrderData>
      </OrderOptionsColumn>

      
      <OrderFooter>
        <TotalSection>
          <DiscountRow
            className={promotionDiscount > 0 ? "is-active" : "is-inactive"}
          >
            <DiscountInfo>
              <span>Descuentos aplicados</span>
            </DiscountInfo>
            <DiscountAmount>
              <strong>
                {promotionDiscount > 0
                  ? `-$${promotionDiscount.toLocaleString("es-AR")}`
                  : "$0"}
              </strong>
              {promotionDiscount > 0 && appliedPromotions.length > 0 && (
                <PromotionsToggle
                  type="button"
                  aria-label={
                    showPromotions
                      ? "Ocultar descuentos"
                      : "Mostrar desglose de descuentos"
                  }
                  aria-expanded={showPromotions}
                  aria-controls="order-discount-details"
                  onClick={() => setShowPromotions((previous) => !previous)}
                >
                  <span aria-hidden="true">
                    <SortDescendingIcon />
                  </span>
                </PromotionsToggle>
              )}
            </DiscountAmount>
            {showPromotions &&
              promotionDiscount > 0 &&
              appliedPromotions.length > 0 && (
                <PromotionsDetails
                  id="order-discount-details"
                  role="region"
                  aria-label="Detalle de descuentos"
                >
                  <h4>Detalle de descuentos</h4>
                  {appliedPromotions.map((applied) => (
                    <PromotionRow key={applied.instanceId ?? applied.promotion.id}>
                      <span>
                        {applied.promotion.name} ×{applied.quantity}
                      </span>
                      <strong>
                        ${applied.totalPrice.toLocaleString("es-AR")}
                      </strong>
                    </PromotionRow>
                  ))}
                </PromotionsDetails>
              )}
          </DiscountRow>

          <SubtotalRow>
            <SubtotalInfo>
              <span>Subtotal</span>
              <strong>${subtotal.toLocaleString("es-AR")}</strong>
            </SubtotalInfo>
          </SubtotalRow>

          <TotalRow>
            <TotalInfo>
              <strong>Total</strong>
              <strong>${totalPrice.toLocaleString("es-AR")}</strong>
            </TotalInfo>
          </TotalRow>
        </TotalSection>
      </OrderFooter>
      {mode === "create" && ingredientItemIndex !== null &&
        values.items[ingredientItemIndex] &&
        (() => {
          const selectedItem = values.items[ingredientItemIndex];
          const selectedProduct = getProduct(selectedItem.product_id);
          const ingredients = selectedProduct?.ingredients ?? [];

          if (!selectedProduct || ingredients.length === 0) return null;

          return (
            <ModalForm
              isOpen={true}
              title={`Ingredientes de ${selectedProduct.name}`}
              description="Marcá lo que querés quitar de esta línea de la comanda."
              onClose={() => setIngredientItemIndex(null)}
              size="small"
              scroll="active"
              footerActions={
                <ActionButton
                  type="button"
                  onClick={() => {
                    setFieldValue(
                      "items",
                      values.items.map((item, index) =>
                        index === ingredientItemIndex
                          ? {
                              ...item,
                              removed_ingredients: Array.from(
                                new Set([
                                  ...ingredientDraft,
                                  ...ingredients.filter((ingredient) =>
                                    unavailableIngredients.some(
                                      (unavailable) =>
                                        unavailable
                                          .trim()
                                          .toLocaleLowerCase("es") ===
                                        ingredient
                                          .trim()
                                          .toLocaleLowerCase("es"),
                                    ),
                                  ),
                                ]),
                              ),
                            }
                          : item,
                      ),
                    );
                    setIngredientItemIndex(null);
                  }}
                >
                  Guardar personalización
                </ActionButton>
              }
            >
              <IngredientModalHeading>
                <SpanTextIngredientModalEyebrow className="ingredient-modal-eyebrow">
                  PERSONALIZACIÓN
                </SpanTextIngredientModalEyebrow>
              </IngredientModalHeading>
              <IngredientOptionsList>
                {ingredients.map((ingredient) => {
                  const isUnavailable = unavailableIngredients.some(
                    (unavailable) =>
                      unavailable.trim().toLocaleLowerCase("es") ===
                      ingredient.trim().toLocaleLowerCase("es"),
                  );
                  return (
                    <label
                      key={ingredient}
                      className={
                        ingredientDraft.includes(ingredient)
                          ? "ingredient-option is-removed"
                          : "ingredient-option"
                      }
                    >
                      <input
                        type="checkbox"
                        checked={
                          ingredientDraft.includes(ingredient) || isUnavailable
                        }
                        disabled={isUnavailable}
                        onChange={(event) =>
                          setIngredientDraft((current) =>
                            event.target.checked
                              ? [...current, ingredient]
                              : current.filter((item) => item !== ingredient),
                          )
                        }
                      />
                      <span>{ingredient}</span>
                      <small>
                        {isUnavailable
                          ? "No disponible"
                          : ingredientDraft.includes(ingredient)
                            ? "Se quitará"
                            : "Incluido"}
                      </small>
                    </label>
                  );
                })}
              </IngredientOptionsList>
              <ExtraIngredientsSection>
                <ExtraIngredientsHeader>
                  <div>
                    <h4>Agregar ingrediente extra</h4>
                    <p>
                      Escribí un ingrediente personalizado. No suma costo
                      automáticamente.
                    </p>
                  </div>
                </ExtraIngredientsHeader>

                <ExtraIngredientsForm>
                  <ExtraIngredientsInput
                    id="custom-added-ingredient"
                    type="text"
                    maxLength={80}
                    value={addedIngredientDraft}
                    onChange={(event) =>
                      setAddedIngredientDraft(event.target.value)
                    }
                    onKeyDown={(event) => {
                      if (event.key === "Enter") {
                        event.preventDefault();
                        const value = addedIngredientDraft.trim();
                        const current =
                          (
                            values.items[
                              ingredientItemIndex
                            ] as OrderItemForm & {
                              added_ingredients?: string[];
                            }
                          ).added_ingredients ?? [];

                        if (
                          !value ||
                          current.some(
                            (entry) =>
                              entry.toLocaleLowerCase("es") ===
                              value.toLocaleLowerCase("es"),
                          )
                        ) {
                          return;
                        }

                        setFieldValue(
                          "items",
                          values.items.map((item, index) =>
                            index === ingredientItemIndex
                              ? {
                                  ...item,
                                  added_ingredients: [...current, value],
                                }
                              : item,
                          ),
                        );
                        setAddedIngredientDraft("");
                      }
                    }}
                    placeholder="Ej.: más cheddar"
                    aria-label="Nombre del ingrediente extra"
                    data-capitalize-words="true"
                  />
                  <ExtraIngredientsAddButton
                    type="button"
                    disabled={!addedIngredientDraft.trim()}
                    onClick={() => {
                      const value = addedIngredientDraft.trim();
                      const current =
                        (
                          values.items[ingredientItemIndex] as OrderItemForm & {
                            added_ingredients?: string[];
                          }
                        ).added_ingredients ?? [];

                      if (
                        !value ||
                        current.some(
                          (entry) =>
                            entry.toLocaleLowerCase("es") ===
                            value.toLocaleLowerCase("es"),
                        )
                      ) {
                        return;
                      }

                      setFieldValue(
                        "items",
                        values.items.map((item, index) =>
                          index === ingredientItemIndex
                            ? {
                                ...item,
                                added_ingredients: [...current, value],
                              }
                            : item,
                        ),
                      );
                      setAddedIngredientDraft("");
                    }}
                  >
                    + Agregar
                  </ExtraIngredientsAddButton>
                </ExtraIngredientsForm>

                {(
                  (
                    values.items[ingredientItemIndex] as OrderItemForm & {
                      added_ingredients?: string[];
                    }
                  ).added_ingredients ?? []
                ).length > 0 ? (
                  <ExtraIngredientsList>
                    {(
                      (
                        values.items[ingredientItemIndex] as OrderItemForm & {
                          added_ingredients?: string[];
                        }
                      ).added_ingredients ?? []
                    ).map((ingredient, index) => (
                      <ExtraIngredientTag key={`${ingredient}-${index}`}>
                        <span>{ingredient}</span>
                        <ExtraIngredientRemoveButton
                          type="button"
                          aria-label={`Quitar ${ingredient}`}
                          onClick={() => {
                            const current =
                              (
                                values.items[
                                  ingredientItemIndex
                                ] as OrderItemForm & {
                                  added_ingredients?: string[];
                                }
                              ).added_ingredients ?? [];
                            setFieldValue(
                              "items",
                              values.items.map((item, itemIndex) =>
                                itemIndex === ingredientItemIndex
                                  ? {
                                      ...item,
                                      added_ingredients: current.filter(
                                        (_, extraIndex) => extraIndex !== index,
                                      ),
                                    }
                                  : item,
                              ),
                            );
                          }}
                        >
                          ×
                        </ExtraIngredientRemoveButton>
                      </ExtraIngredientTag>
                    ))}
                  </ExtraIngredientsList>
                ) : (
                  <ExtraIngredientsEmpty>
                    Todavía no agregaste ingredientes extra.
                  </ExtraIngredientsEmpty>
                )}
              </ExtraIngredientsSection>
            </ModalForm>
          );
        })()}
    </OrderSection>
  );
}

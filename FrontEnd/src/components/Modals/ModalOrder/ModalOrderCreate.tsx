import { useMemo, useState, useEffect, useRef } from "react";
import { Formik } from "formik";
import ProcessingOverlay from "../../ProcessingOverlay/ProcessingOverlay.tsx";

import {
  OrderCreateModal,
  CreateOrderButton,
  OrderCreatePanel,
  OrderSummaryAnchor,
  MainOrder,
  StockWarningButton,
  StockWarningMessage,
  StockWarningContent,
  StockWarningIcon,
  MobileOrderSelector,
  MobileOrderButton,
} from "./ModalOrderCreateStyles.ts";

import type {
  ICreateOrder,
  ICreateOrderItem,
  IOrder,
  OrderItemForm,
  OrderFormValues,
  PromotionSelection,
} from "../../../interfaces/Order";

import type { Product } from "../../../interfaces/Product";
import type { Promotion } from "../../../interfaces/Promotion";

import { useDispatch, useSelector } from "react-redux";

import type { AppDispatch, RootState } from "../../../store/store";

import { createOrderAPI } from "../../../services/orderService.ts";

import { setOrders } from "../../../store/slices/orderSlice.ts";

import ProductsForOrder from "../../ProductsForOrder/ProductsForOrder.tsx";

import { setProducts } from "../../../store/slices/productSlice.ts";

import {
  getProductsAPI,
  getUnavailableIngredientsAPI,
} from "../../../services/productService.ts";

import { OrderSchema } from "../../Schemas/OrderSchema.tsx";

import { getCashMovementsAPI } from "../../../services/cashMovementService.ts";

import { setCashMovements } from "../../../store/slices/cashMovementSlice.ts";

import { getAxiosErrorMessage } from "../../Utils/ErrorAxios.tsx";

import { buildOrderTicket } from "../../Tickets/OrderTicket.ts";

import { isPrintServer } from "../../../websocket/websocketService.ts";

import usePrintAgent from "../../../hooks/usePrintOrder.ts";

import { api } from "../../../services/api.ts";

import ModalForm from "../../ModalForm/ModalForm.tsx";
import OrderForm from "../../Forms/OrderForm/OrderForm.tsx";
import { useAlert } from "../../context/AlertContext.tsx";
import { useNavigate } from "react-router-dom";
interface ModalOrderCreateProps {
  parentOrder?: IOrder | null;
}

export interface AppliedPromotion {
  instanceId: string;
  promotion: Promotion;
  quantity: number;
  selections: PromotionSelection[];
  totalPrice: number;
}

const ModalOrderCreate = ({ parentOrder = null }: ModalOrderCreateProps) => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { printTicket } = usePrintAgent();

  const [mobileSection, setMobileSection] = useState<"products" | "order">(
    "products",
  );


  const allProducts = useSelector(
    (state: RootState) => state.products.products,
  );

  const products = allProducts.filter((item) => item.status === true);
  const allOrders = useSelector((state: RootState) => state.orders.orders);

  const selectedDay = useSelector((state: RootState) => state.daySelected.day);

  const selectedShift = useSelector(
    (state: RootState) => state.daySelected.shift,
  );

  const cashRegisters = useSelector(
    (state: RootState) => state.cashRegister.cashRegister,
  );

  const { showAlert } = useAlert();

  const [allowOutOfStock, setAllowOutOfStock] = useState(false);
  const [unavailableIngredients, setUnavailableIngredients] = useState<
    string[]
  >([]);
  const [showStockWarning, setShowStockWarning] = useState(false);
  const [appliedPromotionInstances, setAppliedPromotionInstances] = useState<AppliedPromotion[]>([]);
  const confirmedNoStock = useRef(false);

  useEffect(() => {
    void getUnavailableIngredientsAPI()
      .then(setUnavailableIngredients)
      .catch((error) => {
        console.error(
          "No se pudieron cargar los ingredientes no disponibles:",
          error,
        );
        setUnavailableIngredients([]);
      });
  }, []);

  useEffect(() => {
    void api
      .get("/settings/")
      .then((response) =>
        setAllowOutOfStock(Boolean(response.data.allow_out_of_stock)),
      )
      .catch(() => setAllowOutOfStock(false));
  }, []);

  const selectedCashRegister = useMemo(
    () =>
      cashRegisters.find(
        (cashRegister) =>
          cashRegister.date === selectedDay &&
          cashRegister.shift === selectedShift,
      ),
    [cashRegisters, selectedDay, selectedShift],
  );

  const OrdersForCash = allOrders.filter(
    (item) => item.cash_register_id === selectedCashRegister?.id,
  );

  const nextOrderNumber = OrdersForCash.length
    ? Math.max(...OrdersForCash.map((order) => order.order_number)) + 1
    : 1;

  const nextAdditionalNumber = parentOrder
    ? allOrders
        .filter((order) => order.parent_order_id === parentOrder.id)
        .reduce(
          (highest, order) => Math.max(highest, order.additional_number ?? 0),
          0,
        ) + 1
    : null;

  const initialValues: OrderFormValues = {
    customer_name: "",
    customer_phone: "",
    observations: "",
    items: [],
    method_payment: "",
    status_payment: "paid",
    delivery_time: "",
    status: true,
    discount_type: "",
    discount_value: 0,
    extra_items: [],
    extra_name: "",
    extra_price: 0,
    extra_quantity: 1,
    payments: [],
  };

  const buildOrderItems = (
    orderItems: OrderItemForm[],
    appliedPromotions: AppliedPromotion[],
  ): ICreateOrderItem[] => {
    const consumed = new Map<string, number>();

    const result: ICreateOrderItem[] = [];

    appliedPromotions.forEach((applied) => {
      applied.selections.forEach((selection) => {
        const current = consumed.get(selection.product_id) ?? 0;

        consumed.set(selection.product_id, current + selection.quantity);
      });

      result.push({
        item_type: "promotion",
        product_id: null,
        promotion_id: applied.promotion.id,
        quantity: applied.quantity,
        promotion_selections: applied.selections,
      });
    });

    const remainingConsumed = new Map(consumed);
    orderItems.forEach((item) => {
      const stillConsumed = remainingConsumed.get(item.product_id) ?? 0;
      const consumedFromThisLine = Math.min(item.quantity, stillConsumed);
      remainingConsumed.set(
        item.product_id,
        Math.max(0, stillConsumed - consumedFromThisLine),
      );
      const remainingQuantity = item.quantity - consumedFromThisLine;
      if (remainingQuantity <= 0) return;

      result.push({
        item_type: "product",
        product_id: item.product_id,
        promotion_id: null,
        quantity: remainingQuantity,
        promotion_selections: [],
        garnish: item.garnish,
        removed_ingredients: item.removed_ingredients ?? [],
      });
    });

    return result;
  };

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={OrderSchema}
      onSubmit={async (values, { resetForm }) => {
        try {
          const requestedByProduct = values.items.reduce((totals, item) => {
            totals.set(
              item.product_id,
              (totals.get(item.product_id) ?? 0) + item.quantity,
            );
            return totals;
          }, new Map<string, number>());
          const exceedsStock = [...requestedByProduct.entries()].some(
            ([productId, quantity]) =>
              quantity >
              (products.find((product) => product.id === productId)?.quantity ??
                0),
          );
          if (allowOutOfStock && exceedsStock && !confirmedNoStock.current) {
            setShowStockWarning(true);
            return;
          }
          const confirmedOutOfStock = confirmedNoStock.current;
          confirmedNoStock.current = false;

          if (!selectedCashRegister) {
            showAlert(
              "No existe una caja para el día y turno seleccionados.",
              "error",
            );

            return;
          }

          if (selectedCashRegister.status_cash_register !== "open") {
            showAlert(
              "La caja seleccionada no está abierta. Abrí la caja antes de crear una comanda.",
              "error",
            );

            return;
          }

          const appliedPromotions = appliedPromotionInstances;

          const promotionConsumedForValidation = new Map<string, number>();
          appliedPromotions.forEach((applied) => {
            applied.selections.forEach((selection) => {
              const current =
                promotionConsumedForValidation.get(selection.product_id) ?? 0;
              promotionConsumedForValidation.set(
                selection.product_id,
                current + selection.quantity,
              );
            });
          });

          const remainingProductsTotalForValidation = values.items.reduce(
            (total, item) => {
              const product = products.find(
                (entry) => entry.id === item.product_id,
              );
              if (!product) return total;

              const consumed =
                promotionConsumedForValidation.get(item.product_id) ?? 0;
              const remaining = Math.max(0, item.quantity - consumed);
              return total + Number(product.final_price ?? product.price) * remaining;
            },
            0,
          );

          const promotionsTotalForValidation = appliedPromotions.reduce(
            (total, applied) => total + applied.totalPrice,
            0,
          );

          const subtotalForValidation =
            remainingProductsTotalForValidation +
            promotionsTotalForValidation +
            (values.extra_items ?? []).reduce(
              (sum, extra) => sum + extra.price * extra.quantity,
              0,
            );

          const totalForValidation = Math.max(
            0,
            subtotalForValidation *
              (values.discount_type === "percent"
                ? (100 - Number(values.discount_value ?? 0)) / 100
                : 1) -
              (values.discount_type === "amount"
                ? Number(values.discount_value ?? 0)
                : 0),
          );

          const hasOrderContent =
            values.items.length > 0 || (values.extra_items ?? []).length > 0;
          const totalPaid = (values.payments ?? []).reduce(
            (sum, payment) => sum + Math.max(0, Number(payment.amount) || 0),
            0,
          );
          const paymentIsValid =
            values.status_payment === "pending" ||
            (values.status_payment === "partially_paid" &&
              totalPaid > 0 &&
              totalPaid < totalForValidation) ||
            (values.status_payment === "paid" &&
              Math.abs(totalPaid - totalForValidation) < 0.01);

          if (!hasOrderContent) {
            showAlert(
              "Agregá al menos un producto o adicional para crear la comanda.",
              "error",
            );
            return;
          }

          if (!paymentIsValid) {
            showAlert(
              values.status_payment === "partially_paid"
                ? "Para registrar un pago parcial, el importe abonado debe ser mayor a $0 y menor que el total."
                : "Para registrar un pago como pagado, los medios de pago deben cubrir el 100% del total.",
              "error",
            );
            return;
          }

          const orderItems = buildOrderItems(values.items, appliedPromotions);

          const order: ICreateOrder = {
            order_number: parentOrder
              ? parentOrder.order_number
              : nextOrderNumber,
            customer_name: values.customer_name,
            customer_phone: values.customer_phone?.trim() || null,
            observations: values.observations?.trim() ?? "",
            items: orderItems,
            method_payment:
              values.payments?.[0]?.method_payment ?? values.method_payment,
            status_payment: values.status_payment,
            delivery_time: values.delivery_time,
            cash_register_id: selectedCashRegister.id,
            status: true,
            discount_type: values.discount_type || null,
            discount_value: values.discount_value ?? 0,
            extra_items: values.extra_items ?? [],
            payments: values.payments ?? [],
            confirmed_out_of_stock: confirmedOutOfStock,
            ...(parentOrder ? { parent_order_id: parentOrder.id } : {}),
          };

          const createdOrder = await createOrderAPI(order);

          dispatch(setOrders([...allOrders, createdOrder]));

          if (isPrintServer()) {
            void printTicket(buildOrderTicket(createdOrder)).catch((error) =>
              console.error(
                `No se pudo imprimir la comanda #${createdOrder.order_number}:`,
                error,
              ),
            );
          }

          void Promise.allSettled([
            getProductsAPI(),
            getCashMovementsAPI(),
          ]).then(([productsResult, movementsResult]) => {
            if (productsResult.status === "fulfilled") {
              dispatch(setProducts(productsResult.value));
            } else {
              console.error(
                "No se pudo actualizar el stock tras crear la comanda:",
                productsResult.reason,
              );
            }
            if (movementsResult.status === "fulfilled") {
              dispatch(setCashMovements(movementsResult.value));
            } else {
              console.error(
                "No se pudieron actualizar los movimientos de caja:",
                movementsResult.reason,
              );
            }
          });

          resetForm();
          setAppliedPromotionInstances([]);

          if (!parentOrder) {
            navigate("/orders");
          }
        } catch (error) {
          const message = getAxiosErrorMessage(error);

          showAlert(message, "error");
        }
      }}
    >
      {({ values, setFieldValue, isSubmitting, submitForm }) => {
        const getProduct = (id: string) =>
          products.find((product) => product.id === id);

        const appliedPromotions = appliedPromotionInstances;
        const lockedPromotionQuantities = appliedPromotions.reduce<Record<string, number>>((locked, applied) => {
          applied.selections.forEach((selection) => {
            locked[selection.product_id] = (locked[selection.product_id] ?? 0) + selection.quantity;
          });
          return locked;
        }, {});

        const getUnavailableForProduct = (product: Product): string[] => {
          const unavailableKeys = new Set(
            unavailableIngredients.map((ingredient) =>
              ingredient.trim().toLocaleLowerCase("es"),
            ),
          );
          return (product.ingredients ?? []).filter((ingredient) =>
            unavailableKeys.has(ingredient.trim().toLocaleLowerCase("es")),
          );
        };

        const addProduct = (product: Product, garnish?: string) => {
          const automaticRemovals = getUnavailableForProduct(product);

          const existing = values.items.find(
            (item) =>
              item.product_id === product.id &&
              item.garnish === garnish &&
              JSON.stringify([...(item.removed_ingredients ?? [])].sort()) ===
                JSON.stringify([...automaticRemovals].sort()),
          );

          const currentProductQuantity = values.items
            .filter((item) => item.product_id === product.id)
            .reduce((sum, item) => sum + item.quantity, 0);

          if (existing) {
            if (
              !allowOutOfStock &&
              currentProductQuantity >= product.quantity
            ) {
              return;
            }

            setFieldValue(
              "items",
              values.items.map((item) =>
                item.product_id === product.id &&
                item.garnish === garnish &&
                JSON.stringify([...(item.removed_ingredients ?? [])].sort()) ===
                  JSON.stringify([...automaticRemovals].sort())
                  ? {
                      ...item,
                      quantity: item.quantity + 1,
                    }
                  : item,
              ),
            );

            return;
          }

          if (!allowOutOfStock && product.quantity <= 0) {
            return;
          }

          setFieldValue("items", [
            ...values.items,
            {
              product_id: product.id,
              quantity: 1,
              garnish,
              removed_ingredients: automaticRemovals,
            },
          ]);
        };

        const addPromotion = (promotion: Promotion, selections: PromotionSelection[]) => {
          if (!selections.length || selections.some((selection) => !getProduct(selection.product_id))) {
            showAlert("No se pudieron validar los productos elegidos para esta promoción.", "error");
            return;
          }

          const requiredByProduct = new Map<string, number>();
          selections.forEach((selection) => {
            requiredByProduct.set(
              selection.product_id,
              (requiredByProduct.get(selection.product_id) ?? 0) + selection.quantity,
            );
          });

          const alreadyLockedByProduct = appliedPromotionInstances.reduce<Record<string, number>>((locked, applied) => {
            applied.selections.forEach((selection) => {
              locked[selection.product_id] = (locked[selection.product_id] ?? 0) + selection.quantity;
            });
            return locked;
          }, {});

          const additionsByProduct = new Map<string, number>();
          requiredByProduct.forEach((required, productId) => {
            const currentQuantity = values.items
              .filter((item) => item.product_id === productId)
              .reduce((total, item) => total + item.quantity, 0);
            const availableUnassigned = Math.max(0, currentQuantity - (alreadyLockedByProduct[productId] ?? 0));
            additionsByProduct.set(productId, Math.max(0, required - availableUnassigned));
          });

          const exceedsStock = [...additionsByProduct.entries()].some(([productId, quantityToAdd]) => {
            const product = getProduct(productId);
            const alreadyAdded = values.items
              .filter((item) => item.product_id === productId)
              .reduce((total, item) => total + item.quantity, 0);
            return !allowOutOfStock && alreadyAdded + quantityToAdd > (product?.quantity ?? 0);
          });

          if (exceedsStock) {
            showAlert("No hay stock suficiente para agregar todos los productos de esta promoción.", "error");
            return;
          }

          const nextItems = [...values.items];
          additionsByProduct.forEach((quantity, productId) => {
            if (quantity <= 0) return;
            const product = getProduct(productId);
            if (!product) return;
            const removedIngredients = getUnavailableForProduct(product);
            const existingIndex = nextItems.findIndex((item) =>
              item.product_id === productId &&
              !item.garnish &&
              JSON.stringify([...(item.removed_ingredients ?? [])].sort()) === JSON.stringify([...removedIngredients].sort()),
            );
            if (existingIndex >= 0) {
              nextItems[existingIndex] = {
                ...nextItems[existingIndex],
                quantity: nextItems[existingIndex].quantity + quantity,
              };
            } else {
              nextItems.push({
                product_id: productId,
                quantity,
                removed_ingredients: removedIngredients,
              });
            }
          });

          setFieldValue("items", nextItems);
          setAppliedPromotionInstances((current) => [
            ...current,
            {
              instanceId: `${promotion.id}-${Date.now()}-${current.length}`,
              promotion,
              quantity: 1,
              selections: selections.map((selection) => ({ ...selection })),
              totalPrice: promotion.price,
            },
          ]);
        };

        const removeAppliedPromotion = (instanceId: string) => {
          setAppliedPromotionInstances((current) =>
            current.filter((applied) => applied.instanceId !== instanceId),
          );
        };

        const increaseQuantity = (
          id: string,
          garnish?: string,
          removedIngredients: string[] = [],
        ) => {
          const product = getProduct(id);

          if (!product) {
            return;
          }

          const currentItem = values.items.find(
            (item) =>
              item.product_id === id &&
              (item.garnish ?? "") === (garnish ?? "") &&
              JSON.stringify(item.removed_ingredients ?? []) ===
                JSON.stringify(removedIngredients),
          );

          if (!currentItem) {
            return;
          }

          const currentProductQuantity = values.items
            .filter((item) => item.product_id === id)
            .reduce((sum, item) => sum + item.quantity, 0);

          if (!allowOutOfStock && currentProductQuantity >= product.quantity) {
            return;
          }

          setFieldValue(
            "items",
            values.items.map((item) =>
              item.product_id === id &&
              (item.garnish ?? "") === (garnish ?? "") &&
              JSON.stringify(item.removed_ingredients ?? []) ===
                JSON.stringify(removedIngredients)
                ? { ...item, quantity: item.quantity + 1 }
                : item,
            ),
          );
        };

        const decreaseQuantity = (
          id: string,
          garnish?: string,
          removedIngredients: string[] = [],
        ) => {
          const lockedQuantity = appliedPromotionInstances.reduce(
            (total, applied) => total + applied.selections
              .filter((selection) => selection.product_id === id)
              .reduce((sum, selection) => sum + selection.quantity, 0),
            0,
          );
          const currentProductQuantity = values.items
            .filter((item) => item.product_id === id)
            .reduce((total, item) => total + item.quantity, 0);
          if (currentProductQuantity <= lockedQuantity) return;

          setFieldValue(
            "items",
            values.items.flatMap((item) => {
              if (
                item.product_id !== id ||
                (item.garnish ?? "") !== (garnish ?? "") ||
                JSON.stringify(item.removed_ingredients ?? []) !==
                  JSON.stringify(removedIngredients)
              )
                return [item];
              if (item.quantity <= 1) return [];
              return [{ ...item, quantity: item.quantity - 1 }];
            }),
          );
        };

        const subtotal = values.items.reduce((total, item) => {
          const product = getProduct(item.product_id);

          return product ? total + product.price * item.quantity : total;
        }, 0);

        const promotionConsumed = new Map<string, number>();

        appliedPromotions.forEach((applied) => {
          applied.selections.forEach((selection) => {
            const current = promotionConsumed.get(selection.product_id) ?? 0;

            promotionConsumed.set(
              selection.product_id,
              current + selection.quantity,
            );
          });
        });

        const remainingProductsTotal = values.items.reduce((total, item) => {
          const product = getProduct(item.product_id);

          if (!product) {
            return total;
          }

          const consumed = promotionConsumed.get(item.product_id) ?? 0;

          const remaining = Math.max(0, item.quantity - consumed);

          return total + Number(product.final_price ?? product.price) * remaining;
        }, 0);

        const promotionsTotal = appliedPromotions.reduce(
          (total, applied) => total + applied.totalPrice,
          0,
        );

        const totalPrice = Math.max(
          0,
          (remainingProductsTotal +
            promotionsTotal +
            (values.extra_items ?? []).reduce(
              (sum, extra) => sum + extra.price * extra.quantity,
              0,
            )) *
            (values.discount_type === "percent"
              ? (100 - Number(values.discount_value ?? 0)) / 100
              : 1) -
            (values.discount_type === "amount"
              ? Number(values.discount_value ?? 0)
              : 0),
        );

        const promotionDiscount = Math.max(0, subtotal - totalPrice);

        const hasOrderContent =
          values.items.length > 0 || (values.extra_items ?? []).length > 0;

        const totalPaid = (values.payments ?? []).reduce(
          (sum, payment) => sum + Math.max(0, Number(payment.amount) || 0),
          0,
        );

        const isPaymentValid =
          values.status_payment === "pending" ||
          (values.status_payment === "partially_paid" &&
            totalPaid > 0 &&
            totalPaid < totalPrice) ||
          (values.status_payment === "paid" &&
            Math.abs(totalPaid - totalPrice) < 0.01);

        const canCreateOrder = hasOrderContent && isPaymentValid;

        return (
          <OrderCreateModal
            role="dialog"
            aria-modal="true"
            aria-labelledby="order-create-title"
          >
            {isSubmitting && (
              <ProcessingOverlay
                title="Procesando comanda"
                message="Registrando la venta y actualizando stock y caja. No cierres esta ventana."
              />
            )}
            <MobileOrderSelector>
              <MobileOrderButton
                type="button"
                $active={mobileSection === "products"}
                onClick={() => setMobileSection("products")}
              >
                🛒 Productos
              </MobileOrderButton>

              <MobileOrderButton
                type="button"
                $active={mobileSection === "order"}
                onClick={() => setMobileSection("order")}
              >
                🧾 Comanda
              </MobileOrderButton>
            </MobileOrderSelector>
            <MainOrder>
              <OrderCreatePanel
                className={
                  mobileSection === "products"
                    ? "mobile-active order-products-panel"
                    : "mobile-hidden order-products-panel"
                }
              >
                <ProductsForOrder
                  products={products}
                  items={values.items}
                  addProduct={addProduct}
                  allowOutOfStock={allowOutOfStock}
                  unavailableIngredients={unavailableIngredients}
                  increaseQuantity={increaseQuantity}
                  decreaseQuantity={decreaseQuantity}
                  addPromotion={addPromotion}
                  lockedPromotionQuantities={lockedPromotionQuantities}
                />
              </OrderCreatePanel>

              <OrderSummaryAnchor
                className={
                  mobileSection === "order" ? "mobile-active" : "mobile-hidden"
                }
              >
                <OrderCreatePanel className="order-summary-panel">
                  <div className="order-summary-scroll">
                    <OrderForm
                      mode="create"
                      nextOrderNumber={nextOrderNumber}
                      orderNumberLabel={
                        parentOrder && nextAdditionalNumber !== null
                          ? `Adicional N.º ${nextAdditionalNumber}`
                          : `N.º de Orden: ${nextOrderNumber}`
                      }
                      values={values}
                      subtotal={subtotal}
                      promotionDiscount={promotionDiscount}
                      totalPrice={totalPrice}
                      getProduct={getProduct}
                      increaseQuantity={increaseQuantity}
                      decreaseQuantity={decreaseQuantity}
                      allowOutOfStock={allowOutOfStock}
                      unavailableIngredients={unavailableIngredients}
                      isSubmitting={isSubmitting}
                      appliedPromotions={appliedPromotions}
                      removeAppliedPromotion={removeAppliedPromotion}
                      setFieldValue={setFieldValue}
                    />
                  </div>
                  <CreateOrderButton
                    type="button"
                    onClick={() => void submitForm()}
                    disabled={!canCreateOrder || isSubmitting}
                    className={!canCreateOrder ? "disabled" : ""}
                  >
                    {isSubmitting
                      ? "Creando comanda..."
                      : parentOrder
                        ? "Crear adicional"
                        : "Crear comanda"}
                  </CreateOrderButton>
                </OrderCreatePanel>
              </OrderSummaryAnchor>
            </MainOrder>
            <ModalForm
              isOpen={showStockWarning}
              title="Confirmar venta sin stock"
              onClose={() => setShowStockWarning(false)}
              size="compact"
              footerActions={
                <StockWarningButton
                  type="button"
                  $variant="primary"
                  onClick={() => {
                    confirmedNoStock.current = true;
                    setShowStockWarning(false);
                    void submitForm();
                  }}
                >
                  Confirmar con cocina
                </StockWarningButton>
              }
            >
              <StockWarningContent>
                <StockWarningIcon aria-hidden="true">!</StockWarningIcon>
                <StockWarningMessage>
                  <strong>
                    Esta comanda se registrará sin modificar el inventario.
                  </strong>
                  <span>
                    Antes de continuar, corroborá con cocina que todos los
                    productos solicitados estén disponibles. El stock no se
                    descontará ni se actualizará al registrar esta venta.
                  </span>
                </StockWarningMessage>
              </StockWarningContent>
            </ModalForm>
          </OrderCreateModal>
        );
      }}
    </Formik>
  );
};

export default ModalOrderCreate;

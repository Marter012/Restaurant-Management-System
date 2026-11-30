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
  PromotionChoiceContent,
  PromotionChoiceCard,
  PromotionChoiceActions,
  PromotionChoiceButton,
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
  promotion: Promotion;
  quantity: number;
  selections: PromotionSelection[];
  totalPrice: number;
}

interface PromotionMatch {
  promotion: Promotion;
  selections: PromotionSelection[];
  quantity: number;
}

const ModalOrderCreate = ({ parentOrder = null }: ModalOrderCreateProps) => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { printTicket } = usePrintAgent();

  const [mobileSection, setMobileSection] = useState<"products" | "order">(
    "products",
  );

  const mainOrderRef = useRef<HTMLDivElement | null>(null);
  const summaryAnchorRef = useRef<HTMLDivElement | null>(null);

  const [summaryLayout, setSummaryLayout] = useState<{
    mode: "flow" | "fixed" | "bottom";
    left: number;
    width: number;
  }>({ mode: "flow", left: 0, width: 0 });

  useEffect(() => {
    const container = mainOrderRef.current;
    const anchor = summaryAnchorRef.current;
    if (!container || !anchor) return;

    let frame = 0;

    const updatePosition = () => {
      if (window.innerWidth <= 1023) {
        setSummaryLayout((previous) =>
          previous.mode === "flow"
            ? previous
            : { mode: "flow", left: 0, width: 0 },
        );
        return;
      }

      const containerRect = container.getBoundingClientRect();
      const anchorRect = anchor.getBoundingClientRect();
      const viewportHeight = window.innerHeight;

      const reachedTop = containerRect.top <= 0;
      const reachedBottom = containerRect.bottom <= viewportHeight;

      const mode: "flow" | "fixed" | "bottom" = !reachedTop
        ? "flow"
        : reachedBottom
          ? "bottom"
          : "fixed";

      setSummaryLayout((previous) => {
        const left = anchorRect.left;
        const width = anchorRect.width;
        if (
          previous.mode === mode &&
          Math.abs(previous.left - left) < 0.5 &&
          Math.abs(previous.width - width) < 0.5
        ) {
          return previous;
        }
        return { mode, left, width };
      });
    };

    const scheduleUpdate = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(updatePosition);
    };

    updatePosition();

    window.addEventListener("scroll", scheduleUpdate, {
      passive: true,
      capture: true,
    });
    window.addEventListener("resize", scheduleUpdate);

    const observer = new ResizeObserver(scheduleUpdate);
    observer.observe(container);
    observer.observe(anchor);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate, true);
      window.removeEventListener("resize", scheduleUpdate);
      observer.disconnect();
    };
  }, []);

  const allProducts = useSelector(
    (state: RootState) => state.products.products,
  );

  const products = allProducts.filter((item) => item.status === true);
  useEffect(() => {
    let active = true;

    getProductsAPI()
      .then((latestProducts) => {
        if (active) dispatch(setProducts(latestProducts));
      })
      .catch((error) => {
        console.error("No se pudieron actualizar los descuentos de productos:", error);
      });

    return () => {
      active = false;
    };
  }, [dispatch]);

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
  const [promotionChoice, setPromotionChoice] = useState<{
    fingerprint: string;
    selectedIds: string[];
  } | null>(null);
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

  const promotions = useSelector(
    (state: RootState) => state.promotion.promotions,
  );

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

  const findPromotionMatch = (
    promotion: Promotion,
    availableItems: Map<string, number>,
  ): PromotionMatch | null => {
    if (!promotion.status || !promotion.items.length) {
      return null;
    }

    const selections: PromotionSelection[] = [];

    const consumed = new Map<string, number>();

    for (
      let groupIndex = 0;
      groupIndex < promotion.items.length;
      groupIndex++
    ) {
      const group = promotion.items[groupIndex];

      let remainingGroupQuantity = group.quantity;

      for (const productId of group.product_ids) {
        if (remainingGroupQuantity <= 0) {
          break;
        }

        const available = Math.max(
          0,
          (availableItems.get(productId) ?? 0) - (consumed.get(productId) ?? 0),
        );

        if (available <= 0) {
          continue;
        }

        const quantityToUse = Math.min(available, remainingGroupQuantity);

        if (quantityToUse > 0) {
          selections.push({
            promotion_item_id: group.id,
            product_id: productId,
            quantity: quantityToUse,
          });

          consumed.set(
            productId,
            (consumed.get(productId) ?? 0) + quantityToUse,
          );

          remainingGroupQuantity -= quantityToUse;
        }
      }

      if (remainingGroupQuantity > 0) {
        return null;
      }
    }

    consumed.forEach((quantity, productId) => {
      const current = availableItems.get(productId) ?? 0;

      availableItems.set(productId, current - quantity);
    });

    return {
      promotion,
      selections,
      quantity: 1,
    };
  };

  const getPromotionFingerprint = (orderItems: OrderItemForm[]) =>
    orderItems
      .map((item) => `${item.product_id}:${item.quantity}`)
      .sort()
      .join("|");

  const getPromotionConflicts = (orderItems: OrderItemForm[]): Promotion[] => {
    const stock = new Map<string, number>();
    orderItems.forEach((item) =>
      stock.set(
        item.product_id,
        (stock.get(item.product_id) ?? 0) + item.quantity,
      ),
    );
    const candidates = promotions
      .map((promotion) => {
        const available = new Map(stock);
        const selections: PromotionSelection[] = [];
        while (true) {
          const match = findPromotionMatch(promotion, available);
          if (!match) break;
          selections.push(...match.selections);
        }
        return { promotion, selections };
      })
      .filter((candidate) => candidate.selections.length > 0);
    const conflicts = new Set<string>();
    for (let i = 0; i < candidates.length; i++) {
      for (let j = i + 1; j < candidates.length; j++) {
        const consumed = new Map<string, number>();
        [...candidates[i].selections, ...candidates[j].selections].forEach(
          (selection) => {
            consumed.set(
              selection.product_id,
              (consumed.get(selection.product_id) ?? 0) + selection.quantity,
            );
          },
        );
        if (
          [...consumed].some(
            ([id, quantity]) => quantity > (stock.get(id) ?? 0),
          )
        ) {
          conflicts.add(candidates[i].promotion.id);
          conflicts.add(candidates[j].promotion.id);
        }
      }
    }
    return candidates
      .map((candidate) => candidate.promotion)
      .filter((promotion) => conflicts.has(promotion.id));
  };

  const getAppliedPromotions = (
    orderItems: OrderItemForm[],
    selectedIds: string[] = [],
    resolveConflicts = false,
  ): AppliedPromotion[] => {
    if (!orderItems.length || !promotions.length) return [];

    const availableItems = new Map<string, number>();
    orderItems.forEach((item) =>
      availableItems.set(
        item.product_id,
        (availableItems.get(item.product_id) ?? 0) + item.quantity,
      ),
    );

    const orderedPromotions = [...promotions].sort((a, b) => {
      const aSelected = selectedIds.includes(a.id) ? 1 : 0;
      const bSelected = selectedIds.includes(b.id) ? 1 : 0;
      return bSelected - aSelected;
    });
    const result: AppliedPromotion[] = [];

    for (const promotion of orderedPromotions) {
      if (
        resolveConflicts &&
        !selectedIds.includes(promotion.id) &&
        getPromotionConflicts(orderItems).some(
          (item) => item.id === promotion.id,
        )
      )
        continue;
      let quantity = 0;
      const selections: PromotionSelection[] = [];
      while (true) {
        const match = findPromotionMatch(promotion, availableItems);
        if (!match) break;
        quantity += match.quantity;
        selections.push(...match.selections);
      }
      if (quantity)
        result.push({
          promotion,
          quantity,
          selections,
          totalPrice: promotion.price * quantity,
        });
    }
    return result;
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

          const appliedPromotions = getAppliedPromotions(
            values.items,
            promotionChoice?.fingerprint ===
              getPromotionFingerprint(values.items)
              ? promotionChoice.selectedIds
              : [],
            promotionChoice?.fingerprint ===
              getPromotionFingerprint(values.items),
          );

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

        const appliedPromotions = getAppliedPromotions(
          values.items,
          promotionChoice?.fingerprint === getPromotionFingerprint(values.items)
            ? promotionChoice.selectedIds
            : [],
          promotionChoice?.fingerprint ===
            getPromotionFingerprint(values.items),
        );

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

        const addPromotion = (promotion: Promotion) => {
          const availableItems = new Map<string, number>();
          values.items.forEach((item) => {
            availableItems.set(
              item.product_id,
              (availableItems.get(item.product_id) ?? 0) + item.quantity,
            );
          });

          const match = findPromotionMatch(promotion, availableItems);
          if (!match) {
            showAlert(
              `Para aplicar la promoción "${promotion.name}", agregá los productos necesarios a la comanda.`,
              "error",
            );
          }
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
            <MainOrder ref={mainOrderRef}>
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
                />
              </OrderCreatePanel>

              <OrderSummaryAnchor
                ref={summaryAnchorRef}
                className={
                  mobileSection === "order" ? "mobile-active" : "mobile-hidden"
                }
              >
                <OrderCreatePanel
                  className="order-summary-panel"
                  $fixed={summaryLayout.mode === "fixed"}
                  $atBottom={summaryLayout.mode === "bottom"}
                  $fixedLeft={summaryLayout.left}
                  $fixedWidth={summaryLayout.width}
                >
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
            {(() => {
              const fingerprint = getPromotionFingerprint(values.items);
              const conflicts = getPromotionConflicts(values.items);
              const resolved = promotionChoice?.fingerprint === fingerprint;
              if (!conflicts.length || resolved) return null;
              return (
                <ModalForm
                  isOpen
                  title="Elegir promoción"
                  onClose={() =>
                    setPromotionChoice({ fingerprint, selectedIds: [] })
                  }
                >
                  <PromotionChoiceContent>
                    <p>
                      Hay promociones que utilizan algunas de las mismas
                      unidades. Elegí cuál querés aplicar:
                    </p>
                    {conflicts.map((promotion) => (
                      <PromotionChoiceCard key={promotion.id}>
                        <div>
                          <strong>{promotion.name}</strong>
                          <span>
                            ${promotion.price.toLocaleString("es-AR")}
                          </span>
                        </div>
                        <PromotionChoiceButton
                          type="button"
                          onClick={() =>
                            setPromotionChoice({
                              fingerprint,
                              selectedIds: [promotion.id],
                            })
                          }
                        >
                          Elegir esta promoción
                        </PromotionChoiceButton>
                      </PromotionChoiceCard>
                    ))}
                    <PromotionChoiceActions>
                      <PromotionChoiceButton
                        type="button"
                        $secondary
                        onClick={() =>
                          setPromotionChoice({
                            fingerprint,
                            selectedIds: [],
                          })
                        }
                      >
                        No aplicar ninguna
                      </PromotionChoiceButton>
                    </PromotionChoiceActions>
                  </PromotionChoiceContent>
                </ModalForm>
              );
            })()}
          </OrderCreateModal>
        );
      }}
    </Formik>
  );
};

export default ModalOrderCreate;

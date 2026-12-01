import * as Yup from "yup";
import type { IOrder, OrderFormValues } from "../../interfaces/Order";

export const OrderSchema = Yup.object({
  customer_name: Yup.string().max(120).optional(),
  customer_phone: Yup.string().trim().max(30, "El teléfono no puede superar los 30 caracteres").test("valid-phone", "Ingresá un teléfono válido (8 a 15 dígitos)", (value) => !value || (value.replace(/\D/g, "").length >= 8 && value.replace(/\D/g, "").length <= 15 && /^[0-9+()\s-]+$/.test(value))).optional(),
  observations: Yup.string()
    .max(500, "Las observaciones no pueden superar los 500 caracteres")
    .optional(),

  items: Yup.array()
    .of(
      Yup.object({
        product_id: Yup.string().optional(),
        promotion_id: Yup.string().nullable().optional(),
        removed_ingredients: Yup.array().of(Yup.string()).default([]),
        garnish: Yup.string().optional(),
        quantity: Yup.number()
          .required("La cantidad es obligatoria")
          .integer("La cantidad debe ser un número entero")
          .min(1, "La cantidad debe ser mayor a 0"),
      }).test(
        "product-or-promotion",
        "Seleccioná un producto o una promoción",
        (item) => Boolean(item?.product_id || item?.promotion_id),
      ),
    )
    .ensure(),

  extra_items: Yup.array()
    .of(
      Yup.object({
        name: Yup.string().trim().required("El extra necesita una descripción"),
        price: Yup.number()
          .typeError("El precio del extra debe ser un número")
          .min(0, "El precio del extra no puede ser negativo")
          .required("El precio del extra es obligatorio"),
        quantity: Yup.number()
          .typeError("La cantidad del extra debe ser un número")
          .integer("La cantidad del extra debe ser un número entero")
          .min(1, "La cantidad del extra debe ser mayor a 0")
          .required("La cantidad del extra es obligatoria"),
      }),
    )
    .ensure(),

  method_payment: Yup.string().required("Seleccioná un método de pago"),

  status_payment: Yup.string()
    .oneOf(
      ["pending", "partially_paid", "paid", "cancelled"],
      "Seleccioná un estado de pago válido",
    )
    .required("Seleccioná el estado del pago"),

  delivery_time: Yup.string().optional(),

  payments: Yup.array()
    .of(
      Yup.object({
        method_payment: Yup.string()
          .oneOf(["cash", "transfer", "qr", "debit_card", "mercado_pago"])
          .required("Seleccioná un medio de pago"),
        amount: Yup.number()
          .typeError("El importe del pago debe ser un número")
          .moreThan(0, "El importe de cada pago debe ser mayor a cero")
          .required("Ingresá el importe del pago"),
      }),
    )
    .ensure(),

  status: Yup.boolean().required(),
}).test(
  "items-or-extras",
  "La comanda debe tener al menos un producto, promoción o producto extra agregado",
  (order) => Boolean(order?.items?.length || order?.extra_items?.length),
);
export const getOrderInitialValues = (order: IOrder): OrderFormValues => ({
  order_number: order.order_number ?? 1,
  customer_name: order.customer_name ?? "",
  customer_phone: order.customer_phone ?? "",
  observations: order.observations ?? "",

  items:
    order.items?.map((item) => ({
      product_id: item.product_id ?? "",
      promotion_id: item.promotion_id ?? null,
      quantity: item.quantity,
      garnish: item.garnish ?? undefined,
      removed_ingredients: item.removed_ingredients ?? [],
    })) ?? [],

  method_payment: order.method_payment ?? "cash",
  status_payment: order.status_payment ?? "pending",

  discount_type:
    order.discount_type === "percent" || order.discount_type === "amount"
      ? order.discount_type
      : "",

  discount_value: Number(order.discount_value ?? 0),
  delivery_time: order.delivery_time ?? "",
  status: order.status ?? true,

  extra_items: (order.extra_items?.length
    ? order.extra_items
    : (order.items ?? [])
        .filter((item) => item.item_type === "extra")
        .map((item) => ({
          name: item.name ?? "",
          price: Number(item.unit_price ?? 0),
          quantity: Number(item.quantity ?? 1),
        }))
  ).map((extra) => ({
    name: extra.name ?? "",
    price: Number(extra.price ?? 0),
    quantity: Number(extra.quantity ?? 1),
  })),

  payments: (order.payments?.length
    ? order.payments
    : order.status_payment === "paid"
      ? [
          {
            method_payment: order.method_payment ?? "cash",
            amount: Number(order.total_price ?? 0),
          },
        ]
      : []
  ).map((payment) => ({
    method_payment: payment.method_payment,
    amount: Number(payment.amount ?? 0),
  })),
});

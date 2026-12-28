import { useMemo, useState } from "react";
import {
  CalendarBlankIcon,
  UserIcon,
  CheckCircleIcon,
  CreditCardIcon,
  TruckIcon,
  PackageIcon,
  WalletIcon,
  ChatCircleDotsIcon,
  MoneyIcon,
  ArrowsLeftRightIcon,
  QrCodeIcon,
  ForkKnifeIcon,
  HamburgerIcon,
  WineIcon,
  GiftIcon,
  TagIcon,
} from "@phosphor-icons/react";

import type { IOrder } from "../../../interfaces/Order.ts";
import { getDateOnly } from "../../Utils/Formats.tsx";

import {
  OrderOptions,
  OrderContextBar,
  ContextItem,
  ContextIcon,
  ContextText,
  OrderColumns,
  ProductsPanel,
  PanelTabs,
  PanelTab,
  PanelContent,
  OrderItemList,
  OrderItemCard,
  OrderItemImage,
  OrderItemContent,
  OrderItemHeading,
  ItemMetadata,
  ItemChips,
  ItemChip,
  EmptyOrderDetail,
  SummaryPanel,
  SummaryHeader,
  SummaryBlock,
  SummaryRow,
  SummaryTotal,
  PaymentRow,
  PaymentIcon,
  ObservationContent,
  SectionEyebrow,
} from "./ModalOrderOptionsStyles.ts";

interface Props {
  order: IOrder | null;
}

type DetailTab = "products" | "extras";

const money = (value: number) =>
  new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Number(value) || 0);

const paymentNames: Record<string, string> = {
  cash: "Efectivo",
  transfer: "Transferencia",
  qr: "QR",
  debit: "Débito",
  debit_card: "Débito",
  mercado_pago: "Mercado Pago",
  pending: "Pendiente",
};

const paymentIcons = {
  cash: <MoneyIcon />,
  transfer: <ArrowsLeftRightIcon />,
  qr: <QrCodeIcon />,
  debit: <CreditCardIcon />,
  debit_card: <CreditCardIcon />,
  mercado_pago: <WalletIcon />,
};

const paymentStatusNames: Record<string, string> = {
  paid: "Pagada",
  pending: "Pendiente",
  partially_paid: "Pago parcial",
  cancelled: "Cancelada",
};

const formatCreatedAt = (value: string) => {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return getDateOnly(value);
  return new Intl.DateTimeFormat("es-AR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
};

export default function ModalOrderOptions({ order }: Props) {
  const [activeTab, setActiveTab] = useState<DetailTab>("products");

  const payments = useMemo(
    () =>
      order?.payments?.length
        ? order.payments
        : order?.method_payment && order.method_payment !== "pending"
          ? [{ method_payment: order.method_payment, amount: order.total_price }]
          : [],
    [order],
  );

  if (!order) return null;

  const extras = order.extra_items ?? [];
  const itemSubtotal = (order.items ?? []).reduce(
    (sum, item) => sum + Number(item.subtotal ?? item.unit_price * item.quantity),
    0,
  );
  const extrasAreItems = (order.items ?? []).some((item) => item.item_type === "extra");
  const extrasSubtotal = extrasAreItems
    ? 0
    : extras.reduce(
        (sum, extra) => sum + Number(extra.price) * Number(extra.quantity),
        0,
      );
  const subtotal = itemSubtotal + extrasSubtotal;
  const discountAmount = order.discount_value
    ? order.discount_type === "percent"
      ? (subtotal * Number(order.discount_value)) / 100
      : Number(order.discount_value)
    : 0;
  const createdAt = formatCreatedAt(order.created_at);
  const totalItems = (order.items ?? []).reduce(
    (sum, item) => sum + Number(item.quantity || 0),
    0,
  );

  return (
    <OrderOptions>
      <OrderContextBar>
        <ContextItem>
          <ContextIcon><UserIcon /></ContextIcon>
          <ContextText>
            <span>Cliente</span>
            <strong>{order.customer_name?.trim() || "Sin nombre"}</strong>
            {order.customer_phone ? <small>{order.customer_phone}</small> : null}
          </ContextText>
        </ContextItem>
        <ContextItem>
          <ContextIcon><TruckIcon /></ContextIcon>
          <ContextText>
            <span>Entrega</span>
            <strong>{order.delivery_time?.trim() || "Sin especificar"}</strong>
          </ContextText>
        </ContextItem>
        <ContextItem>
          <ContextIcon><CheckCircleIcon /></ContextIcon>
          <ContextText>
            <span>Estado de la comanda</span>
            <strong className={order.status ? "active" : "inactive"}>
              {order.status ? "Activa" : "Inactiva"}
            </strong>
          </ContextText>
        </ContextItem>
      </OrderContextBar>

      <OrderColumns>
        <ProductsPanel>
          <PanelTabs role="tablist" aria-label="Información de la comanda">
            <PanelTab
              type="button"
              role="tab"
              aria-selected={activeTab === "products"}
              $active={activeTab === "products"}
              onClick={() => setActiveTab("products")}
            >
              <PackageIcon /> Productos <span>{order.items?.length ?? 0}</span>
            </PanelTab>
            <PanelTab
              type="button"
              role="tab"
              aria-selected={activeTab === "extras"}
              $active={activeTab === "extras"}
              onClick={() => setActiveTab("extras")}
            >
              <TagIcon /> Extras y notas
              {(extras.length > 0 || order.observations) ? <i /> : null}
            </PanelTab>
          </PanelTabs>

          <PanelContent>
            {activeTab === "products" ? (
              order.items?.length ? (
                <OrderItemList>
                  {order.items.map((item, index) => {
                    const extendedItem = item as typeof item & {
                      image?: string;
                      image_url?: string;
                      product_image?: string;
                    };
                    const productImage = extendedItem.image_url ?? extendedItem.image ?? extendedItem.product_image;
                    const isPromotion = item.item_type === "promotion";
                    const itemTotal = Number(item.subtotal ?? item.unit_price * item.quantity);

                    return (
                      <OrderItemCard key={item.id ?? index}>
                        <OrderItemImage>
                          {productImage ? (
                            <img src={productImage} alt={item.name || "Producto"} />
                          ) : isPromotion ? <GiftIcon /> : <HamburgerIcon />}
                        </OrderItemImage>
                        <OrderItemContent>
                          <OrderItemHeading>
                            <div>
                              <strong>{item.name || (isPromotion ? "Promoción" : "Producto")}</strong>
                              <span>{money(item.unit_price)} c/u</span>
                            </div>
                            <b>{money(itemTotal)}</b>
                          </OrderItemHeading>
                          <ItemMetadata>
                            <span><ForkKnifeIcon /> {item.quantity} {item.quantity === 1 ? "unidad" : "unidades"}</span>
                            {item.garnish ? <span><ForkKnifeIcon /> Guarnición: {item.garnish}</span> : null}
                          </ItemMetadata>
                          {(item.ingredients?.length || item.removed_ingredients?.length) ? (
                            <ItemChips>
                              {(item.ingredients ?? []).filter((ingredient) => !(item.removed_ingredients ?? []).includes(ingredient)).map((ingredient) => (
                                <ItemChip key={`ingredient-${item.id}-${ingredient}`}>{ingredient}</ItemChip>
                              ))}
                              {(item.removed_ingredients ?? []).map((ingredient) => (
                                <ItemChip key={`removed-${item.id}-${ingredient}`} $removed>Sin {ingredient}</ItemChip>
                              ))}
                            </ItemChips>
                          ) : null}
                          {item.promotion_selections?.length ? (
                            <ItemMetadata>
                              <span>Incluye:</span>
                              {item.promotion_selections.map((selection, selectionIndex) => (
                                <span key={`${item.id}-selection-${selectionIndex}`}>
                                  {selection.product_name ?? selection.name ?? selection.product_id} × {selection.quantity}
                                </span>
                              ))}
                            </ItemMetadata>
                          ) : null}
                        </OrderItemContent>
                      </OrderItemCard>
                    );
                  })}
                </OrderItemList>
              ) : (
                <EmptyOrderDetail>Esta comanda no tiene productos registrados.</EmptyOrderDetail>
              )
            ) : (
              <div className="extras-content">
                <SectionEyebrow>EXTRAS AGREGADOS</SectionEyebrow>
                {extras.length ? (
                  <OrderItemList>
                    {extras.map((extra, index) => {
                      const extendedExtra = extra as typeof extra & { image?: string; image_url?: string };
                      const extraImage = extendedExtra.image_url ?? extendedExtra.image;
                      return (
                        <OrderItemCard key={`${extra.name}-${index}`}>
                          <OrderItemImage>
                            {extraImage ? <img src={extraImage} alt={extra.name} /> : <WineIcon />}
                          </OrderItemImage>
                          <OrderItemContent>
                            <OrderItemHeading>
                              <div><strong>{extra.name}</strong><span>{extra.quantity} × {money(extra.price)}</span></div>
                              <b>{money(extra.price * extra.quantity)}</b>
                            </OrderItemHeading>
                          </OrderItemContent>
                        </OrderItemCard>
                      );
                    })}
                  </OrderItemList>
                ) : <EmptyOrderDetail>No hay extras en esta comanda.</EmptyOrderDetail>}

                <SectionEyebrow>OBSERVACIONES</SectionEyebrow>
                {order.observations?.trim() ? (
                  <ObservationContent><ChatCircleDotsIcon />{order.observations}</ObservationContent>
                ) : <EmptyOrderDetail>No se registraron observaciones.</EmptyOrderDetail>}
              </div>
            )}
          </PanelContent>
          <div className="items-footnote">{totalItems} {totalItems === 1 ? "unidad" : "unidades"} en la comanda</div>
        </ProductsPanel>

        <SummaryPanel>
          <SummaryHeader><WalletIcon /><h3>Resumen de la comanda</h3></SummaryHeader>
          <SummaryBlock>
            <SummaryRow><span>Subtotal</span><strong>{money(subtotal)}</strong></SummaryRow>
            <SummaryRow>
              <span>Descuento{order.discount_type === "percent" && order.discount_value ? ` (${order.discount_value}%)` : ""}</span>
              <strong className="discount">− {money(discountAmount)}</strong>
            </SummaryRow>
            <SummaryTotal><span>Total</span><strong>{money(order.total_price)}</strong></SummaryTotal>
          </SummaryBlock>

          <SummaryHeader className="payment-heading"><CreditCardIcon /><h3>Pago</h3></SummaryHeader>
          <SummaryBlock className="payment-details">
            <SummaryRow>
              <span>Estado</span>
              <strong className={`payment-status ${order.status_payment}`}>
                <CheckCircleIcon /> {paymentStatusNames[order.status_payment] ?? order.status_payment}
              </strong>
            </SummaryRow>
            <SectionEyebrow>MÉTODOS DE PAGO</SectionEyebrow>
            {payments.length ? payments.map((payment, index) => (
              <PaymentRow key={`${payment.method_payment}-${index}`}>
                <span>
                  <PaymentIcon>{paymentIcons[payment.method_payment as keyof typeof paymentIcons] ?? <CreditCardIcon />}</PaymentIcon>
                  {paymentNames[payment.method_payment] ?? payment.method_payment}
                </span>
                <strong>{money(payment.amount)}</strong>
              </PaymentRow>
            )) : <p className="no-payment">Sin pagos registrados</p>}
            <SummaryRow className="created-date">
              <span><CalendarBlankIcon /> Fecha de creación</span>
              <strong>{createdAt}</strong>
            </SummaryRow>
          </SummaryBlock>
        </SummaryPanel>
      </OrderColumns>
    </OrderOptions>
  );
}

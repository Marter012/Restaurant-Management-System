import { CalendarBlankIcon, CheckCircleIcon, CubeIcon, StackIcon, TagIcon, ForkKnifeIcon, CoffeeIcon, TextAlignLeftIcon, SquaresFourIcon } from "@phosphor-icons/react";
import type { Promotion } from "../../../interfaces/Promotion";
import type { Product } from "../../../interfaces/Product";
import { getProductImage, getProductFallbackImage } from "../../Utils/productImage.ts";
import { PromotionOptions, PromotionMetrics, PromotionMetric, PromotionItems, PromotionItem } from "./ModalPromotionStyles";

interface Props { promotion: Promotion; getProductName: (id: string) => string; products: Product[]; }
const normalize = (value?: string) => (value || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export default function ModalPromotionOptions({ promotion, getProductName, products }: Props) {
  const firstLinkedProduct = promotion.items.flatMap((item) => item.product_ids).map((id) => products.find((product) => product.id === id)).find(Boolean);
  const promotionFallback = firstLinkedProduct ? getProductImage(firstLinkedProduct.image, firstLinkedProduct.category) : "/images/Products.png";
  const totalUnits = promotion.items.reduce((total, item) => total + (Number(item.quantity) || 0), 0);
  const totalProducts = promotion.items.reduce((total, item) => total + item.product_ids.length, 0);

  return (
    <PromotionOptions>
      <section className="promotion-hero">
        <img className="promotion-hero-image" src={promotion.image || promotionFallback} alt={promotion.name}
          onError={(event) => { event.currentTarget.src = firstLinkedProduct ? getProductFallbackImage(firstLinkedProduct.category) : "/images/Products.png"; }} />
        <div className="promotion-hero-shade" />
        <div className="promotion-hero-content">
          <span className="promotion-kind"><TagIcon weight="duotone" opacity={0.14} /> Promoción</span>
          <h2>{promotion.name}</h2>
          <p>{promotion.description || "Promoción especial"}</p>
          <div className="promotion-hero-statuses">
            <span className={`promotion-detail-status ${promotion.status ? "is-active" : "is-inactive"}`}><CheckCircleIcon weight="duotone" opacity={0.14} />{promotion.status ? "Activa" : "Inactiva"}</span>
            <span className="promotion-availability"><CalendarBlankIcon weight="duotone" opacity={0.14} />{promotion.status ? "Disponible para ventas" : "No disponible para ventas"}</span>
          </div>
        </div>
      </section>

      <PromotionMetrics>
        <PromotionMetric>
          <span className="metric-icon"><TagIcon weight="duotone" opacity={0.14} /></span>
          <div><small>Precio de venta</small><strong>${promotion.price.toLocaleString("es-AR")}</strong></div>
        </PromotionMetric>
        <PromotionMetric>
          <span className="metric-icon"><CubeIcon weight="duotone" opacity={0.14} /></span>
          <div><small>Productos incluidos</small><strong>{totalProducts} {totalProducts === 1 ? "producto" : "productos"}</strong></div>
        </PromotionMetric>
        <PromotionMetric>
          <span className="metric-icon"><StackIcon weight="duotone" opacity={0.14} /></span>
          <div><small>Cantidad total</small><strong>{totalUnits} {totalUnits === 1 ? "unidad" : "unidades"}</strong></div>
        </PromotionMetric>
      </PromotionMetrics>

      <div className="promotion-description-row"><span className="promotion-description-icon"><TextAlignLeftIcon weight="duotone" opacity={0.14} /></span><strong>Descripción</strong><span className="promotion-description-value">{promotion.description || "Sin descripción cargada."}</span></div>
      <PromotionItems>
        <div className="promotion-products-title"><span className="promotion-products-title-icon"><SquaresFourIcon weight="duotone" opacity={0.14} /></span><h3>Productos de la promoción</h3></div>
        <div className="promotion-groups-list">
          {promotion.items.map((item) => {
            const isDrink = normalize(item.name).includes("bebida");
            return <PromotionItem key={item.id}>
              <div className="promotion-group-meta"><span className="promotion-group-icon" aria-hidden="true">{isDrink ? <CoffeeIcon weight="duotone" opacity={0.14} /> : <ForkKnifeIcon weight="duotone" opacity={0.14} />}</span>
                <div className="promotion-group-label"><strong>{item.name}</strong><span>{item.quantity} {Number(item.quantity) === 1 ? "unidad" : "unidades"} a elegir</span></div>
              </div>
              <div className="promotion-detail-products">{item.product_ids.map((id) => <span className="promotion-product-chip" key={id}>{getProductName(id)}</span>)}</div>
            </PromotionItem>;
          })}
        </div>
      </PromotionItems>
    </PromotionOptions>
  );
}

import {
  TagIcon,
  PercentIcon,
  ArrowRightIcon
} from "../../utils/icons.ts";
import type { StorePromotion } from "../../types/store.ts";
import { PromotionSection, PromotionGrid, PromotionCard } from "./PromotionsStyles.ts";
import { money } from "../../utils/money.ts";
import type { StoreProduct } from "../../types/store.ts";
import { storePromotionImage } from "../../utils/images.ts";

export const Promotions = ({ items, products, onSelect }: { items: StorePromotion[]; products: StoreProduct[]; onSelect: (promotion: StorePromotion) => void }) => {
  if (!items.length) return null;
  return <PromotionSection id="promociones">
    <header><span><TagIcon /> OFERTAS PARA VOS</span><h2>Promociones vigentes</h2><p>Elegí una promoción y personalizá los productos que incluye.</p></header>
    <PromotionGrid>
      {items.map(promotion => <PromotionCard key={promotion.id} as="button" type="button" onClick={() => onSelect(promotion)} aria-label={`Configurar ${promotion.name}`}>
        <div className="image-wrap"><img src={storePromotionImage(promotion, products)} alt={`Comida incluida en ${promotion.name}`} loading="lazy" onError={event => { event.currentTarget.src = "/assets/product-placeholder.svg"; }}/><span className="promotion-mark"><PercentIcon /> PROMO</span><span className="promotion-icon"><TagIcon /></span></div>
        <div className="content"><h3>{promotion.name}</h3><p>{promotion.description}</p><small>Elegí los productos incluidos en esta promoción.</small><strong>{money(promotion.price)}</strong><span className="select-promotion">Elegir promoción <ArrowRightIcon size={16}/></span></div>
      </PromotionCard>)}
    </PromotionGrid>
  </PromotionSection>;
};

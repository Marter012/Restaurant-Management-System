import {
  CheckCircleIcon,
  WarningCircleIcon,
  ForkKnifeIcon,
  TagIcon,
  PackageIcon,
  ChefHatIcon,
} from "@phosphor-icons/react";

import {
  ProductOptionsContainer,
  ProductHero,
  ProductHeroImage,
  ProductHeroOverlay,
  ProductHeroContent,
  ProductCategoryLabel,
  ProductStatusLine,
  ProductStatus,
  ProductMetrics,
  ProductMetric,
  ProductFacts,
  ProductFact,
  ProductChipList,
  ProductChip,
} from "./ModalProductStyles.ts";
import type { Product } from "../../../interfaces/Product.ts";
import {
  getProductImage,
  getProductFallbackImage,
} from "../../Utils/productImage.ts";

interface ModalProductOptionsProps {
  product: Product;
}

type ProductExtended = Product & {
  ingredients?: string[] | string | null;
  garnish_options?: string[] | string | null;
};

const parseOptions = (
  value: string[] | string | null | undefined,
): string[] => {
  if (!value) return [];
  if (Array.isArray(value))
    return value.map((item) => item.trim()).filter(Boolean);

  try {
    const parsed: unknown = JSON.parse(value);
    if (Array.isArray(parsed)) {
      return parsed
        .filter((item): item is string => typeof item === "string")
        .map((item) => item.trim())
        .filter(Boolean);
    }
  } catch {
    return value
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
  }

  return [];
};

const ModalProductOptions = ({ product }: ModalProductOptionsProps) => {
  const details = product as ProductExtended;
  const ingredients = parseOptions(details.ingredients);
  const garnishes = parseOptions(details.garnish_options);
  const hasStock = product.quantity > 0;
  const price = Number(product.price || 0).toLocaleString("es-AR");

  return (
    <ProductOptionsContainer>
      <ProductHero>
        <ProductHeroImage
          src={getProductImage(product.image, product.category)}
          alt={product.name}
          onError={(event) => {
            event.currentTarget.onerror = null;
            event.currentTarget.src = getProductFallbackImage(product.category);
          }}
        />
        <ProductHeroOverlay />
        <ProductHeroContent>
          <ProductCategoryLabel>
            <ForkKnifeIcon size={19} />
            {product.category || "Sin categoría"}
          </ProductCategoryLabel>
          <h2>{product.name}</h2>
          <p>{product.description?.trim() || "Sin descripción cargada."}</p>
          <ProductStatusLine>
            <ProductStatus $tone={product.status ? "success" : "danger"}>
              {product.status ? <CheckCircleIcon /> : <WarningCircleIcon />}
              {product.status ? "Producto activo" : "Producto inactivo"}
            </ProductStatus>
            <ProductStatus $tone={hasStock ? "success" : "danger"}>
              {hasStock ? <CheckCircleIcon /> : <WarningCircleIcon />}
              {hasStock ? "Disponible" : "Sin stock"}
            </ProductStatus>
          </ProductStatusLine>
        </ProductHeroContent>
      </ProductHero>

      <ProductMetrics>
        <ProductMetric>
          <div className="metric-icon" aria-hidden="true">
            <TagIcon />
          </div>
          <div className="metric-copy">
            <span>Precio de venta</span>
            <strong>$ {price}</strong>
          </div>
        </ProductMetric>
        <ProductMetric>
          <div className="metric-icon" aria-hidden="true">
            <PackageIcon />
          </div>
          <div className="metric-copy">
            <span>Stock disponible</span>
            <strong>
              {product.quantity}{" "}
              {product.quantity === 1 ? "unidad" : "unidades"}
            </strong>
          </div>
        </ProductMetric>
        <ProductMetric>
          <div className="metric-icon" aria-hidden="true">
            <ForkKnifeIcon />
          </div>
          <div className="metric-copy">
            <span>Guarniciones</span>
            <strong>{details.has_garnish ? "Sin costo" : "No incluye"}</strong>
            <span>
              {garnishes.length
                ? `${garnishes.length} opciones asociadas`
                : "Selección desde el catálogo"}
            </span>
          </div>
        </ProductMetric>
      </ProductMetrics>

      <ProductFacts>
        <ProductFact>
          <div className="fact-mark" aria-hidden="true">
            <ChefHatIcon />
          </div>
          <div className="fact-copy">
            <h3>Ingredientes</h3>
            {ingredients.length ? (
              <ProductChipList>
                {ingredients.map((ingredient, index) => (
                  <ProductChip key={`${ingredient}-${index}`}>
                    {ingredient}
                  </ProductChip>
                ))}
              </ProductChipList>
            ) : (
              <p>Sin ingredientes cargados.</p>
            )}
          </div>
        </ProductFact>
      </ProductFacts>
    </ProductOptionsContainer>
  );
};

export default ModalProductOptions;

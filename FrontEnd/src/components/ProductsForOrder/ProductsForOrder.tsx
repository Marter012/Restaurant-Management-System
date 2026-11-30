import { useMemo, useState } from "react";

import type { ProductsForOrderProps, Product } from "../../interfaces/Product";
import type { Promotion } from "../../interfaces/Promotion";

import {
  ProductsSection,
  SearchInput,
  ProductGrid,
  ProductCard,
  ModalOverlay,
  PromotionModal,
  GarnishModal,
  CategorySelect,
  ProductsToolbar,
  ProductQuantityControls,
  PromotionCategoryCollage,
} from "./ProductsForOrderStyles.ts";

import { useSelector } from "react-redux";
import type { RootState } from "../../store/store.ts";
import { getProductFallbackImage, getProductImage } from "../Utils/productImage.ts";

const ProductsForOrder = ({
  products,
  items,
  addProduct,
  increaseQuantity,
  decreaseQuantity,
  addPromotion,
  allowOutOfStock = false,
  unavailableIngredients = [],
}: ProductsForOrderProps) => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Todos");

  const [showPromotionInfo, setShowPromotionInfo] = useState(false);

  const [selectedPromotion, setSelectedPromotion] =
    useState<Promotion | null>(null);

  const [selectedGarnishProduct, setSelectedGarnishProduct] =
    useState<Product | null>(null);

  const [garnishChoice, setGarnishChoice] = useState("");

  const promotions = useSelector(
    (state: RootState) => state.promotion.promotions,
  );

  const categories = [
    "Todos",
    ...Array.from(
      new Set(products.map((product) => product.category)),
    ).sort((a, b) => a.localeCompare(b, "es")),
    "Promociones",
  ];

  const normalizeSearch = (value: unknown) =>
    String(value ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("es");

  const filteredProducts = useMemo(() => {
    const term = normalizeSearch(search);
    return products.filter((product) => {
      const searchableText = [
        product.name,
        product.category,
        product.description,
        product.price,
        product.quantity,
        ...(product.ingredients ?? []),
        ...(product.garnish_options ?? []),
        JSON.stringify(product),
      ].join(" ");
      return (allowOutOfStock || product.quantity > 0) &&
        (!term || normalizeSearch(searchableText).includes(term)) &&
        (category === "Todos" || product.category === category);
    });
  }, [products, search, category, allowOutOfStock]);

  const filteredPromotions = useMemo(() => {
    const term = normalizeSearch(search);
    return promotions.filter((promotion) => {
      const searchableText = [
        promotion.name,
        promotion.description,
        promotion.price,
        ...(promotion.items ?? []).flatMap((item) => [
          item.name,
          item.quantity,
          ...(item.product_ids ?? []).map((id) =>
            products.find((product) => product.id === id)?.name ?? id
          ),
        ]),
        JSON.stringify(promotion),
      ].join(" ");
      return promotion.status && (!term || normalizeSearch(searchableText).includes(term));
    });
  }, [promotions, search, products]);

  const handlePromotionClick = (promotion: Promotion) => {
    setSelectedPromotion(promotion);
    setShowPromotionInfo(true);
  };

  const confirmPromotion = () => {
    if (!selectedPromotion) return;

    addPromotion(selectedPromotion);

    setShowPromotionInfo(false);
    setSelectedPromotion(null);
  };

  const closePromotionModal = () => {
    setShowPromotionInfo(false);
    setSelectedPromotion(null);
  };

  const closeGarnishModal = () => {
    setSelectedGarnishProduct(null);
    setGarnishChoice("");
  };

  const confirmGarnish = () => {
    if (!selectedGarnishProduct || !garnishChoice) return;

    addProduct(selectedGarnishProduct, garnishChoice);

    closeGarnishModal();
  };

  const showPromotions =
    category === "Todos" || category === "Promociones";

  const showProducts = category !== "Promociones";

  return (
    <>
      <ProductsSection>
        <ProductsToolbar>
          <SearchInput
            type="text"
            placeholder="Buscar producto o promoción..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

          <CategorySelect
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            {categories.map((item) => (
              <option key={item} value={item}>
                {item === "Todos" ? "Categoría: Todos" : item}
              </option>
            ))}
          </CategorySelect>
        </ProductsToolbar>

        <ProductGrid>
          {showProducts &&
            filteredProducts.map((product) => {
              const productLines = items.filter(
                (item) => item.product_id === product.id,
              );

              const totalQuantity = productLines.reduce(
                (sum, item) => sum + item.quantity,
                0,
              );

              const hasGarnishChoices = Boolean(
                product.has_garnish &&
                  product.garnish_options?.length,
              );

              const unavailableForProduct = (
                product.ingredients ?? []
              ).filter((ingredient) =>
                unavailableIngredients.some(
                  (unavailable) =>
                    unavailable.trim().toLocaleLowerCase("es") ===
                    ingredient.trim().toLocaleLowerCase("es"),
                ),
              );

              const openGarnishPicker = () => {
                setSelectedGarnishProduct(product);

                setGarnishChoice(
                  product.garnish_options?.[0] ?? "",
                );
              };

              return (
                <ProductCard key={product.id}>
                  {unavailableForProduct.length > 0 && (
                    <small
                      className="unavailable-ingredients"
                      title={`Ingrediente no disponible: ${unavailableForProduct.join(", ")}`}
                    >
                      <span aria-hidden="true">!</span>
                      Sin: {unavailableForProduct.join(", ")}
                    </small>
                  )}

                  <div className="product-header">
                    {Number(product.effective_discount_percentage ?? product.discount_percentage ?? 0) > 0 && (
                      <span className="product-discount-badge">
                        -{Math.min(100, Number(product.effective_discount_percentage ?? product.discount_percentage ?? 0))}%
                      </span>
                    )}
                    <img
                      className="product-image"
                      src={getProductImage(
                        product.image,
                        product.category,
                      )}
                      onError={(event) => {
                        event.currentTarget.onerror = null;

                        event.currentTarget.src =
                          getProductFallbackImage(product.category);
                      }}
                      alt={product.name}
                    />

                    <h4 className="product-title">
                      {product.name}
                    </h4>
                  </div>

                  <div className="product-info">
                    <small className="product-stock">
                      <span
                        className="stock-indicator"
                        aria-hidden="true"
                      />

                      Stock: {product.quantity}
                    </small>

                    <div className="product-price-group">
                      {Number(product.effective_discount_percentage ?? product.discount_percentage ?? 0) > 0 && (
                        <span className="product-original-price">
                          ${product.price.toLocaleString("es-AR")}
                        </span>
                      )}
                      <span className="product-price">
                        ${Number(product.final_price ?? product.price).toLocaleString("es-AR")}
                      </span>
                    </div>
                  </div>

                  {hasGarnishChoices ? (
                    <>
                      <button
                        type="button"
                        className="product-action"
                        disabled={
                          !allowOutOfStock &&
                          totalQuantity >= product.quantity
                        }
                        onClick={openGarnishPicker}
                      >
                        + Elegir guarnición
                      </button>

                      {productLines.map((line) => (
                        <div
                          className="garnish-order-line"
                          key={`${product.id}-${line.garnish ?? "sin-guarnicion"}`}
                        >
                          <span>
                            {line.garnish || "Sin guarnición"}
                          </span>

                          <ProductQuantityControls>
                            <button
                              type="button"
                              aria-label="Disminuir cantidad"
                              onClick={() =>
                                decreaseQuantity(
                                  product.id,
                                  line.garnish,
                                  line.removed_ingredients ?? [],
                                )
                              }
                            >
                              −
                            </button>

                            <strong>{line.quantity}</strong>

                            <button
                              type="button"
                              aria-label="Aumentar cantidad"
                              disabled={
                                !allowOutOfStock &&
                                totalQuantity >= product.quantity
                              }
                              onClick={() =>
                                increaseQuantity(
                                  product.id,
                                  line.garnish,
                                  line.removed_ingredients ?? [],
                                )
                              }
                            >
                              +
                            </button>
                          </ProductQuantityControls>
                        </div>
                      ))}
                    </>
                  ) : totalQuantity === 0 ? (
                    <button
                      type="button"
                      className="product-action"
                      disabled={
                        !allowOutOfStock &&
                        product.quantity <= 0
                      }
                      onClick={() => addProduct(product)}
                    >
                      + Agregar
                    </button>
                  ) : (
                    <ProductQuantityControls>
                      <button
                        type="button"
                        aria-label="Disminuir cantidad"
                        onClick={() =>
                          decreaseQuantity(
                            product.id,
                            undefined,
                            productLines[0]?.removed_ingredients ?? [],
                          )
                        }
                      >
                        −
                      </button>

                      <strong>{totalQuantity}</strong>

                      <button
                        type="button"
                        aria-label="Aumentar cantidad"
                        disabled={
                          !allowOutOfStock &&
                          totalQuantity >= product.quantity
                        }
                        onClick={() =>
                          increaseQuantity(
                            product.id,
                            undefined,
                            productLines[0]?.removed_ingredients ?? [],
                          )
                        }
                      >
                        +
                      </button>
                    </ProductQuantityControls>
                  )}
                </ProductCard>
              );
            })}

          {showPromotions &&
            filteredPromotions.map((promotion) => {
              const promotionProducts = Array.from(
                new Map(
                  promotion.items
                    .flatMap((group) => group.product_ids)
                    .map((productId) => products.find((product) => product.id === productId))
                    .filter((product): product is Product => Boolean(product))
                    .map((product) => {
                      const categoryKey = product.category?.trim()
                        .normalize("NFD")
                        .replace(/[\u0300-\u036f]/g, "")
                        .toLocaleLowerCase("es") || `product-${product.id}`;
                      return [categoryKey, product] as const;
                    }),
                ).values(),
              );

              return (
              <ProductCard key={`promotion-${promotion.id}`}>
                <div className="product-header">
                  {promotion.image ? (
                    <img
                      className="product-image"
                      src={promotion.image}
                      alt={promotion.name}
                      onError={(event) => { event.currentTarget.src = promotionProducts[0] ? getProductImage(promotionProducts[0].image, promotionProducts[0].category) : "/images/Products.png"; }}
                    />
                  ) : (
                    <PromotionCategoryCollage $count={Math.min(promotionProducts.length, 6)} aria-label={`Categorías y productos incluidos en ${promotion.name}`}>
                      {promotionProducts.length ? promotionProducts.slice(0, 6).map((product) => (
                        <img
                          key={product.id}
                          src={getProductImage(product.image, product.category)}
                          alt={product.name}
                          title={product.category || product.name}
                          onError={(event) => { event.currentTarget.src = getProductFallbackImage(product.category); }}
                        />
                      )) : <img src="/images/Products.png" alt="Productos de la promoción" />}
                    </PromotionCategoryCollage>
                  )}
                  <h4 className="product-title">🎁 {promotion.name}</h4>
                </div>

                <div className="product-info">
                  <div className="product-name">
                    <small>{promotion.description}</small>
                  </div>

                  <span className="product-price">
                    ${promotion.price.toLocaleString("es-AR")}
                  </span>
                </div>

                <button
                  type="button"
                  className="product-action"
                  onClick={() => handlePromotionClick(promotion)}
                >
                  + Agregar promo
                </button>
              </ProductCard>
              );
            })}
        </ProductGrid>
      </ProductsSection>

      {showPromotionInfo && selectedPromotion && (
        <ModalOverlay>
          <PromotionModal>
            <h3>🎁 {selectedPromotion.name}</h3>

            <p>
              Esta promoción se aplica automáticamente al seleccionar
              los productos necesarios para completarla.
            </p>

            <button
              type="button"
              onClick={confirmPromotion}
            >
              Continuar
            </button>

            <button
              type="button"
              className="cancel-button"
              onClick={closePromotionModal}
            >
              Cancelar
            </button>
          </PromotionModal>
        </ModalOverlay>
      )}

      {selectedGarnishProduct && (
        <ModalOverlay
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeGarnishModal();
            }
          }}
        >
          <GarnishModal
            role="dialog"
            aria-modal="true"
            aria-labelledby="garnish-modal-title"
          >
            <div className="garnish-modal-top">
              <div
                className="garnish-modal-icon"
                aria-hidden="true"
              >
                🍽
              </div>

              <div className="garnish-modal-heading">
                <h3 id="garnish-modal-title">
                  Elegí la guarnición
                </h3>

                <p className="garnish-modal-subtitle">
                  Seleccioná la opción que acompaña tu pedido.

                  <span className="garnish-product-name">
                    {selectedGarnishProduct.name}
                  </span>
                </p>
              </div>
            </div>

            <label
              className="garnish-field-label"
              htmlFor="garnish-choice"
            >
              Guarnición incluida
            </label>

            <div className="garnish-select-wrap">
              <select
                id="garnish-choice"
                className="garnish-select"
                value={garnishChoice}
                onChange={(event) =>
                  setGarnishChoice(event.target.value)
                }
              >
                {selectedGarnishProduct.garnish_options?.map(
                  (option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ),
                )}
              </select>
            </div>

            <div className="garnish-modal-actions">
              <button
                type="button"
                className="garnish-cancel-button"
                onClick={closeGarnishModal}
              >
                Cancelar
              </button>

              <button
                type="button"
                className="garnish-confirm-button"
                disabled={!garnishChoice}
                onClick={confirmGarnish}
              >
                Agregar a la orden
              </button>
            </div>
          </GarnishModal>
        </ModalOverlay>
      )}
    </>
  );
};

export default ProductsForOrder;
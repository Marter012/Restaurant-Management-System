import { useEffect, useMemo, useState } from "react";

import type { ProductsForOrderProps, Product } from "../../interfaces/Product";
import type { Promotion } from "../../interfaces/Promotion";
import type { PromotionSelection } from "../../interfaces/Order";

import {
  ProductsSection,
  SearchInput,
  CategorySelect,
  ProductGrid,
  ProductCard,
  ModalOverlay,
  PromotionModal,
  GarnishModal,
  ProductsToolbar,
  ProductQuantityControls,
  PromotionCategoryCollage,
} from "./ProductsForOrderStyles.ts";

import { useSelector } from "react-redux";
import type { RootState } from "../../store/store.ts";
import { getProductFallbackImage, getProductImage } from "../Utils/productImage.ts";
import { getActiveGarnishesAPI } from "../../services/garnishService.ts";
import type { Garnish } from "../../interfaces/Garnish.ts";

type ProductsForOrderLocalProps = Omit<ProductsForOrderProps, "addPromotion"> & {
  addPromotion: (promotion: Promotion, selections: PromotionSelection[]) => void;
  lockedPromotionQuantities?: Record<string, number>;
};

const ProductsForOrder = ({
  products,
  items,
  addProduct,
  increaseQuantity,
  decreaseQuantity,
  addPromotion,
  lockedPromotionQuantities = {},
  allowOutOfStock = false,
  unavailableIngredients = [],
}: ProductsForOrderLocalProps) => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Todos");
  const [showPromotionInfo, setShowPromotionInfo] = useState(false);

  const [selectedPromotion, setSelectedPromotion] =
    useState<Promotion | null>(null);
  const [promotionSelections, setPromotionSelections] = useState<Record<string, Record<string, number>>>({});

  const [selectedGarnishProduct, setSelectedGarnishProduct] =
    useState<Product | null>(null);

  const [garnishChoice, setGarnishChoice] = useState("");
  const [activeGarnishes, setActiveGarnishes] = useState<Garnish[]>([]);
  const [garnishesLoading, setGarnishesLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    getActiveGarnishesAPI()
      .then((rows) => { if (mounted) setActiveGarnishes(rows); })
      .catch((error) => console.error("No se pudieron cargar las guarniciones activas", error))
      .finally(() => { if (mounted) setGarnishesLoading(false); });
    return () => { mounted = false; };
  }, []);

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
    setPromotionSelections(
      Object.fromEntries(promotion.items.map((group) => [group.id, {}])),
    );
    setShowPromotionInfo(true);
  };

  const confirmPromotion = () => {
    if (!selectedPromotion) return;

    const selections: PromotionSelection[] = selectedPromotion.items.flatMap((group) =>
      Object.entries(promotionSelections[group.id] ?? {})
        .filter(([, quantity]) => quantity > 0)
        .map(([productId, quantity]) => ({
          promotion_item_id: group.id,
          product_id: productId,
          quantity,
        })),
    );

    const groupsAreComplete = selectedPromotion.items.every((group) =>
      selections
        .filter((selection) => selection.promotion_item_id === group.id)
        .reduce((total, selection) => total + selection.quantity, 0) === group.quantity,
    );
    if (!groupsAreComplete || !selections.length) return;

    addPromotion(selectedPromotion, selections);
    setShowPromotionInfo(false);
    setSelectedPromotion(null);
    setPromotionSelections({});
  };

  const closePromotionModal = () => {
    setShowPromotionInfo(false);
    setSelectedPromotion(null);
    setPromotionSelections({});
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
              const lockedQuantity = lockedPromotionQuantities[product.id] ?? 0;

              const requiresGarnish = Boolean(product.has_garnish);
              const hasGarnishChoices = requiresGarnish && activeGarnishes.length > 0;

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

                setGarnishChoice(activeGarnishes[0]?.name ?? "");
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

                  {requiresGarnish ? (
                    <>
                      <button
                        type="button"
                        className="product-action"
                        disabled={garnishesLoading || !hasGarnishChoices || (!allowOutOfStock && totalQuantity >= product.quantity)}
                        title={!garnishesLoading && !hasGarnishChoices ? "No hay guarniciones activas en el catálogo" : undefined}
                        onClick={openGarnishPicker}
                      >
                        {garnishesLoading ? "Cargando guarniciones..." : hasGarnishChoices ? "+ Elegir guarnición" : "Sin guarniciones disponibles"}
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
                              disabled={!line.garnish && line.quantity <= lockedQuantity}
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
                        disabled={totalQuantity <= lockedQuantity}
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
                        disabled={!allowOutOfStock && totalQuantity >= product.quantity}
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
        <ModalOverlay
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closePromotionModal();
          }}
        >
          <PromotionModal role="dialog" aria-modal="true" aria-labelledby="order-promotion-title">
            <div className="promotion-modal-heading">
              <span className="promotion-modal-eyebrow">CONFIGURAR PROMOCIÓN</span>
              <h3 id="order-promotion-title">{selectedPromotion.name}</h3>
              <p>{selectedPromotion.description || "Seleccioná los productos que querés incluir en esta promoción."}</p>
            </div>

            <div className="promotion-modal-groups">
              {selectedPromotion.items.map((group, index) => {
                const groupSelections = promotionSelections[group.id] ?? {};
                const selectedQuantity = Object.values(groupSelections).reduce((total, quantity) => total + quantity, 0);
                const remainingQuantity = Math.max(0, group.quantity - selectedQuantity);
                return (
                  <section className="promotion-modal-group" key={group.id}>
                    <div className="promotion-modal-group-heading">
                      <span>
                        <small>GRUPO {index + 1}</small>
                        <strong>{group.name}</strong>
                      </span>
                      <b className={selectedQuantity === group.quantity ? "is-complete" : ""}>
                        {selectedQuantity} / {group.quantity} unidades
                      </b>
                    </div>
                    <div className="promotion-option-list">
                      {group.product_ids.map((productId) => {
                        const product = products.find((entry) => entry.id === productId);
                        const quantity = groupSelections[productId] ?? 0;
                        return (
                          <label className="promotion-option-row" key={productId}>
                            <input
                              type="checkbox"
                              checked={quantity > 0}
                              onChange={(event) => setPromotionSelections((current) => {
                                const currentGroup = { ...(current[group.id] ?? {}) };
                                if (event.target.checked) {
                                  if (remainingQuantity <= 0) return current;
                                  currentGroup[productId] = 1;
                                } else {
                                  delete currentGroup[productId];
                                }
                                return { ...current, [group.id]: currentGroup };
                              })}
                            />
                            <span>{product?.name ?? "Producto no disponible"}</span>
                            <input
                              className="promotion-option-quantity"
                              type="number"
                              min={0}
                              max={group.quantity}
                              value={quantity || ""}
                              disabled={quantity === 0}
                              aria-label={`Cantidad de ${product?.name ?? "producto"}`}
                              onChange={(event) => {
                                const nextQuantity = Math.max(0, Math.min(group.quantity, Number(event.target.value) || 0));
                                setPromotionSelections((current) => {
                                  const currentGroup = { ...(current[group.id] ?? {}) };
                                  const otherQuantity = Object.entries(currentGroup).reduce((total, [id, value]) => total + (id === productId ? 0 : value), 0);
                                  currentGroup[productId] = Math.min(nextQuantity, Math.max(0, group.quantity - otherQuantity));
                                  if (currentGroup[productId] <= 0) delete currentGroup[productId];
                                  return { ...current, [group.id]: currentGroup };
                                });
                              }}
                            />
                          </label>
                        );
                      })}
                    </div>
                    {selectedQuantity !== group.quantity && (
                      <small className="promotion-group-hint">Seleccioná {remainingQuantity} {remainingQuantity === 1 ? "unidad" : "unidades"} más para completar este grupo.</small>
                    )}
                  </section>
                );
              })}
            </div>

            <div className="promotion-modal-total">
              <span>Precio de la promoción</span>
              <strong>${selectedPromotion.price.toLocaleString("es-AR")}</strong>
            </div>
            <div className="promotion-modal-actions">
              <button type="button" className="cancel-button" onClick={closePromotionModal}>Cancelar</button>
              <button
                type="button"
                disabled={!selectedPromotion.items.every((group) => Object.values(promotionSelections[group.id] ?? {}).reduce((total, quantity) => total + quantity, 0) === group.quantity)}
                onClick={confirmPromotion}
              >Agregar a la comanda</button>
            </div>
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
                {activeGarnishes.map((garnish) => (
                  <option key={garnish.id} value={garnish.name}>
                    {garnish.name}
                  </option>
                ))}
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
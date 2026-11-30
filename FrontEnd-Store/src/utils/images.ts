import type { StoreProduct, StorePromotion } from "../types/store.ts";
import placeholderImage from "../assets/product-placeholder.svg";

const CATEGORY_ALIASES: Record<string, string> = {
  pollo: "pollo", carne: "carne", carnes: "carne", milanesa: "milanesa", milanesas: "milanesa",
  pastas: "pastas", pasta: "pastas", tartas: "tartas", tarta: "tartas", empanadas: "empanadas", empanada: "empanadas",
  pizza: "pizza", pizzas: "pizza", guarnicion: "guarniciones", guarniciones: "guarniciones",
  sandwich: "sandwiches", sandwiches: "sandwiches", sanguche: "sandwiches", sanguches: "sandwiches",
  minuta: "minutas", minutas: "minutas", ensalada: "ensaladas", ensaladas: "ensaladas",
  postre: "postres", postres: "postres", bebida: "bebidas", bebidas: "bebidas",
  congelado: "congelados", congelados: "congelados", panificado: "panificados", panificados: "panificados",
};

const normalizeCategory = (category?: string) => (category || "").trim().toLocaleLowerCase("es").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const cloudinaryUrl = (publicId: string) => {
  const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME?.trim();
  return cloudName ? `https://res.cloudinary.com/${cloudName}/image/upload/f_auto,q_auto/boutique-sabores/categorias/${publicId}.jpg` : placeholderImage;
};

export const imageSource = (value?: string | null) => value?.trim() || null;

export const categoryImage = (category?: string) => {
  const normalized = normalizeCategory(category);
  const match = Object.entries(CATEGORY_ALIASES).find(([alias]) => normalized.includes(alias));
  return match ? cloudinaryUrl(match[1]) : placeholderImage;
};

export const productImage = (product: Pick<StoreProduct, "image" | "category">) =>
  imageSource(product.image) || categoryImage(product.category);

                                                                                                        
export const storePromotionImage = (promotion: StorePromotion, products: StoreProduct[]) => {
  const ownImage = imageSource(promotion.image);
  if (ownImage) return ownImage;
  const productIds = promotion.items?.flatMap((item) => item.product_ids || []) || [];
  const linkedProduct = productIds.map((id) => products.find((product) => product.id === id)).find(Boolean);
  return linkedProduct ? productImage(linkedProduct) : placeholderImage;
};

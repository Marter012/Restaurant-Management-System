const CATEGORY_ALIASES: Record<string, string> = {
  pollo: "pollo",
  carne: "carne",
  carnes: "carne",
  milanesa: "milanesa",
  milanesas: "milanesa",
  pastas: "pastas",
  pasta: "pastas",
  tartas: "tartas",
  tarta: "tartas",
  empanadas: "empanadas",
  empanada: "empanadas",
  pizza: "pizza",
  pizzas: "pizza",
  papas: "papas",
  guarniciones: "guarniciones",
  sandwich: "sandwiches",
  sandwiches: "sandwiches",
  sanguche: "sandwiches",
  sanguches: "sandwiches",
  minuta: "minutas",
  minutas: "minutas",
  ensalada: "ensaladas",
  ensaladas: "ensaladas",
  postre: "postres",
  postres: "postres",
  bebida: "bebidas",
  bebidas: "bebidas",
  congelado: "congelados",
  congelados: "congelados",
  panificado: "panificados",
  panificados: "panificados",
};

const normalizeCategory = (category?: string) =>
  (category || "")
    .trim()
    .toLocaleLowerCase("es")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

export const getProductFallbackImage = (category?: string) => {
  const normalized = normalizeCategory(category);
  const match = Object.entries(CATEGORY_ALIASES).find(([alias]) =>
    normalized.includes(alias),
  );
  const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME?.trim();
  const publicId = match?.[1];
  if (cloudName && publicId) {
    return `https://res.cloudinary.com/${cloudName}/image/upload/f_auto,q_auto/boutique-sabores/categorias/${publicId}.jpg`;
  }
  return "/images/Products.png";
};

export const getProductImage = (image?: string | null, category?: string) => {
  const fallback = getProductFallbackImage(category);
  const result = image?.trim() || fallback;

  return result;
};

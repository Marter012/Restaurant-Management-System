import type { OrderItemForm } from "./Order.ts";
import type { Promotion } from "./Promotion.ts";

export interface Product {
  id: string;
  name: string;
  description?: string;
  image?: string | null;
  image_public_id?: string | null;
  quantity: number;
  price: number;
  discount_percentage?: number | null;
  effective_discount_percentage?: number;
  discount_amount?: number;
  final_price?: number;
  discount_source?: "general" | "individual" | "combined" | null;
  category: string;
  status: boolean;
  has_garnish?: boolean;
  garnish_options?: string[];
  ingredients?: string[];
}

export interface ProductFormValues {
  name: string;
  image?: string | null;
  image_public_id?: string | null;
  price: number;
  discount_percentage?: number | null;
  category: string;
  has_garnish?: boolean;
  garnish_options?: string[];
  ingredients?: string[];
}

export interface CreateProductValues extends ProductFormValues {
  quantity: number;
}

export interface ProductFormProps {
  mode: "create" | "edit";
  product?: Product;
  onSuccess: () => void;
  categories?: string[];
  onSubmittingChange?: (value: boolean) => void;
}

export interface ProductsForOrderProps {
  products: Product[];
  items: OrderItemForm[];

  addProduct: (product: Product, garnish?: string) => void;
  increaseQuantity: (
    id: string,
    garnish?: string,
    removedIngredients?: string[],
  ) => void;
  decreaseQuantity: (
    id: string,
    garnish?: string,
    removedIngredients?: string[],
  ) => void;

  addPromotion: (promotion: Promotion) => void;
  allowOutOfStock?: boolean;
  unavailableIngredients?: string[];
}

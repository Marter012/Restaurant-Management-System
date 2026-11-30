export interface PromotionItem {
  id: string;
  name: string;
  quantity: number;
  product_ids: string[];
}

export interface PromotionItemInput {
  name: string;
  quantity: number;
  product_ids: string[];
}

export interface Promotion {
  id: string;
  name: string;
  image?: string | null;
  image_public_id?: string | null;
  description: string;
  price: number;
  items: PromotionItem[];
  status: boolean;
}

export interface PromotionCreate {
  name: string;
  image?: string | null;
  image_public_id?: string | null;
  description: string;
  price: number;
  items: PromotionItemInput[];
  status: boolean;
}

export interface PromotionUpdate {
  name: string;
  image?: string | null;
  image_public_id?: string | null;
  description: string;
  price: number;
  items: PromotionItemInput[];
  status: boolean;
}

export interface PromotionFormValues {
  name: string;
  image?: string | null;
  image_public_id?: string | null;
  description: string;
  price: number;
  status: boolean;
  items: PromotionItemInput[];
}

export interface PromotionFormProps {
  mode: "create" | "edit";
  promotion?: Promotion;
  onSuccess: () => Promise<void>;
  onSubmittingChange?: (value: boolean) => void;
}

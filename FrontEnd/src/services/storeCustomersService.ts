import { api } from "./api.ts";

export interface StoreCustomerPhone {
  phone: string;
  order_count: number;
  last_order_at: string | null;
  has_account: boolean;
}

export interface StoreCustomerOrder {
  id: string;
  order_number: number;
  customer_name: string;
  phone: string;
  email?: string | null;
  fulfillment?: string;
  address?: string;
  pickup_time?: string;
  note?: string;
  items: { name: string; quantity: number; unit_price?: number; line_total?: number; note?: string }[];
  total: number;
  currency: string;
  payment_status: string;
  payment_provider?: string;
  payment_method?: string;
  status: string;
  refund_status?: string | null;
  refund_requested_at?: string | null;
  created_at: string;
  updated_at?: string;
  payment_expires_at?: string | null;
  administrative_order_number?: number | null;
}

export async function getStoreCustomerPhones(): Promise<StoreCustomerPhone[]> {
  const { data } = await api.get<StoreCustomerPhone[]>("/store/customers");
  return data;
}

export async function getStoreCustomerOrders(phone: string): Promise<StoreCustomerOrder[]> {
  const { data } = await api.get<StoreCustomerOrder[]>(`/store/customers/${encodeURIComponent(phone)}/orders`);
  return data;
}

export async function cancelOnlineOrderRefundRequest(id: string): Promise<StoreCustomerOrder> {
  const { data } = await api.post<StoreCustomerOrder>(`/online-orders/${id}/cancel-refund-request`);
  return data;
}

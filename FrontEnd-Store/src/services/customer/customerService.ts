import { publicApiClient } from "../http/client.ts";

export interface CustomerProfile {
  first_name: string;
  last_name: string;
  phone: string;
  location?: string;
}

export interface CustomerSession extends CustomerProfile {
  token: string;
  expires_in: number;
}

export interface CustomerOrderItem {
  name: string;
  quantity: number;
  unit_price?: number;
  line_total?: number;
  garnish?: string;
  removed_ingredients?: string[];
  note?: string;
}

export interface CustomerOrder {
  order_number: number;
  created_at: string;
  total: number;
  items: CustomerOrderItem[];
  payment_status: "approved" | "refunded" | string;
  payment_provider?: string;
  payment_method?: string;
  status: string;
  fulfillment?: "pickup" | "delivery" | string;
  address?: string;
  pickup_time?: string;
  note?: string;
  applied_promotions?: { promotion_id?: string; name: string; bundles?: number; saving?: number }[];
  refund_status?: "requested" | "processing" | "refunded_needs_sync" | "refunded" | string | null;
  refund_requested_at?: string | null;
  checkout_url?: string | null;
  payment_expires_at?: string | null;
}

export async function accessCustomer(payload: { phone: string; first_name?: string; last_name?: string }): Promise<CustomerSession> {
  const { data } = await publicApiClient.post<CustomerSession>("/public/customers/access", payload);
  return data;
}

export async function getCustomerMe(token: string): Promise<CustomerProfile> {
  const { data } = await publicApiClient.get<CustomerProfile>("/public/customers/me", { headers: { Authorization: `Bearer ${token}` } });
  return data;
}

export async function updateCustomerMe(token: string, profile: Pick<CustomerProfile, "first_name" | "last_name" | "location">): Promise<CustomerProfile> {
  const { data } = await publicApiClient.put<CustomerProfile>("/public/customers/me", profile, { headers: { Authorization: `Bearer ${token}` } });
  return data;
}

export async function getCustomerOrders(token: string): Promise<CustomerOrder[]> {
  const { data } = await publicApiClient.get<CustomerOrder[] | { orders?: CustomerOrder[]; items?: CustomerOrder[] }>("/public/customers/me/orders", { headers: { Authorization: `Bearer ${token}` } });
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.orders)) return data.orders;
  if (Array.isArray(data?.items)) return data.items;
  return [];
}

export async function requestCustomerOrderRefund(token: string, orderNumber: number): Promise<{ message: string; refund_status: string }> {
  const { data } = await publicApiClient.post<{ message: string; refund_status: string }>(`/public/customers/me/orders/${encodeURIComponent(orderNumber)}/refund`, {} , { headers: { Authorization: `Bearer ${token}` } });
  return data;
}

import { publicApiClient } from "../http/client.ts";
import type { CartItem, CheckoutData } from "../../types/store.ts";

export async function createMercadoPagoOrder(cart: CartItem[], checkout: CheckoutData, selectedPromotionIds: string[] = []) {
  const payload = {
    customer_name: checkout.customerName || "",
    phone: checkout.phone.trim(),
    email: checkout.email || null,
    fulfillment: checkout.fulfillment,
    address: checkout.address,
    customer_location: checkout.location,
    pickup_time: checkout.pickupTime,
    note: checkout.note.slice(0, 50),
    selected_promotion_ids: selectedPromotionIds,
    items: cart.map((item) => ({
      product_id: item.product.id,
      quantity: item.quantity,
      garnish: item.garnish,
      removed_ingredients: item.removedIngredients,
      note: item.note,
    })),
  };

  const sessionRaw = sessionStorage.getItem("boutique_store_customer_session");
  let token: string | null = null;
  try {
    const session = sessionRaw ? JSON.parse(sessionRaw) : null;
    if (session?.expiresAt > Date.now() && typeof session.token === "string") token = session.token;
  } catch {
    token = null;
  }

  const { data } = await publicApiClient.post<{ checkout_url: string; order_id: string; order_number: number }>("/public/online-orders", payload, { headers: token ? { Authorization: `Bearer ${token}` } : {} });
  return data;
}

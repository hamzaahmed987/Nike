import { get, put } from "@vercel/blob";

// Orders are stored as one JSON document in a private Vercel Blob store
// (nikee-orders). Customer details never go into the public Sanity dataset.
// BLOB_READ_WRITE_TOKEN is injected by Vercel; without it (local dev)
// orders simply are not persisted and the admin shows an empty state.
const ORDERS_PATH = "orders/orders.json";

export type OrderItem = {
  id: string;
  name: string;
  price: number;
  quantity: number;
};

export type Order = {
  orderId: string;
  createdAt: string;
  status: "new" | "confirmed" | "shipped" | "delivered" | "cancelled";
  customer: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    address: string;
  };
  items: OrderItem[];
  deliveryFee?: number;
  total: number;
};

export function ordersConfigured() {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN);
}

export async function readOrders(): Promise<Order[]> {
  if (!ordersConfigured()) return [];
  try {
    const result = await get(ORDERS_PATH, { access: "private" });
    if (!result || result.statusCode !== 200) return [];
    const text = await new Response(result.stream).text();
    const parsed = JSON.parse(text);
    return Array.isArray(parsed) ? (parsed as Order[]) : [];
  } catch {
    return [];
  }
}

export async function appendOrder(order: Order): Promise<boolean> {
  if (!ordersConfigured()) return false;
  const orders = await readOrders();
  orders.unshift(order);
  await put(ORDERS_PATH, JSON.stringify(orders), {
    access: "private",
    contentType: "application/json",
    allowOverwrite: true,
  });
  return true;
}

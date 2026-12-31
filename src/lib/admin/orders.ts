import { get, put } from "@vercel/blob";

// Order storage. Primary: Supabase Postgres (orders + order_items tables),
// accessed server-side with the service-role key. Fallback: the private
// Vercel Blob store used before the database existed, so the store keeps
// working if Supabase env vars are ever missing.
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

function supabaseConfig() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  return url && serviceKey ? { url: url.replace(/\/$/, ""), serviceKey } : null;
}

export function ordersConfigured() {
  return Boolean(supabaseConfig() || process.env.BLOB_READ_WRITE_TOKEN);
}

async function supabaseFetch(path: string, init: RequestInit = {}) {
  const config = supabaseConfig();
  if (!config) throw new Error("Supabase not configured");
  const response = await fetch(`${config.url}/rest/v1/${path}`, {
    ...init,
    headers: {
      apikey: config.serviceKey,
      Authorization: `Bearer ${config.serviceKey}`,
      "Content-Type": "application/json",
      ...(init.headers ?? {}),
    },
    cache: "no-store",
  });
  if (!response.ok) {
    throw new Error(`Supabase ${response.status}: ${await response.text()}`);
  }
  return response;
}

type OrderRow = {
  id: string;
  order_number: string;
  customer_first_name: string;
  customer_last_name: string;
  customer_email: string;
  customer_phone: string;
  customer_address: string;
  delivery_fee: number;
  total: number;
  status: Order["status"];
  created_at: string;
  order_items: Array<{
    product_id: string;
    product_name: string;
    price: number;
    quantity: number;
  }>;
};

function rowToOrder(row: OrderRow): Order {
  return {
    orderId: row.order_number,
    createdAt: row.created_at,
    status: row.status,
    customer: {
      firstName: row.customer_first_name,
      lastName: row.customer_last_name,
      email: row.customer_email,
      phone: row.customer_phone,
      address: row.customer_address,
    },
    items: (row.order_items ?? []).map((i) => ({
      id: i.product_id,
      name: i.product_name,
      price: i.price,
      quantity: i.quantity,
    })),
    deliveryFee: row.delivery_fee,
    total: row.total,
  };
}

async function readOrdersFromSupabase(): Promise<Order[]> {
  const response = await supabaseFetch(
    "orders?select=*,order_items(product_id,product_name,price,quantity)&order=created_at.desc",
  );
  const rows = (await response.json()) as OrderRow[];
  return rows.map(rowToOrder);
}

async function appendOrderToSupabase(order: Order, userId?: string): Promise<void> {
  const subtotal = order.items.reduce((s, i) => s + i.price * i.quantity, 0);
  const response = await supabaseFetch("orders", {
    method: "POST",
    headers: { Prefer: "return=representation" },
    body: JSON.stringify({
      order_number: order.orderId,
      customer_first_name: order.customer.firstName,
      customer_last_name: order.customer.lastName,
      customer_email: order.customer.email,
      customer_phone: order.customer.phone,
      customer_address: order.customer.address,
      subtotal,
      delivery_fee: order.deliveryFee ?? 0,
      total: order.total,
      status: order.status,
      user_id: userId ?? null,
    }),
  });
  const [created] = (await response.json()) as Array<{ id: string }>;

  // Attach seller info and decrement stock for catalogue products.
  const sellerByProduct = new Map<string, { seller_id: string | null; seller_name: string; inventory: number }>();
  try {
    const ids = order.items.map((i) => i.id).filter((id) => /^[0-9a-f-]{36}$/i.test(id));
    if (ids.length) {
      const res = await supabaseFetch(
        `products?id=in.(${ids.join(",")})&select=id,seller_id,seller_name,inventory`,
      );
      for (const row of await res.json()) sellerByProduct.set(row.id, row);
    }
  } catch {}

  await supabaseFetch("order_items", {
    method: "POST",
    body: JSON.stringify(
      order.items.map((i) => ({
        order_id: created.id,
        product_id: i.id,
        product_name: i.name,
        price: i.price,
        quantity: i.quantity,
        seller_id: sellerByProduct.get(i.id)?.seller_id ?? null,
        seller_name: sellerByProduct.get(i.id)?.seller_name ?? "Nike Store",
      })),
    ),
  });

  for (const item of order.items) {
    const product = sellerByProduct.get(item.id);
    if (!product) continue;
    await supabaseFetch(`products?id=eq.${item.id}`, {
      method: "PATCH",
      body: JSON.stringify({
        inventory: Math.max(0, product.inventory - item.quantity),
        updated_at: new Date().toISOString(),
      }),
    }).catch(() => {});
  }
}

async function readOrdersFromBlob(): Promise<Order[]> {
  if (!process.env.BLOB_READ_WRITE_TOKEN) return [];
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

export async function readOrders(): Promise<Order[]> {
  if (supabaseConfig()) {
    try {
      return await readOrdersFromSupabase();
    } catch {
      return readOrdersFromBlob();
    }
  }
  return readOrdersFromBlob();
}

export async function appendOrder(order: Order, userId?: string): Promise<boolean> {
  if (supabaseConfig()) {
    await appendOrderToSupabase(order, userId);
    return true;
  }
  if (!process.env.BLOB_READ_WRITE_TOKEN) return false;
  const orders = await readOrdersFromBlob();
  orders.unshift(order);
  await put(ORDERS_PATH, JSON.stringify(orders), {
    access: "private",
    contentType: "application/json",
    allowOverwrite: true,
  });
  return true;
}

export async function updateOrderStatus(
  orderId: string,
  status: Order["status"],
): Promise<boolean> {
  if (supabaseConfig()) {
    const response = await supabaseFetch(
      `orders?order_number=eq.${encodeURIComponent(orderId)}`,
      {
        method: "PATCH",
        headers: { Prefer: "return=representation" },
        body: JSON.stringify({ status }),
      },
    );
    const rows = (await response.json()) as unknown[];
    return rows.length > 0;
  }
  if (!process.env.BLOB_READ_WRITE_TOKEN) return false;
  const orders = await readOrdersFromBlob();
  const order = orders.find((o) => o.orderId === orderId);
  if (!order) return false;
  order.status = status;
  await put(ORDERS_PATH, JSON.stringify(orders), {
    access: "private",
    contentType: "application/json",
    allowOverwrite: true,
  });
  return true;
}

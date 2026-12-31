import { createClient } from "next-sanity";
import { apiVersion, dataset, projectId } from "../../sanity/env";
import { readOrders, type Order } from "./orders";

// Server-side data for the admin panel. Products + inventory come live
// from Sanity (the same catalogue the shop sells from); orders come from
// the private Blob store written at checkout.
const serverClient = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: false,
});

export type AdminProduct = {
  _id: string;
  productName: string;
  price: number;
  inventory: number;
  category?: string;
  status?: string;
  imageUrl?: string;
  sold: number;
  remaining: number;
};

const PRODUCTS_QUERY = `*[_type == "product"] | order(productName asc) {
  _id, productName, price, inventory, category, status,
  "imageUrl": image.asset->url
}`;

export async function getAdminData() {
  const [rawProducts, orders] = await Promise.all([
    serverClient.fetch<
      Array<Omit<AdminProduct, "sold" | "remaining">>
    >(PRODUCTS_QUERY).catch(() => []),
    readOrders(),
  ]);

  const soldById = new Map<string, number>();
  for (const order of orders) {
    if (order.status === "cancelled") continue;
    for (const item of order.items) {
      soldById.set(item.id, (soldById.get(item.id) ?? 0) + item.quantity);
    }
  }

  const products: AdminProduct[] = rawProducts.map((p) => {
    const sold = soldById.get(p._id) ?? 0;
    const inventory = p.inventory ?? 0;
    return { ...p, inventory, sold, remaining: Math.max(inventory - sold, 0) };
  });

  const activeOrders = orders.filter((o) => o.status !== "cancelled");
  const revenue = activeOrders.reduce((sum, o) => sum + o.total, 0);
  const itemsSold = activeOrders.reduce(
    (sum, o) => sum + o.items.reduce((s, i) => s + i.quantity, 0),
    0,
  );
  const customers = new Set(activeOrders.map((o) => o.customer.email.toLowerCase()));
  const stockLeft = products.reduce((sum, p) => sum + p.remaining, 0);
  const lowStock = products.filter((p) => p.remaining > 0 && p.remaining <= 10);
  const outOfStock = products.filter((p) => p.remaining === 0);

  return {
    products,
    orders,
    stats: {
      revenue,
      orders: activeOrders.length,
      itemsSold,
      customers: customers.size,
      stockLeft,
      lowStock: lowStock.length,
      outOfStock: outOfStock.length,
      avgOrder: activeOrders.length ? Math.round(revenue / activeOrders.length) : 0,
    },
    lowStock,
    outOfStock,
  };
}

export function formatPrice(value: number) {
  return `₹ ${value.toLocaleString("en-IN")}`;
}

export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export type { Order };

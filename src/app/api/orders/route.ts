import { NextResponse } from "next/server";
import { appendOrder, type Order } from "../../../lib/admin/orders";
import { verifyMember } from "../../../lib/server-auth";

// Checkout posts the completed order here so it lands in the admin panel.
// The order total is recomputed server-side from the submitted items.
export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const customer = (body.customer ?? {}) as Record<string, string>;
  const rawItems = Array.isArray(body.items) ? body.items : [];
  const items = rawItems
    .slice(0, 50)
    .map((item: Record<string, unknown>) => ({
      id: String(item.id ?? ""),
      name: String(item.name ?? "Product").slice(0, 120),
      price: Math.max(0, Number(item.price) || 0),
      quantity: Math.min(20, Math.max(1, Math.floor(Number(item.quantity) || 1))),
    }))
    .filter((item) => item.id);

  if (!customer.email || items.length === 0) {
    return NextResponse.json(
      { ok: false, error: "Email and at least one item are required" },
      { status: 400 },
    );
  }

  const order: Order = {
    orderId: String(body.orderId ?? `ORD-${Date.now()}`).slice(0, 40),
    createdAt: new Date().toISOString(),
    status: "new",
    customer: {
      firstName: String(customer.firstName ?? "").slice(0, 60),
      lastName: String(customer.lastName ?? "").slice(0, 60),
      email: String(customer.email).slice(0, 120),
      phone: String(customer.phone ?? "").slice(0, 30),
      address: String(customer.address ?? "").slice(0, 300),
    },
    items,
    deliveryFee: 0,
    total: 0,
  };

  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  order.deliveryFee = subtotal >= 10000 ? 0 : 499;
  order.total = subtotal + order.deliveryFee;

  try {
    const member = await verifyMember(request).catch(() => null);
    const stored = await appendOrder(order, member?.id);
    return NextResponse.json({ ok: true, stored, orderId: order.orderId });
  } catch {
    // Checkout must never fail because order storage hiccuped.
    return NextResponse.json({ ok: true, stored: false, orderId: order.orderId });
  }
}

import { NextResponse } from "next/server";
import { readOrders } from "../../../../lib/admin/orders";

// Customer order tracking: order ID + the email used at checkout must both
// match, so order details are never exposed by ID alone.
export async function GET(request: Request) {
  const url = new URL(request.url);
  const orderId = url.searchParams.get("orderId")?.trim() ?? "";
  const email = url.searchParams.get("email")?.trim().toLowerCase() ?? "";
  if (!orderId || !email) {
    return NextResponse.json(
      { ok: false, error: "Enter your order ID and email." },
      { status: 400 },
    );
  }
  const orders = await readOrders();
  const order = orders.find(
    (o) =>
      o.orderId.toLowerCase() === orderId.toLowerCase() &&
      o.customer.email.toLowerCase() === email,
  );
  if (!order) {
    return NextResponse.json(
      { ok: false, error: "No order matches that ID and email. Check both and try again." },
      { status: 404 },
    );
  }
  return NextResponse.json({
    ok: true,
    order: {
      orderId: order.orderId,
      createdAt: order.createdAt,
      status: order.status,
      name: `${order.customer.firstName} ${order.customer.lastName}`.trim(),
      items: order.items,
      total: order.total,
    },
  });
}

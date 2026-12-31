import { NextResponse } from "next/server";
import { put } from "@vercel/blob";
import { isAdmin } from "../../../../lib/admin/auth";
import { readOrders, type Order } from "../../../../lib/admin/orders";

const STATUSES = ["new", "confirmed", "shipped", "delivered", "cancelled"] as const;

// Admin-only: move an order through its lifecycle. The customer tracking
// page reads the same status, so updates show there instantly.
export async function PATCH(request: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json({ ok: false, error: "Not signed in." }, { status: 401 });
  }
  const body = await request.json().catch(() => ({}));
  const orderId = String(body.orderId ?? "");
  const status = String(body.status ?? "") as Order["status"];
  if (!orderId || !STATUSES.includes(status)) {
    return NextResponse.json({ ok: false, error: "Invalid order or status." }, { status: 400 });
  }
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return NextResponse.json({ ok: false, error: "Order storage not connected." }, { status: 503 });
  }
  const orders = await readOrders();
  const order = orders.find((o) => o.orderId === orderId);
  if (!order) {
    return NextResponse.json({ ok: false, error: "Order not found." }, { status: 404 });
  }
  order.status = status;
  await put("orders/orders.json", JSON.stringify(orders), {
    access: "private",
    contentType: "application/json",
    allowOverwrite: true,
  });
  return NextResponse.json({ ok: true, orderId, status });
}

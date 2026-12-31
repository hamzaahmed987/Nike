import { NextResponse } from "next/server";
import { serviceFetch, verifyMember } from "../../../../lib/server-auth";

// Orders containing this seller's products, with the seller's revenue.
export async function GET(request: Request) {
  const user = await verifyMember(request);
  if (!user) return NextResponse.json({ ok: false, error: "Sign in first." }, { status: 401 });
  if (user.role !== "seller")
    return NextResponse.json({ ok: false, error: "Seller account required." }, { status: 403 });

  const itemsRes = await serviceFetch(
    `order_items?seller_id=eq.${user.id}&select=*,orders(order_number,customer_first_name,customer_last_name,customer_email,status,created_at,total)&order=created_at.desc`,
  );
  const items = itemsRes.ok ? await itemsRes.json() : [];
  const revenue = items
    .filter((i: { orders?: { status?: string } }) => i.orders?.status !== "cancelled")
    .reduce((sum: number, i: { price: number; quantity: number }) => sum + i.price * i.quantity, 0);
  return NextResponse.json({ ok: true, items, revenue });
}

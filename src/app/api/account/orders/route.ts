import { NextResponse } from "next/server";
import { serviceFetch, verifyMember } from "../../../../lib/server-auth";

// The signed-in buyer's own orders (matched by account id or email).
export async function GET(request: Request) {
  const user = await verifyMember(request);
  if (!user) return NextResponse.json({ ok: false, error: "Sign in first." }, { status: 401 });
  const response = await serviceFetch(
    `orders?or=(user_id.eq.${user.id},customer_email.eq.${encodeURIComponent(user.email)})&select=*,order_items(product_id,product_name,price,quantity,seller_name)&order=created_at.desc`,
  );
  const orders = response.ok ? await response.json() : [];
  return NextResponse.json({ ok: true, orders });
}

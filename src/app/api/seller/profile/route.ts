import { NextResponse } from "next/server";
import { serviceFetch, verifyMember } from "../../../../lib/server-auth";

// Seller updates their shop name; it shows on their products as "Sold by".
export async function PATCH(request: Request) {
  const user = await verifyMember(request);
  if (!user) return NextResponse.json({ ok: false, error: "Sign in first." }, { status: 401 });
  if (user.role !== "seller")
    return NextResponse.json({ ok: false, error: "Seller account required." }, { status: 403 });

  const body = await request.json().catch(() => ({}));
  const shopName = String(body.shopName ?? "").trim().slice(0, 60);
  if (!shopName) {
    return NextResponse.json({ ok: false, error: "Shop name cannot be empty." }, { status: 400 });
  }

  const profileRes = await serviceFetch(`profiles?id=eq.${user.id}`, {
    method: "PATCH",
    headers: { Prefer: "return=representation" },
    body: JSON.stringify({ shop_name: shopName }),
  });
  if (!profileRes.ok) {
    return NextResponse.json({ ok: false, error: "Could not save the shop name." }, { status: 500 });
  }
  // Keep the name on already-listed products in sync.
  await serviceFetch(`products?seller_id=eq.${user.id}`, {
    method: "PATCH",
    body: JSON.stringify({ seller_name: shopName }),
  });
  return NextResponse.json({ ok: true, shopName });
}

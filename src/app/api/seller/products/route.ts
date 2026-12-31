import { NextResponse } from "next/server";
import { serviceFetch, verifyMember } from "../../../../lib/server-auth";

async function requireSeller(request: Request) {
  const user = await verifyMember(request);
  if (!user) return { error: NextResponse.json({ ok: false, error: "Sign in first." }, { status: 401 }) };
  if (user.role !== "seller")
    return { error: NextResponse.json({ ok: false, error: "Seller account required." }, { status: 403 }) };
  return { user };
}

function cleanProduct(body: Record<string, unknown>) {
  return {
    name: String(body.name ?? "").trim().slice(0, 140),
    category: String(body.category ?? "Men's Shoes").trim().slice(0, 80),
    description: String(body.description ?? "").trim().slice(0, 2000),
    price: Math.max(0, Math.floor(Number(body.price) || 0)),
    inventory: Math.max(0, Math.floor(Number(body.inventory) || 0)),
    status: String(body.status ?? "Just In").trim().slice(0, 40),
    colors: Array.isArray(body.colors)
      ? body.colors.map((c) => String(c).slice(0, 30)).slice(0, 8)
      : [],
    image_url: body.imageUrl ? String(body.imageUrl).slice(0, 500) : null,
    is_active: body.isActive !== false,
  };
}

export async function GET(request: Request) {
  const { user, error } = await requireSeller(request);
  if (error) return error;
  const response = await serviceFetch(
    `products?seller_id=eq.${user!.id}&select=*&order=created_at.desc`,
  );
  return NextResponse.json({ ok: true, products: await response.json() });
}

export async function POST(request: Request) {
  const { user, error } = await requireSeller(request);
  if (error) return error;
  const product = cleanProduct(await request.json().catch(() => ({})));
  if (!product.name || product.price <= 0) {
    return NextResponse.json({ ok: false, error: "Name and a price above zero are required." }, { status: 400 });
  }
  const response = await serviceFetch("products", {
    method: "POST",
    headers: { Prefer: "return=representation" },
    body: JSON.stringify({
      ...product,
      seller_id: user!.id,
      seller_name: user!.shopName || `${user!.firstName} ${user!.lastName}`.trim() || "Seller",
    }),
  });
  if (!response.ok) {
    return NextResponse.json({ ok: false, error: "Could not save the product." }, { status: 500 });
  }
  const [created] = await response.json();
  return NextResponse.json({ ok: true, product: created });
}

export async function PATCH(request: Request) {
  const { user, error } = await requireSeller(request);
  if (error) return error;
  const body = await request.json().catch(() => ({}));
  const id = String(body.id ?? "");
  if (!id) return NextResponse.json({ ok: false, error: "Product id required." }, { status: 400 });
  const product = cleanProduct(body);
  const response = await serviceFetch(
    `products?id=eq.${encodeURIComponent(id)}&seller_id=eq.${user!.id}`,
    {
      method: "PATCH",
      headers: { Prefer: "return=representation" },
      body: JSON.stringify({ ...product, updated_at: new Date().toISOString() }),
    },
  );
  const rows = await response.json().catch(() => []);
  if (!response.ok || !rows.length) {
    return NextResponse.json({ ok: false, error: "Product not found for this seller." }, { status: 404 });
  }
  return NextResponse.json({ ok: true, product: rows[0] });
}

export async function DELETE(request: Request) {
  const { user, error } = await requireSeller(request);
  if (error) return error;
  const id = new URL(request.url).searchParams.get("id") ?? "";
  if (!id) return NextResponse.json({ ok: false, error: "Product id required." }, { status: 400 });
  const response = await serviceFetch(
    `products?id=eq.${encodeURIComponent(id)}&seller_id=eq.${user!.id}`,
    { method: "DELETE", headers: { Prefer: "return=representation" } },
  );
  const rows = await response.json().catch(() => []);
  if (!response.ok || !rows.length) {
    return NextResponse.json({ ok: false, error: "Product not found for this seller." }, { status: 404 });
  }
  return NextResponse.json({ ok: true });
}

import { NextResponse } from "next/server";
import { verifyMember } from "../../../../lib/server-auth";

// Seller uploads a product photo; stored in Supabase Storage
// (product-images bucket) and returned as a public URL.
export async function POST(request: Request) {
  const user = await verifyMember(request);
  if (!user) return NextResponse.json({ ok: false, error: "Sign in first." }, { status: 401 });
  if (user.role !== "seller")
    return NextResponse.json({ ok: false, error: "Seller account required." }, { status: 403 });

  const form = await request.formData().catch(() => null);
  const file = form?.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json({ ok: false, error: "Choose an image first." }, { status: 400 });
  }
  if (!file.type.startsWith("image/") || file.size > 5 * 1024 * 1024) {
    return NextResponse.json(
      { ok: false, error: "Use a PNG, JPG or WebP image under 5 MB." },
      { status: 400 },
    );
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL!.replace(/\/$/, "");
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;
  const ext = (file.name.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "");
  const path = `${user.id}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext || "jpg"}`;

  const response = await fetch(`${url}/storage/v1/object/product-images/${path}`, {
    method: "POST",
    headers: {
      apikey: serviceKey,
      Authorization: `Bearer ${serviceKey}`,
      "Content-Type": file.type,
      "x-upsert": "true",
    },
    body: Buffer.from(await file.arrayBuffer()),
  });
  if (!response.ok) {
    return NextResponse.json({ ok: false, error: "Upload failed. Try again." }, { status: 500 });
  }
  return NextResponse.json({
    ok: true,
    url: `${url}/storage/v1/object/public/product-images/${path}`,
  });
}

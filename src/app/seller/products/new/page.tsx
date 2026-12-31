"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { ArrowLeft, ImagePlus } from "lucide-react";
import { PageHeader } from "../../../admin-panel/admin-ui";
import { memberAccessToken } from "@/lib/member";
import { sellerHeaders } from "../../seller-ui";

const CATEGORIES = [
  "Men's Shoes",
  "Men's Running Shoes",
  "Men's Training Shoes",
  "Women's Shoes",
  "Women's Running Shoes",
  "Kids' Shoes",
  "Men's Tops",
  "Women's Tops",
];

const inputClass =
  "mt-1.5 w-full rounded-2xl bg-[#f4f1ea] px-4 py-3 text-sm outline-none ring-1 ring-[#171512]/10 transition focus:bg-white focus:ring-2 focus:ring-[#556b2f]/40";

const emptyForm = {
  id: "",
  name: "",
  category: "Men's Shoes",
  description: "",
  price: "",
  inventory: "",
  status: "Just In",
  colors: "",
  imageUrl: "",
};

function ProductForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const editId = searchParams.get("edit") ?? "";
  const [form, setForm] = useState(emptyForm);
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [loaded, setLoaded] = useState(!editId);

  useEffect(() => {
    if (!editId) return;
    fetch("/api/seller/products", { headers: sellerHeaders() })
      .then((r) => r.json())
      .then((data) => {
        const p = (data.products ?? []).find((x: { id: string }) => x.id === editId);
        if (p) {
          setForm({
            id: p.id,
            name: p.name,
            category: p.category,
            description: p.description ?? "",
            price: String(p.price),
            inventory: String(p.inventory),
            status: p.status,
            colors: (p.colors ?? []).join(", "),
            imageUrl: p.image_url ?? "",
          });
        } else {
          setNotice("That product was not found in your shop.");
        }
        setLoaded(true);
      })
      .catch(() => setLoaded(true));
  }, [editId]);

  async function uploadImage(file: File) {
    setUploading(true);
    setNotice("");
    const body = new FormData();
    body.append("file", file);
    const response = await fetch("/api/seller/upload", {
      method: "POST",
      headers: { Authorization: `Bearer ${memberAccessToken() ?? ""}` },
      body,
    });
    const data = await response.json().catch(() => ({}));
    setUploading(false);
    if (response.ok && data.url) {
      setForm((prev) => ({ ...prev, imageUrl: data.url }));
    } else {
      setNotice(data.error ?? "Image upload failed. Try again.");
    }
  }

  async function saveProduct(event: React.FormEvent) {
    event.preventDefault();
    if (uploading) {
      setNotice("Wait for the photo to finish uploading, then tap List product.");
      return;
    }
    if (!form.name.trim()) {
      setNotice("Product name is missing — fill it in, then tap List product.");
      document.getElementById("seller-name")?.focus();
      return;
    }
    if (!Number(form.price) || Number(form.price) <= 0) {
      setNotice("Price is missing — enter a price above zero (numbers only, no commas), then tap List product.");
      document.getElementById("seller-price")?.focus();
      return;
    }
    if (form.inventory === "" || Number(form.inventory) < 0) {
      setNotice("Stock is missing — enter how many you have, then tap List product.");
      document.getElementById("seller-stock")?.focus();
      return;
    }
    setBusy(true);
    setNotice("");
    const response = await fetch("/api/seller/products", {
      method: form.id ? "PATCH" : "POST",
      headers: sellerHeaders(),
      body: JSON.stringify({
        id: form.id || undefined,
        name: form.name,
        category: form.category,
        description: form.description,
        price: Number(form.price),
        inventory: Number(form.inventory),
        status: form.status,
        colors: form.colors.split(",").map((c) => c.trim()).filter(Boolean),
        imageUrl: form.imageUrl || null,
      }),
    });
    const data = await response.json().catch(() => ({}));
    setBusy(false);
    if (response.ok) {
      router.push("/seller/products");
      router.refresh();
    } else {
      setNotice(data.error ?? "Could not save the product.");
    }
  }

  return (
    <>
      <Link href="/seller/products" className="mb-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#556b2f] underline-offset-4 hover:underline">
        <ArrowLeft className="h-4 w-4" aria-hidden /> My Products
      </Link>
      <PageHeader
        eyebrow="Seller Centre"
        title={editId ? "Edit product" : "Add product"}
        description={
          editId
            ? "Update the details — changes go live in the shop instantly."
            : "Fill this in and your product goes live in the shop instantly."
        }
      />

      {notice && (
        <p role="status" className="mb-5 rounded-2xl bg-[#fdf3e0] px-4 py-3 text-sm font-semibold text-[#8a5a00]">
          {notice}
        </p>
      )}

      {!loaded ? (
        <p className="text-sm text-[#6f6a5e]">Loading product…</p>
      ) : (
        <form onSubmit={saveProduct} className="rounded-[2rem] bg-white p-5 shadow-[0_12px_32px_-18px_rgba(23,21,18,0.25)] ring-1 ring-[#171512]/5 sm:p-7">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label htmlFor="seller-name" className="text-sm font-bold">Product name</label>
              <input id="seller-name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Nike Air Zoom Example" className={inputClass} />
            </div>
            <div>
              <label htmlFor="seller-category" className="text-sm font-bold">Category</label>
              <select id="seller-category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className={inputClass}>
                {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="seller-status" className="text-sm font-bold">Badge</label>
              <select id="seller-status" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className={inputClass}>
                {["Just In", "Trending", "Best Seller", "Sustainable Materials"].map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="seller-price" className="text-sm font-bold">Price (₹)</label>
              <input id="seller-price" type="number" min="1" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} placeholder="9995" className={inputClass} />
            </div>
            <div>
              <label htmlFor="seller-stock" className="text-sm font-bold">Stock</label>
              <input id="seller-stock" type="number" min="0" value={form.inventory} onChange={(e) => setForm({ ...form, inventory: e.target.value })} placeholder="25" className={inputClass} />
            </div>
            <div>
              <label htmlFor="seller-colors" className="text-sm font-bold">Colours (comma separated)</label>
              <input id="seller-colors" value={form.colors} onChange={(e) => setForm({ ...form, colors: e.target.value })} placeholder="Black, White" className={inputClass} />
            </div>
            <div>
              <span className="text-sm font-bold">Product photo</span>
              <label
                htmlFor="seller-image"
                className="mt-1.5 flex cursor-pointer items-center gap-3 rounded-2xl border-[1.5px] border-dashed border-[#171512]/25 bg-[#f4f1ea] px-4 py-3 transition hover:border-[#556b2f] hover:bg-[#efe9db]"
              >
                {form.imageUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={form.imageUrl} alt="Product preview" className="h-12 w-12 rounded-xl object-cover" />
                ) : (
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#ece7da] text-[#171512]">
                    <ImagePlus className="h-5 w-5" aria-hidden />
                  </span>
                )}
                <span className="text-sm">
                  <span className="block font-bold">
                    {uploading ? "Uploading…" : form.imageUrl ? "Photo added — tap to change" : "Tap to upload a photo"}
                  </span>
                  <span className="text-xs text-[#6f6a5e]">PNG, JPG or WebP, up to 5 MB</span>
                </span>
              </label>
              <input
                id="seller-image"
                type="file"
                accept="image/png,image/jpeg,image/webp,image/gif"
                className="sr-only"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) uploadImage(file);
                  e.target.value = "";
                }}
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="seller-desc" className="text-sm font-bold">Description</label>
              <textarea id="seller-desc" rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="What makes this pair great?" className={inputClass} />
            </div>
          </div>
          <button type="submit" disabled={busy || uploading} className="mt-6 rounded-[3px] bg-[#171512] px-8 py-3.5 font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#556b2f] disabled:opacity-60">
            {busy ? "Saving…" : uploading ? "Uploading photo…" : form.id ? "Save changes" : "List product"}
          </button>
        </form>
      )}
    </>
  );
}

export default function AddProductPage() {
  return (
    <Suspense fallback={<p className="text-sm text-[#6f6a5e]">Loading…</p>}>
      <ProductForm />
    </Suspense>
  );
}

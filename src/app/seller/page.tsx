"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { Boxes, ImagePlus, IndianRupee, PackagePlus, Pencil, ShoppingBag, Store, Trash2, X } from "lucide-react";
import { memberAccessToken, signedInMember, type Member } from "@/lib/member";

type SellerProduct = {
  id: string;
  name: string;
  category: string;
  description: string;
  price: number;
  inventory: number;
  status: string;
  colors: string[];
  image_url: string | null;
  is_active: boolean;
};

type SellerItem = {
  id: string;
  product_name: string;
  price: number;
  quantity: number;
  orders?: {
    order_number: string;
    customer_first_name: string;
    customer_last_name: string;
    customer_email: string;
    status: string;
    created_at: string;
  };
};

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

export default function SellerCentre() {
  const [member, setMember] = useState<Member | null>(null);
  const [checked, setChecked] = useState(false);
  const [products, setProducts] = useState<SellerProduct[]>([]);
  const [items, setItems] = useState<SellerItem[]>([]);
  const [revenue, setRevenue] = useState(0);
  const [form, setForm] = useState(emptyForm);
  const [formOpen, setFormOpen] = useState(false);
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const [uploading, setUploading] = useState(false);

  const headers = useCallback(
    () => ({
      "Content-Type": "application/json",
      Authorization: `Bearer ${memberAccessToken() ?? ""}`,
    }),
    [],
  );

  const load = useCallback(async () => {
    const [productsRes, ordersRes] = await Promise.all([
      fetch("/api/seller/products", { headers: headers() }),
      fetch("/api/seller/orders", { headers: headers() }),
    ]);
    const productsData = await productsRes.json().catch(() => ({}));
    const ordersData = await ordersRes.json().catch(() => ({}));
    if (productsData.ok) setProducts(productsData.products);
    if (ordersData.ok) {
      setItems(ordersData.items);
      setRevenue(ordersData.revenue);
    }
  }, [headers]);

  useEffect(() => {
    setMember(signedInMember());
    setChecked(true);
  }, []);

  useEffect(() => {
    if (member?.role === "seller") load();
  }, [member, load]);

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
    const body = {
      id: form.id || undefined,
      name: form.name,
      category: form.category,
      description: form.description,
      price: Number(form.price),
      inventory: Number(form.inventory),
      status: form.status,
      colors: form.colors.split(",").map((c) => c.trim()).filter(Boolean),
      imageUrl: form.imageUrl || null,
    };
    const response = await fetch("/api/seller/products", {
      method: form.id ? "PATCH" : "POST",
      headers: headers(),
      body: JSON.stringify(body),
    });
    const data = await response.json().catch(() => ({}));
    setBusy(false);
    if (response.ok) {
      setNotice(form.id ? "Product updated — live in the shop." : "Product listed — live in the shop now.");
      setForm(emptyForm);
      setFormOpen(false);
      load();
    } else {
      setNotice(data.error ?? "Could not save the product.");
    }
  }

  async function deleteProduct(id: string, name: string) {
    if (!window.confirm(`Remove "${name}" from the shop?`)) return;
    const response = await fetch(`/api/seller/products?id=${id}`, {
      method: "DELETE",
      headers: headers(),
    });
    if (response.ok) {
      setNotice("Product removed from the shop.");
      load();
    }
  }

  if (!checked) return <main className="bg-[#f4f8f7] py-20 text-center text-sm text-[#5f716e]">Loading Seller Centre…</main>;

  if (!member || member.role !== "seller") {
    return (
      <main className="bg-[#f4f8f7]">
        <div className="mx-auto max-w-[640px] px-4 py-16 text-center">
          <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-[#e6f5f1] text-[#083f34]">
            <Store className="h-7 w-7" aria-hidden />
          </span>
          <h1 className="display-type mt-4 text-3xl text-[#0f2422]">Seller Centre</h1>
          <p className="mx-auto mt-2 max-w-[46ch] text-sm text-[#5f716e]">
            Sell your own products on Nike Store — list products, manage stock,
            and watch your orders and revenue, like a marketplace seller.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link href="/JoinUs" className="rounded-full bg-[#0f2422] px-7 py-3.5 text-sm font-bold text-white transition hover:bg-[#083f34]">
              Create seller account
            </Link>
            <Link href="/JoinUs?mode=signin" className="rounded-full bg-white px-7 py-3.5 text-sm font-bold text-[#0f2422] ring-1 ring-[#0f2422]/10 transition hover:bg-[#eef5f1]">
              Seller sign in
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const stock = products.reduce((s, p) => s + p.inventory, 0);
  const unitsSold = items.reduce((s, i) => s + i.quantity, 0);
  const inputClass =
    "mt-1.5 w-full rounded-2xl border-[1.5px] border-[#0f2422]/15 bg-white px-4 py-3 text-[15px] outline-none transition placeholder:text-[#8aa39c] focus:border-[#0b5a49] focus:ring-4 focus:ring-[#0b5a49]/15";

  return (
    <main className="bg-[#f4f8f7]">
      <div className="mx-auto max-w-[1180px] px-4 py-8 sm:px-6 lg:py-10">
        <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#0b5a49]">Seller Centre</p>
        <div className="mt-1 flex flex-wrap items-end justify-between gap-3">
          <h1 className="display-type text-3xl text-[#0f2422] sm:text-4xl">
            {member.shopName || `${member.firstName}'s shop`}
          </h1>
          <button
            type="button"
            onClick={() => {
              setForm(emptyForm);
              setFormOpen(!formOpen);
            }}
            className="inline-flex items-center gap-2 rounded-full bg-[#0f2422] px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#083f34]"
          >
            {formOpen ? <X className="h-4 w-4" aria-hidden /> : <PackagePlus className="h-4 w-4" aria-hidden />}
            {formOpen ? "Close" : "Add product"}
          </button>
        </div>

        {notice && (
          <p role="status" className="mt-5 rounded-2xl bg-[#e6f5f1] px-4 py-3 text-sm font-semibold text-[#083f34]">
            {notice}
          </p>
        )}

        <section className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4" aria-label="Seller numbers">
          {[
            { label: "Revenue", value: `₹ ${revenue.toLocaleString("en-IN")}`, icon: IndianRupee },
            { label: "Units sold", value: String(unitsSold), icon: ShoppingBag },
            { label: "Products listed", value: String(products.length), icon: Store },
            { label: "Stock left", value: String(stock), icon: Boxes },
          ].map((stat) => (
            <div key={stat.label} className="rounded-3xl bg-white p-5 shadow-[0_12px_32px_-18px_rgba(15,36,34,0.25)] ring-1 ring-[#0f2422]/5">
              <p className="flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#3d5550]">
                <stat.icon className="h-4 w-4 text-[#0b5a49]" aria-hidden /> {stat.label}
              </p>
              <p className="display-type mt-2 text-3xl text-[#0f2422]">{stat.value}</p>
            </div>
          ))}
        </section>

        {formOpen && (
          <form onSubmit={saveProduct} className="mt-4 rounded-[2rem] bg-white p-5 shadow-[0_12px_32px_-18px_rgba(15,36,34,0.25)] ring-1 ring-[#0f2422]/5 sm:p-7">
            <h2 className="display-type text-2xl text-[#0f2422]">{form.id ? "Edit product" : "List a new product"}</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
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
                  className="mt-1.5 flex cursor-pointer items-center gap-3 rounded-2xl border-[1.5px] border-dashed border-[#0f2422]/25 bg-[#f4f8f7] px-4 py-3 transition hover:border-[#0b5a49] hover:bg-[#eef5f1]"
                >
                  {form.imageUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={form.imageUrl} alt="Product preview" className="h-12 w-12 rounded-xl object-cover" />
                  ) : (
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#e6f5f1] text-[#083f34]">
                      <ImagePlus className="h-5 w-5" aria-hidden />
                    </span>
                  )}
                  <span className="text-sm">
                    <span className="block font-bold text-[#0f2422]">
                      {uploading ? "Uploading…" : form.imageUrl ? "Photo added — tap to change" : "Tap to upload a photo"}
                    </span>
                    <span className="text-xs text-[#5f716e]">PNG, JPG or WebP, up to 5 MB</span>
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
            <button type="submit" disabled={busy || uploading} className="mt-6 rounded-full bg-[#0f2422] px-8 py-3.5 font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#083f34] disabled:opacity-60">
              {busy ? "Saving…" : uploading ? "Uploading photo…" : form.id ? "Save changes" : "List product"}
            </button>
          </form>
        )}

        <section className="mt-8">
          <h2 className="display-type text-2xl text-[#0f2422]">Your products</h2>
          {products.length === 0 ? (
            <div className="mt-4 rounded-3xl bg-white px-6 py-12 text-center ring-1 ring-[#0f2422]/5">
              <p className="font-bold text-[#0f2422]">No products listed yet</p>
              <p className="mt-1 text-sm text-[#5f716e]">Tap Add product and your first listing goes live in the shop instantly.</p>
            </div>
          ) : (
            <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              {products.map((p) => (
                <article key={p.id} className="rounded-3xl bg-white p-3 shadow-[0_12px_32px_-18px_rgba(15,36,34,0.25)] ring-1 ring-[#0f2422]/5">
                  {p.image_url ? (
                    <Image src={p.image_url} alt={p.name} width={400} height={400} className="aspect-square w-full rounded-2xl bg-[#eef5f1] object-cover" />
                  ) : (
                    <div className="grid aspect-square w-full place-items-center rounded-2xl bg-[#eef5f1] text-[#8aa39c]"><Store className="h-8 w-8" aria-hidden /></div>
                  )}
                  <h3 className="mt-3 line-clamp-2 text-sm font-bold text-[#0f2422]">{p.name}</h3>
                  <p className="mt-0.5 text-xs text-[#5f716e]">{p.category} · {p.inventory} left</p>
                  <p className="mt-1 text-sm font-extrabold">₹ {p.price.toLocaleString("en-IN")}</p>
                  <div className="mt-3 flex gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setForm({
                          id: p.id, name: p.name, category: p.category, description: p.description,
                          price: String(p.price), inventory: String(p.inventory), status: p.status,
                          colors: (p.colors ?? []).join(", "), imageUrl: p.image_url ?? "",
                        });
                        setFormOpen(true);
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#eef5f1] py-2.5 text-[13px] font-bold text-[#0f2422] transition hover:bg-[#e6f5f1]"
                    >
                      <Pencil className="h-3.5 w-3.5" aria-hidden /> Edit
                    </button>
                    <button
                      type="button"
                      aria-label={`Delete ${p.name}`}
                      onClick={() => deleteProduct(p.id, p.name)}
                      className="grid w-10 place-items-center rounded-full ring-1 ring-[#0f2422]/15 transition hover:bg-[#fdecec]"
                    >
                      <Trash2 className="h-4 w-4 text-[#b3261e]" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        <section className="mt-10">
          <h2 className="display-type text-2xl text-[#0f2422]">Your sales</h2>
          {items.length === 0 ? (
            <p className="mt-3 text-sm text-[#5f716e]">No sales yet. When a buyer orders your product, it appears here.</p>
          ) : (
            <div className="mt-4 overflow-hidden rounded-3xl bg-white ring-1 ring-[#0f2422]/5">
              <ul className="divide-y divide-[#0f2422]/5">
                {items.map((item) => (
                  <li key={item.id} className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-bold text-[#0f2422]">{item.product_name} × {item.quantity}</span>
                      <span className="text-xs text-[#5f716e]">
                        {item.orders?.order_number} · {item.orders?.customer_first_name} {item.orders?.customer_last_name} · {item.orders?.status}
                      </span>
                    </span>
                    <span className="font-extrabold">₹ {(item.price * item.quantity).toLocaleString("en-IN")}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

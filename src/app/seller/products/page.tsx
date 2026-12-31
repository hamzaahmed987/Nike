"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { PackagePlus, Pencil, Search, Store, Trash2 } from "lucide-react";
import { EmptyState, PageHeader } from "../../admin-panel/admin-ui";
import { sellerHeaders, useSellerData } from "../seller-ui";

export default function SellerProducts() {
  const { products, loading, load } = useSellerData();
  const [query, setQuery] = useState("");
  const [notice, setNotice] = useState("");

  const shown = products.filter((p) =>
    `${p.name} ${p.category}`.toLowerCase().includes(query.trim().toLowerCase()),
  );

  async function deleteProduct(id: string, name: string) {
    if (!window.confirm(`Remove "${name}" from the shop?`)) return;
    const response = await fetch(`/api/seller/products?id=${id}`, {
      method: "DELETE",
      headers: sellerHeaders(),
    });
    if (response.ok) {
      setNotice("Product removed from the shop.");
      load();
    } else {
      setNotice("Could not remove the product. Try again.");
    }
  }

  return (
    <>
      <PageHeader
        eyebrow="Seller Centre"
        title="My Products"
        description="Everything you have listed in the shop. Edit price or stock, or remove a product."
      />

      {notice && (
        <p role="status" className="mb-5 rounded-2xl bg-[#ece7da] px-4 py-3 text-sm font-semibold text-[#171512]">
          {notice}
        </p>
      )}

      <div className="mb-6 flex flex-wrap items-center gap-3">
        <label className="flex min-w-[220px] flex-1 items-center gap-2 rounded-full bg-white px-4 py-3 ring-1 ring-[#171512]/10 focus-within:ring-2 focus-within:ring-[#556b2f]/40">
          <Search className="h-4 w-4 shrink-0 text-[#6f6a5e]" aria-hidden />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search your products…"
            className="w-full bg-transparent text-sm outline-none placeholder:text-[#6f6a5e]"
            aria-label="Search your products"
          />
        </label>
        <Link href="/seller/products/new" className="inline-flex items-center gap-2 rounded-[3px] bg-[#171512] px-6 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#556b2f]">
          <PackagePlus className="h-4 w-4" aria-hidden /> Add product
        </Link>
      </div>

      {loading ? (
        <p className="text-sm text-[#6f6a5e]">Loading…</p>
      ) : products.length === 0 ? (
        <EmptyState
          title="No products listed yet"
          description="Tap Add product and your first listing goes live in the shop instantly."
        />
      ) : shown.length === 0 ? (
        <EmptyState title="Nothing matches" description={`No product matches "${query}".`} />
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {shown.map((p) => (
            <article key={p.id} className="rounded-3xl bg-white p-3 shadow-[0_12px_32px_-18px_rgba(23,21,18,0.25)] ring-1 ring-[#171512]/5">
              {p.image_url ? (
                <Image src={p.image_url} alt={p.name} width={400} height={400} className="aspect-square w-full rounded-2xl bg-[#efe9db] object-cover" />
              ) : (
                <div className="grid aspect-square w-full place-items-center rounded-2xl bg-[#efe9db] text-[#a39a86]">
                  <Store className="h-8 w-8" aria-hidden />
                </div>
              )}
              <h3 className="mt-3 line-clamp-2 text-sm font-bold">{p.name}</h3>
              <p className="mt-0.5 text-xs text-[#6f6a5e]">{p.category} · {p.inventory} left</p>
              <p className="mt-1 text-sm font-extrabold">₹ {p.price.toLocaleString("en-IN")}</p>
              <div className="mt-3 flex gap-2">
                <Link
                  href={`/seller/products/new?edit=${p.id}`}
                  className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#efe9db] py-2.5 text-[13px] font-bold transition hover:bg-[#ece7da]"
                >
                  <Pencil className="h-3.5 w-3.5" aria-hidden /> Edit
                </Link>
                <button
                  type="button"
                  aria-label={`Delete ${p.name}`}
                  onClick={() => deleteProduct(p.id, p.name)}
                  className="grid w-10 place-items-center rounded-full ring-1 ring-[#171512]/15 transition hover:bg-[#fdecec]"
                >
                  <Trash2 className="h-4 w-4 text-[#b3261e]" />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </>
  );
}

"use client";

import Link from "next/link";
import { ArrowRight, PackagePlus } from "lucide-react";
import { EmptyState, PageHeader, StatCard } from "../admin-panel/admin-ui";
import { useSellerData } from "./seller-ui";

export default function SellerOverview() {
  const { products, items, revenue, loading } = useSellerData();
  const unitsSold = items.reduce((sum, i) => sum + i.quantity, 0);
  const stock = products.reduce((sum, p) => sum + p.inventory, 0);
  const lowStock = products.filter((p) => p.inventory <= 5);
  const recent = items.slice(0, 5);

  return (
    <>
      <PageHeader
        eyebrow="Seller Centre"
        title="Overview"
        description="Your shop at a glance — revenue, sales, products and stock. Each job has its own page in the menu."
      />

      <section className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4" aria-label="Shop numbers">
        <StatCard label="Revenue" value={`₹ ${revenue.toLocaleString("en-IN")}`} hint="From your product sales" />
        <StatCard label="Units sold" value={String(unitsSold)} tone="amber" />
        <StatCard label="Products listed" value={String(products.length)} tone="blue" />
        <StatCard label="Stock left" value={String(stock)} hint={lowStock.length ? `${lowStock.length} low on stock` : "Healthy"} tone={lowStock.length ? "red" : "teal"} />
      </section>

      <div className="mt-6 flex flex-wrap gap-3">
        <Link href="/seller/products/new" className="inline-flex items-center gap-2 rounded-[3px] bg-[#171512] px-6 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#556b2f]">
          <PackagePlus className="h-4 w-4" aria-hidden /> Add product
        </Link>
        <Link href="/seller/products" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-[#171512] ring-1 ring-[#171512]/10 transition hover:bg-[#efe9db]">
          Manage products <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>

      <section className="mt-10">
        <div className="mb-4 flex items-end justify-between gap-3">
          <h2 className="font-[family-name:var(--font-admin-display)] text-2xl font-bold">Recent sales</h2>
          <Link href="/seller/orders" className="text-sm font-bold text-[#556b2f] underline-offset-4 hover:underline">
            All orders
          </Link>
        </div>
        {loading ? (
          <p className="text-sm text-[#6f6a5e]">Loading…</p>
        ) : recent.length === 0 ? (
          <EmptyState
            title="No sales yet"
            description="When a buyer orders one of your products, the sale appears here and in Orders & Sales."
          />
        ) : (
          <div className="overflow-hidden rounded-3xl bg-white ring-1 ring-[#171512]/5">
            <ul className="divide-y divide-[#171512]/5">
              {recent.map((item) => (
                <li key={item.id} className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-bold">{item.product_name} × {item.quantity}</span>
                    <span className="text-xs text-[#6f6a5e]">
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

      {lowStock.length > 0 && (
        <section className="mt-10">
          <h2 className="mb-4 font-[family-name:var(--font-admin-display)] text-2xl font-bold">Needs attention</h2>
          <div className="overflow-hidden rounded-3xl bg-white ring-1 ring-[#171512]/5">
            <ul className="divide-y divide-[#171512]/5">
              {lowStock.map((p) => (
                <li key={p.id} className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
                  <span className="text-sm font-bold">{p.name}</span>
                  <span className={`rounded-full px-3 py-1 text-xs font-bold ${p.inventory === 0 ? "bg-[#fdecec] text-[#b3261e]" : "bg-[#fdf3e0] text-[#8a5a00]"}`}>
                    {p.inventory === 0 ? "Out of stock" : `Only ${p.inventory} left`}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}

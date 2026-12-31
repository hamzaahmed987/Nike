"use client";

import { EmptyState, PageHeader, StatCard } from "../../admin-panel/admin-ui";
import { useSellerData } from "../seller-ui";

export default function SellerOrders() {
  const { items, revenue, loading } = useSellerData();
  const unitsSold = items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <>
      <PageHeader
        eyebrow="Seller Centre"
        title="Orders & Sales"
        description="Every time a buyer orders one of your products, the sale lands here."
      />

      <section className="mb-8 grid grid-cols-2 gap-3 sm:gap-4" aria-label="Sales numbers">
        <StatCard label="Revenue" value={`₹ ${revenue.toLocaleString("en-IN")}`} hint="Excluding cancelled orders" />
        <StatCard label="Units sold" value={String(unitsSold)} tone="amber" />
      </section>

      {loading ? (
        <p className="text-sm text-[#5f716e]">Loading…</p>
      ) : items.length === 0 ? (
        <EmptyState
          title="No sales yet"
          description="List a product and share your shop — your first sale will show up here with the buyer and order number."
        />
      ) : (
        <div className="overflow-hidden rounded-3xl bg-white ring-1 ring-[#0f2422]/5">
          <ul className="divide-y divide-[#0f2422]/5">
            {items.map((item) => (
              <li key={item.id} className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
                <span className="min-w-0">
                  <span className="block truncate text-sm font-bold">{item.product_name} × {item.quantity}</span>
                  <span className="text-xs text-[#5f716e]">
                    {item.orders?.order_number} · {item.orders?.customer_first_name} {item.orders?.customer_last_name} · {item.orders?.customer_email}
                    {item.orders?.created_at ? ` · ${new Date(item.orders.created_at).toLocaleDateString("en-IN")}` : ""}
                  </span>
                </span>
                <span className="flex items-center gap-3">
                  <span className="rounded-full bg-[#e6f5f1] px-3 py-1 text-xs font-bold capitalize text-[#083f34]">
                    {item.orders?.status}
                  </span>
                  <span className="font-extrabold">₹ {(item.price * item.quantity).toLocaleString("en-IN")}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}

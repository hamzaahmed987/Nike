import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { formatDate, formatPrice, getAdminData } from "../../../lib/admin/data";
import { ordersConfigured } from "../../../lib/admin/orders";
import { EmptyState, PageHeader, StatCard } from "../admin-ui";

export const dynamic = "force-dynamic";

export default async function AdminOverview() {
  const { products, orders, stats, lowStock, outOfStock } = await getAdminData();

  const last7 = Array.from({ length: 7 }, (_, i) => {
    const day = new Date();
    day.setDate(day.getDate() - (6 - i));
    const key = day.toISOString().slice(0, 10);
    const total = orders
      .filter((o) => o.status !== "cancelled" && o.createdAt.slice(0, 10) === key)
      .reduce((sum, o) => sum + o.total, 0);
    return { label: day.toLocaleDateString("en-IN", { weekday: "short" }), total };
  });
  const maxDay = Math.max(...last7.map((d) => d.total), 1);
  const topProducts = [...products].sort((a, b) => b.sold - a.sold).slice(0, 5);
  const attention = [...outOfStock, ...lowStock].slice(0, 5);

  return (
    <>
      <PageHeader
        eyebrow="Overview"
        title="How the store is doing"
        description="Sales, orders and stock in one clean view. Numbers update as soon as a customer checks out."
      />

      {!ordersConfigured() && (
        <p className="mb-6 rounded-3xl bg-[#fdf3e0] px-5 py-4 text-sm font-semibold text-[#7a5410] ring-1 ring-[#e8a23a]/30">
          Order storage is not connected in this environment, so sales will show
          as zero here. Stock below is live from Sanity.
        </p>
      )}

      <section className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4" aria-label="Key numbers">
        <StatCard label="Revenue" value={formatPrice(stats.revenue)} hint="All orders, excluding cancelled" />
        <StatCard label="Orders" value={String(stats.orders)} hint={`${stats.itemsSold} items sold`} tone="blue" />
        <StatCard label="Customers" value={String(stats.customers)} hint={`Avg order ${formatPrice(stats.avgOrder)}`} />
        <StatCard
          label="Stock left"
          value={String(stats.stockLeft)}
          hint={`${stats.lowStock} low · ${stats.outOfStock} out of stock`}
          tone={stats.outOfStock > 0 ? "red" : stats.lowStock > 0 ? "amber" : "teal"}
        />
      </section>

      <div className="mt-4 grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
        <section className="rounded-3xl bg-white p-5 shadow-[0_12px_32px_-18px_rgba(46,40,34,0.25)] ring-1 ring-[#2e2822]/5 sm:p-6">
          <h2 className="font-[family-name:var(--font-admin-display)] text-lg font-bold">
            Sales, last 7 days
          </h2>
          <div className="mt-6 flex h-36 items-end gap-2 sm:gap-3" aria-hidden>
            {last7.map((day) => (
              <div key={day.label} className="flex flex-1 flex-col items-center gap-2">
                <span className="text-[11px] font-bold text-[#5c554a]">
                  {day.total ? formatPrice(day.total) : ""}
                </span>
                <div
                  className="w-full rounded-t-xl bg-[#8a7a5c] transition-all"
                  style={{ height: `${Math.max((day.total / maxDay) * 100, 3)}%` }}
                />
                <span className="text-[11px] font-semibold uppercase tracking-wide text-[#8a8172]">
                  {day.label}
                </span>
              </div>
            ))}
          </div>
          {stats.orders === 0 && (
            <p className="mt-4 text-sm text-[#8a8172]">
              No sales yet. The first checkout will appear here instantly.
            </p>
          )}
        </section>

        <section className="rounded-3xl bg-white p-5 shadow-[0_12px_32px_-18px_rgba(46,40,34,0.25)] ring-1 ring-[#2e2822]/5 sm:p-6">
          <div className="flex items-center justify-between">
            <h2 className="font-[family-name:var(--font-admin-display)] text-lg font-bold">
              Stock needing attention
            </h2>
            <Link href="/admin-panel/products" className="inline-flex items-center gap-1 text-[13px] font-bold text-[#8a7a5c]">
              All stock <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          </div>
          {attention.length === 0 ? (
            <p className="mt-4 text-sm text-[#8a8172]">
              Everything is healthy — no product is low or out of stock.
            </p>
          ) : (
            <ul className="mt-4 space-y-3">
              {attention.map((p) => (
                <li key={p._id} className="flex items-center justify-between gap-3">
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-semibold">{p.productName}</span>
                    <span className="text-xs text-[#8a8172]">{p.category}</span>
                  </span>
                  <span
                    className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-extrabold ${
                      p.remaining === 0
                        ? "bg-[#fdecec] text-[#b3261e]"
                        : "bg-[#fdf3e0] text-[#7a5410]"
                    }`}
                  >
                    {p.remaining === 0 ? "Out of stock" : `${p.remaining} left`}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-2">
        <section className="rounded-3xl bg-white p-5 shadow-[0_12px_32px_-18px_rgba(46,40,34,0.25)] ring-1 ring-[#2e2822]/5 sm:p-6">
          <div className="flex items-center justify-between">
            <h2 className="font-[family-name:var(--font-admin-display)] text-lg font-bold">
              Recent orders
            </h2>
            <Link href="/admin-panel/orders" className="inline-flex items-center gap-1 text-[13px] font-bold text-[#8a7a5c]">
              All orders <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          </div>
          {orders.length === 0 ? (
            <p className="mt-4 text-sm text-[#8a8172]">No orders yet.</p>
          ) : (
            <ul className="mt-4 divide-y divide-[#2e2822]/5">
              {orders.slice(0, 5).map((order) => (
                <li key={order.orderId} className="flex items-center justify-between gap-3 py-3">
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-semibold">
                      {order.customer.firstName} {order.customer.lastName}
                    </span>
                    <span className="text-xs text-[#8a8172]">
                      {order.orderId} · {formatDate(order.createdAt)} ·{" "}
                      {order.items.reduce((s, i) => s + i.quantity, 0)} items
                    </span>
                  </span>
                  <span className="shrink-0 text-sm font-extrabold">{formatPrice(order.total)}</span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="rounded-3xl bg-white p-5 shadow-[0_12px_32px_-18px_rgba(46,40,34,0.25)] ring-1 ring-[#2e2822]/5 sm:p-6">
          <h2 className="font-[family-name:var(--font-admin-display)] text-lg font-bold">
            Best sellers
          </h2>
          {topProducts.every((p) => p.sold === 0) ? (
            <p className="mt-4 text-sm text-[#8a8172]">
              Nothing sold yet — best sellers will rank here by units sold.
            </p>
          ) : (
            <ul className="mt-4 space-y-3">
              {topProducts
                .filter((p) => p.sold > 0)
                .map((p) => (
                  <li key={p._id} className="flex items-center justify-between gap-3">
                    <span className="truncate text-sm font-semibold">{p.productName}</span>
                    <span className="shrink-0 rounded-full bg-[#f3ecdd] px-2.5 py-1 text-xs font-extrabold text-[#2e2822]">
                      {p.sold} sold
                    </span>
                  </li>
                ))}
            </ul>
          )}
        </section>
      </div>

      {products.length === 0 && (
        <div className="mt-4">
          <EmptyState
            title="No products found"
            description="The Sanity catalogue returned no products. Check the Sanity project connection."
          />
        </div>
      )}
    </>
  );
}

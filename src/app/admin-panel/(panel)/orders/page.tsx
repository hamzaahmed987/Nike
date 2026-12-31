import { formatDate, formatPrice, getAdminData } from "../../../../lib/admin/data";
import { EmptyState, PageHeader, StatCard } from "../../admin-ui";

export const dynamic = "force-dynamic";

const STATUS_STYLE: Record<string, string> = {
  new: "bg-[#e7ebff] text-[#3b4a9e]",
  confirmed: "bg-[#e6f5f1] text-[#083f34]",
  shipped: "bg-[#fdf3e0] text-[#7a5410]",
  delivered: "bg-[#e6f5f1] text-[#0b5a49]",
  cancelled: "bg-[#fdecec] text-[#b3261e]",
};

export default async function AdminOrders() {
  const { orders, stats } = await getAdminData();

  return (
    <>
      <PageHeader
        eyebrow="Orders"
        title="Who is buying"
        description="Every checkout lands here with the customer, items and total."
      />

      <section className="mb-4 grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4" aria-label="Order numbers">
        <StatCard label="Total orders" value={String(stats.orders)} />
        <StatCard label="Revenue" value={formatPrice(stats.revenue)} tone="blue" />
        <StatCard label="Items sold" value={String(stats.itemsSold)} />
        <StatCard label="Average order" value={formatPrice(stats.avgOrder)} tone="amber" />
      </section>

      {orders.length === 0 ? (
        <EmptyState
          title="No orders yet"
          description="When a customer completes checkout on the store, their order will appear here instantly with full details."
        />
      ) : (
        <section className="overflow-hidden rounded-3xl bg-white shadow-[0_12px_32px_-18px_rgba(15,36,34,0.25)] ring-1 ring-[#0f2422]/5">
          <ul className="divide-y divide-[#0f2422]/5">
            {orders.map((order) => (
              <li key={order.orderId} className="px-5 py-4 sm:px-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-[family-name:var(--font-admin-display)] text-[15px] font-bold">
                      {order.customer.firstName} {order.customer.lastName}
                      <span
                        className={`ml-2.5 rounded-full px-2.5 py-0.5 align-middle text-[11px] font-extrabold uppercase tracking-wide ${STATUS_STYLE[order.status] ?? STATUS_STYLE.new}`}
                      >
                        {order.status}
                      </span>
                    </p>
                    <p className="mt-0.5 text-[13px] text-[#5f716e]">
                      {order.orderId} · {formatDate(order.createdAt)} · {order.customer.email}
                      {order.customer.phone ? ` · ${order.customer.phone}` : ""}
                    </p>
                    <p className="mt-1.5 text-sm text-[#3d5550]">
                      {order.items
                        .map((i) => `${i.name} × ${i.quantity}`)
                        .join(", ")}
                    </p>
                    {order.customer.address && (
                      <p className="mt-0.5 text-[13px] text-[#5f716e]">{order.customer.address}</p>
                    )}
                  </div>
                  <p className="shrink-0 font-[family-name:var(--font-admin-display)] text-lg font-bold">
                    {formatPrice(order.total)}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}

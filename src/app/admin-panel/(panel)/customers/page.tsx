import { formatDate, formatPrice, getAdminData } from "../../../../lib/admin/data";
import { EmptyState, PageHeader, StatCard } from "../../admin-ui";

export const dynamic = "force-dynamic";

export default async function AdminCustomers() {
  const { orders, stats } = await getAdminData();

  const byEmail = new Map<
    string,
    { name: string; email: string; phone: string; orders: number; spent: number; lastOrder: string }
  >();
  for (const order of orders) {
    if (order.status === "cancelled") continue;
    const key = order.customer.email.toLowerCase();
    const existing = byEmail.get(key);
    if (existing) {
      existing.orders += 1;
      existing.spent += order.total;
      if (order.createdAt > existing.lastOrder) existing.lastOrder = order.createdAt;
    } else {
      byEmail.set(key, {
        name: `${order.customer.firstName} ${order.customer.lastName}`.trim(),
        email: order.customer.email,
        phone: order.customer.phone,
        orders: 1,
        spent: order.total,
        lastOrder: order.createdAt,
      });
    }
  }
  const customers = [...byEmail.values()].sort((a, b) => b.spent - a.spent);
  const repeat = customers.filter((c) => c.orders > 1).length;

  return (
    <>
      <PageHeader
        eyebrow="Customers"
        title="Who your buyers are"
        description="Everyone who has ordered, ranked by total spend."
      />

      <section className="mb-4 grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4" aria-label="Customer numbers">
        <StatCard label="Customers" value={String(stats.customers)} />
        <StatCard label="Repeat buyers" value={String(repeat)} hint="Ordered more than once" tone="blue" />
        <StatCard label="Revenue" value={formatPrice(stats.revenue)} />
        <StatCard label="Average order" value={formatPrice(stats.avgOrder)} tone="amber" />
      </section>

      {customers.length === 0 ? (
        <EmptyState
          title="No customers yet"
          description="Customers appear here automatically after their first checkout."
        />
      ) : (
        <section className="overflow-hidden rounded-3xl bg-white shadow-[0_12px_32px_-18px_rgba(15,36,34,0.25)] ring-1 ring-[#0f2422]/5">
          <ul className="divide-y divide-[#0f2422]/5">
            {customers.map((c) => (
              <li key={c.email} className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 sm:px-6">
                <div className="flex min-w-0 items-center gap-3.5">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#e6f5f1] font-[family-name:var(--font-admin-display)] text-sm font-bold text-[#083f34]">
                    {c.name.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase() || "?"}
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate font-[family-name:var(--font-admin-display)] text-[15px] font-bold">
                      {c.name}
                    </span>
                    <span className="block truncate text-[13px] text-[#5f716e]">
                      {c.email}
                      {c.phone ? ` · ${c.phone}` : ""}
                    </span>
                  </span>
                </div>
                <div className="shrink-0 text-right">
                  <p className="font-[family-name:var(--font-admin-display)] text-[15px] font-bold">
                    {formatPrice(c.spent)}
                  </p>
                  <p className="text-xs text-[#5f716e]">
                    {c.orders} {c.orders === 1 ? "order" : "orders"} · last {formatDate(c.lastOrder)}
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

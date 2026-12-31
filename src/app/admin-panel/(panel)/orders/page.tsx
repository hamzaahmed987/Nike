import { formatPrice, getAdminData } from "../../../../lib/admin/data";
import { EmptyState, PageHeader, StatCard } from "../../admin-ui";
import OrdersClient from "./orders-client";

export const dynamic = "force-dynamic";

export default async function AdminOrders() {
  const { orders, stats } = await getAdminData();

  return (
    <>
      <PageHeader
        eyebrow="Orders"
        title="Who is buying"
        description="Every checkout lands here. Change a status and the customer's tracking page updates instantly."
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
        <OrdersClient initialOrders={orders} />
      )}
    </>
  );
}

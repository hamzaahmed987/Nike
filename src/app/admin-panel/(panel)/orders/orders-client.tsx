"use client";

import { useMemo, useState } from "react";
import { Download, Search } from "lucide-react";
import type { Order } from "../../../../lib/admin/orders";

const STATUSES = ["new", "confirmed", "shipped", "delivered", "cancelled"] as const;

const STATUS_STYLE: Record<string, string> = {
  new: "bg-[#e7ebff] text-[#3b4a9e]",
  confirmed: "bg-[#ece7da] text-[#171512]",
  shipped: "bg-[#fdf3e0] text-[#7a5410]",
  delivered: "bg-[#ece7da] text-[#556b2f]",
  cancelled: "bg-[#fdecec] text-[#b3261e]",
};

function formatPrice(value: number) {
  return `₹ ${value.toLocaleString("en-IN")}`;
}
function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function OrdersClient({ initialOrders }: { initialOrders: Order[] }) {
  const [orders, setOrders] = useState(initialOrders);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [savingId, setSavingId] = useState<string | null>(null);
  const [notice, setNotice] = useState("");

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return orders.filter((o) => {
      if (statusFilter !== "all" && o.status !== statusFilter) return false;
      if (!q) return true;
      const hay =
        `${o.orderId} ${o.customer.firstName} ${o.customer.lastName} ${o.customer.email} ${o.customer.phone} ${o.items.map((i) => i.name).join(" ")}`.toLowerCase();
      return hay.includes(q);
    });
  }, [orders, query, statusFilter]);

  async function changeStatus(orderId: string, status: Order["status"]) {
    setSavingId(orderId);
    setNotice("");
    const response = await fetch("/api/admin/orders", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ orderId, status }),
    });
    setSavingId(null);
    if (response.ok) {
      setOrders((prev) => prev.map((o) => (o.orderId === orderId ? { ...o, status } : o)));
      setNotice(`${orderId} marked ${status}. Customer tracking updated.`);
    } else {
      const data = await response.json().catch(() => ({}));
      setNotice(data.error ?? "Could not update that order.");
    }
  }

  function exportCsv() {
    const rows = [
      ["Order ID", "Date", "Customer", "Email", "Phone", "Address", "Items", "Total", "Status"],
      ...visible.map((o) => [
        o.orderId,
        o.createdAt.slice(0, 10),
        `${o.customer.firstName} ${o.customer.lastName}`,
        o.customer.email,
        o.customer.phone,
        o.customer.address,
        o.items.map((i) => `${i.name} x${i.quantity}`).join("; "),
        String(o.total),
        o.status,
      ]),
    ];
    const csv = rows
      .map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(","))
      .join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "nike-orders.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <>
      <div className="mb-4 flex flex-wrap items-center gap-2.5">
        <label className="flex min-w-[200px] flex-1 items-center gap-2.5 rounded-full border-[1.5px] border-[#171512]/10 bg-white py-2.5 pl-4 pr-3 shadow-sm transition focus-within:border-[#556b2f] focus-within:ring-4 focus-within:ring-[#556b2f]/15 sm:max-w-sm">
          <Search className="h-4 w-4 shrink-0 text-[#6f6a5e]" aria-hidden />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search order, customer, product…"
            className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-[#a39a86]"
            aria-label="Search orders"
          />
        </label>
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by status">
          {["all", ...STATUSES].map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setStatusFilter(s)}
              className={`rounded-full px-3.5 py-2 text-[13px] font-bold capitalize transition ${
                statusFilter === s
                  ? "bg-[#171512] text-white"
                  : "bg-white text-[#4a463c] ring-1 ring-[#171512]/10 hover:bg-[#efe9db]"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={exportCsv}
          disabled={visible.length === 0}
          className="ml-auto inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-bold text-[#171512] shadow-sm ring-1 ring-[#171512]/10 transition hover:bg-[#efe9db] disabled:opacity-50"
        >
          <Download className="h-4 w-4" aria-hidden /> Export CSV
        </button>
      </div>

      {notice && (
        <p role="status" className="mb-4 rounded-2xl bg-[#ece7da] px-4 py-3 text-sm font-semibold text-[#171512]">
          {notice}
        </p>
      )}

      {visible.length === 0 ? (
        <div className="rounded-3xl bg-white px-6 py-12 text-center ring-1 ring-[#171512]/5">
          <p className="font-bold text-[#171512]">No orders match</p>
          <p className="mt-1 text-sm text-[#6f6a5e]">Try a different search or status.</p>
        </div>
      ) : (
        <section className="overflow-hidden rounded-3xl bg-white shadow-[0_12px_32px_-18px_rgba(23,21,18,0.25)] ring-1 ring-[#171512]/5">
          <ul className="divide-y divide-[#171512]/5">
            {visible.map((order) => (
              <li key={order.orderId} className="px-5 py-4 sm:px-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-[family-name:var(--font-admin-display)] text-[15px] font-bold">
                      {order.customer.firstName} {order.customer.lastName}
                      <span
                        className={`ml-2.5 rounded-full px-2.5 py-0.5 align-middle text-[11px] font-extrabold uppercase tracking-wide ${STATUS_STYLE[order.status]}`}
                      >
                        {order.status}
                      </span>
                    </p>
                    <p className="mt-0.5 text-[13px] text-[#6f6a5e]">
                      {order.orderId} · {formatDate(order.createdAt)} · {order.customer.email}
                      {order.customer.phone ? ` · ${order.customer.phone}` : ""}
                    </p>
                    <p className="mt-1.5 text-sm text-[#4a463c]">
                      {order.items.map((i) => `${i.name} × ${i.quantity}`).join(", ")}
                    </p>
                    {order.customer.address && (
                      <p className="mt-0.5 text-[13px] text-[#6f6a5e]">{order.customer.address}</p>
                    )}
                  </div>
                  <div className="shrink-0 text-right">
                    <p className="font-[family-name:var(--font-admin-display)] text-lg font-bold">
                      {formatPrice(order.total)}
                    </p>
                    <label className="mt-2 block text-left">
                      <span className="sr-only">Update status for {order.orderId}</span>
                      <select
                        value={order.status}
                        disabled={savingId === order.orderId}
                        onChange={(e) => changeStatus(order.orderId, e.target.value as Order["status"])}
                        className="rounded-full border-[1.5px] border-[#171512]/15 bg-white px-3 py-2 text-[13px] font-bold capitalize outline-none transition focus:border-[#556b2f] disabled:opacity-60"
                      >
                        {STATUSES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}

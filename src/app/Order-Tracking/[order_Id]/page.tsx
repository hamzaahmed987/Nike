"use client";

import Link from "next/link";
import { use, useEffect, useState } from "react";
import { CheckCircle2, Package, PackageCheck, Search, Truck } from "lucide-react";

type TrackedOrder = {
  orderId: string;
  createdAt: string;
  status: string;
  name: string;
  items: Array<{ id: string; name: string; price: number; quantity: number }>;
  total: number;
};

const STEPS = [
  { key: "new", label: "Order placed", icon: Package },
  { key: "confirmed", label: "Confirmed", icon: CheckCircle2 },
  { key: "shipped", label: "On its way", icon: Truck },
  { key: "delivered", label: "Delivered", icon: PackageCheck },
];

export default function OrderTracking({ params }: { params: Promise<{ order_Id: string }> }) {
  const { order_Id } = use(params);
  const [orderId, setOrderId] = useState(order_Id === "track" ? "" : order_Id);
  const [email, setEmail] = useState("");
  const [order, setOrder] = useState<TrackedOrder | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem("orderDetails");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed?.formData?.email) setEmail(parsed.formData.email);
      }
    } catch {}
  }, []);

  async function track(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError("");
    setOrder(null);
    const response = await fetch(
      `/api/orders/track?orderId=${encodeURIComponent(orderId.trim())}&email=${encodeURIComponent(email.trim())}`,
    );
    const data = await response.json().catch(() => ({}));
    setBusy(false);
    if (response.ok) setOrder(data.order);
    else setError(data.error ?? "Could not track that order. Try again.");
  }

  const stepIndex = order ? STEPS.findIndex((s) => s.key === order.status) : -1;

  return (
    <main className="bg-[#f4f1ea]">
      <div className="mx-auto max-w-[640px] px-4 py-10 sm:py-14">
        <p className="text-center text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#556b2f]">
          Order Tracking
        </p>
        <h1 className="display-type mt-1 text-center text-3xl text-[#171512] sm:text-4xl">
          Where is my order?
        </h1>
        <p className="mx-auto mt-2 max-w-[44ch] text-center text-sm text-[#6f6a5e]">
          Enter the order ID from your confirmation and the email you checked out with.
        </p>

        <form
          onSubmit={track}
          className="mt-8 rounded-[2rem] bg-white p-5 shadow-[0_12px_32px_-18px_rgba(23,21,18,0.25)] ring-1 ring-[#171512]/5 sm:p-7"
        >
          <label htmlFor="track-id" className="text-sm font-bold text-[#171512]">Order ID</label>
          <input
            id="track-id"
            value={orderId}
            onChange={(e) => setOrderId(e.target.value)}
            placeholder="ORD-123456"
            required
            className="mt-1.5 w-full rounded-full border-[1.5px] border-[#171512]/15 px-4.5 py-3 text-[15px] outline-none transition placeholder:text-[#a39a86] focus:border-[#556b2f] focus:ring-4 focus:ring-[#556b2f]/15"
          />
          <label htmlFor="track-email" className="mt-4 block text-sm font-bold text-[#171512]">Email</label>
          <input
            id="track-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            required
            className="mt-1.5 w-full rounded-full border-[1.5px] border-[#171512]/15 px-4.5 py-3 text-[15px] outline-none transition placeholder:text-[#a39a86] focus:border-[#556b2f] focus:ring-4 focus:ring-[#556b2f]/15"
          />
          {error && (
            <p role="alert" className="mt-4 rounded-2xl bg-[#fdecec] px-4 py-3 text-sm font-semibold text-[#b3261e]">
              {error}
            </p>
          )}
          <button
            type="submit"
            disabled={busy}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-[3px] bg-[#171512] py-3.5 font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#556b2f] disabled:opacity-60"
          >
            <Search className="h-4.5 w-4.5" aria-hidden />
            {busy ? "Tracking…" : "Track order"}
          </button>
        </form>

        {order && (
          <section className="mt-4 rounded-[2rem] bg-white p-5 shadow-[0_12px_32px_-18px_rgba(23,21,18,0.25)] ring-1 ring-[#171512]/5 sm:p-7" aria-live="polite">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="display-type text-xl text-[#171512]">{order.orderId}</h2>
              <p className="text-sm text-[#6f6a5e]">
                Placed {new Date(order.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
              </p>
            </div>

            {order.status === "cancelled" ? (
              <p className="mt-4 rounded-2xl bg-[#fdecec] px-4 py-3 text-sm font-semibold text-[#b3261e]">
                This order was cancelled. Contact us from the Help page if that looks wrong.
              </p>
            ) : (
              <ol className="mt-6 grid grid-cols-4 gap-1">
                {STEPS.map((step, i) => {
                  const done = i <= stepIndex;
                  return (
                    <li key={step.key} className="flex flex-col items-center text-center">
                      <span
                        className={`grid h-11 w-11 place-items-center rounded-full transition ${
                          done ? "bg-[#171512] text-[#d7e94a]" : "bg-[#efe9db] text-[#a39a86]"
                        }`}
                      >
                        <step.icon className="h-5 w-5" aria-hidden />
                      </span>
                      <span className={`mt-2 text-[11px] font-bold leading-tight sm:text-xs ${done ? "text-[#171512]" : "text-[#a39a86]"}`}>
                        {step.label}
                      </span>
                    </li>
                  );
                })}
              </ol>
            )}

            <ul className="mt-6 divide-y divide-[#171512]/5 border-t border-[#171512]/10">
              {order.items.map((item, i) => (
                <li key={i} className="flex justify-between gap-3 py-3 text-sm">
                  <span className="font-semibold text-[#171512]">
                    {item.name} <span className="font-normal text-[#6f6a5e]">× {item.quantity}</span>
                  </span>
                  <span className="font-extrabold">₹ {(item.price * item.quantity).toLocaleString("en-IN")}</span>
                </li>
              ))}
            </ul>
            <div className="flex justify-between border-t border-[#171512]/10 pt-4 text-lg font-extrabold text-[#171512]">
              <span>Total</span>
              <span>₹ {order.total.toLocaleString("en-IN")}</span>
            </div>
          </section>
        )}

        <p className="mt-6 text-center text-sm text-[#6f6a5e]">
          Need a hand? <Link href="/Help" className="font-bold text-[#556b2f] hover:underline">Visit Help</Link>
        </p>
      </div>
    </main>
  );
}

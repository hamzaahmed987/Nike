"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Heart, Package, Settings, ShoppingBag } from "lucide-react";
import { memberAccessToken, signedInMember, type Member } from "@/lib/member";

type BuyerOrder = {
  order_number: string;
  status: string;
  total: number;
  created_at: string;
  order_items: Array<{
    product_name: string;
    price: number;
    quantity: number;
    seller_name?: string;
  }>;
};

const STATUS_STYLE: Record<string, string> = {
  new: "bg-[#e7ebff] text-[#3b4a9e]",
  confirmed: "bg-[#f3ecdd] text-[#2e2822]",
  shipped: "bg-[#fdf3e0] text-[#7a5410]",
  delivered: "bg-[#f3ecdd] text-[#8a7a5c]",
  cancelled: "bg-[#fdecec] text-[#b3261e]",
};

export default function Account() {
  const [member, setMember] = useState<Member | null>(null);
  const [checked, setChecked] = useState(false);
  const [orders, setOrders] = useState<BuyerOrder[] | null>(null);

  useEffect(() => {
    const current = signedInMember();
    setMember(current);
    setChecked(true);
    if (current && memberAccessToken()) {
      fetch("/api/account/orders", {
        headers: { Authorization: `Bearer ${memberAccessToken()}` },
      })
        .then((r) => r.json())
        .then((data) => setOrders(data.ok ? data.orders : []))
        .catch(() => setOrders([]));
    } else {
      setOrders([]);
    }
  }, []);

  if (!checked) return <main className="bg-[#faf5ec] py-20 text-center text-sm text-[#8a8172]">Loading your account…</main>;

  if (!member) {
    return (
      <main className="bg-[#faf5ec]">
        <div className="mx-auto max-w-[640px] px-4 py-16 text-center">
          <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-[#f3ecdd] text-[#2e2822]">
            <Package className="h-7 w-7" aria-hidden />
          </span>
          <h1 className="display-type mt-4 text-3xl text-[#2e2822]">Your orders</h1>
          <p className="mx-auto mt-2 max-w-[44ch] text-sm text-[#8a8172]">
            Sign in as a buyer to see your orders, track deliveries, and check out faster.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link href="/JoinUs?mode=signin" className="rounded-full bg-[#2e2822] px-7 py-3.5 text-sm font-bold text-white transition hover:bg-[#8a7a5c]">
              Buyer sign in
            </Link>
            <Link href="/JoinUs" className="rounded-full bg-white px-7 py-3.5 text-sm font-bold text-[#2e2822] ring-1 ring-[#2e2822]/10 transition hover:bg-[#f5eedd]">
              Join Us
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="bg-[#faf5ec]">
      <div className="mx-auto max-w-[900px] px-4 py-8 sm:px-6 lg:py-10">
        <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#8a7a5c]">
          {member.role === "seller" ? "Seller account" : "Buyer account"}
        </p>
        <h1 className="display-type mt-1 text-3xl text-[#2e2822] sm:text-4xl">
          Hi, {member.firstName}
        </h1>
        <p className="mt-1.5 text-sm text-[#8a8172]">{member.email}</p>

        <div className="mt-6 flex flex-wrap gap-2.5">
          <Link href="/Products" className="inline-flex items-center gap-2 rounded-full bg-[#2e2822] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#8a7a5c]">
            <ShoppingBag className="h-4 w-4" aria-hidden /> Shop
          </Link>
          <Link href="/WishList" className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-[#2e2822] ring-1 ring-[#2e2822]/10 transition hover:bg-[#f5eedd]">
            <Heart className="h-4 w-4 text-[#d64545]" aria-hidden /> Favourites
          </Link>
          <Link href="/account/settings" className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-[#2e2822] ring-1 ring-[#2e2822]/10 transition hover:bg-[#f5eedd]">
            <Settings className="h-4 w-4 text-[#8a7a5c]" aria-hidden /> Account Settings
          </Link>
          {member.role === "seller" && (
            <Link href="/seller" className="inline-flex items-center gap-2 rounded-full bg-[#2e2822] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#8a7a5c]">
              Open Seller Centre
            </Link>
          )}
        </div>

        <h2 className="display-type mt-10 text-2xl text-[#2e2822]">My orders</h2>
        {orders === null ? (
          <p className="mt-3 text-sm text-[#8a8172]">Loading orders…</p>
        ) : orders.length === 0 ? (
          <div className="mt-4 rounded-3xl bg-white px-6 py-12 text-center ring-1 ring-[#2e2822]/5">
            <p className="font-bold text-[#2e2822]">No orders yet</p>
            <p className="mt-1 text-sm text-[#8a8172]">
              Orders you place while signed in (or with this email) will appear here.
            </p>
            <Link href="/Products" className="mt-5 inline-block rounded-full bg-[#2e2822] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#8a7a5c]">
              Start shopping
            </Link>
          </div>
        ) : (
          <ul className="mt-4 space-y-3">
            {orders.map((order) => (
              <li key={order.order_number} className="rounded-3xl bg-white p-5 shadow-[0_12px_32px_-18px_rgba(46,40,34,0.25)] ring-1 ring-[#2e2822]/5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-extrabold text-[#2e2822]">
                    {order.order_number}
                    <span className={`ml-2.5 rounded-full px-2.5 py-0.5 align-middle text-[11px] font-extrabold uppercase tracking-wide ${STATUS_STYLE[order.status] ?? STATUS_STYLE.new}`}>
                      {order.status}
                    </span>
                  </p>
                  <p className="text-sm text-[#8a8172]">
                    {new Date(order.created_at).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                  </p>
                </div>
                <ul className="mt-3 space-y-1.5 text-sm text-[#5c554a]">
                  {order.order_items.map((item, i) => (
                    <li key={i} className="flex justify-between gap-3">
                      <span>
                        {item.product_name} × {item.quantity}
                        {item.seller_name ? <span className="text-[#8a8172]"> · Sold by {item.seller_name}</span> : null}
                      </span>
                      <span className="font-semibold">₹ {(item.price * item.quantity).toLocaleString("en-IN")}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#2e2822]/10 pt-4">
                  <p className="font-extrabold text-[#2e2822]">Total ₹ {order.total.toLocaleString("en-IN")}</p>
                  <Link href={`/Order-Tracking/${order.order_number}`} className="text-sm font-bold text-[#8a7a5c] hover:underline">
                    Track delivery
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}

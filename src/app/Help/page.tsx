"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ChevronDown, Mail, MapPin, PackageSearch, Phone, RotateCcw, Search, Truck } from "lucide-react";

const FAQS = [
  {
    q: "How do I track my order?",
    a: "Open Order Tracking, enter your order ID (like ORD-123456) and the email you checked out with. You will see live status: placed, confirmed, on its way, delivered.",
  },
  {
    q: "How much is delivery?",
    a: "Delivery is free on orders of ₹10,000 or more. Below that it is a flat ₹499, shown clearly in your bag and at checkout before you place the order.",
  },
  {
    q: "How do I pay?",
    a: "Cash on delivery — pay when your order arrives. No card details are collected on this store.",
  },
  {
    q: "Can I return or exchange?",
    a: "Yes. Unworn items can be returned within 30 days for a refund or exchange. Keep the box and your order ID handy.",
  },
  {
    q: "How do I know my size?",
    a: "Sizes are listed in UK. If you are between sizes in running shoes, most people go half a size up. When in doubt, order your usual trainer size.",
  },
  {
    q: "Is the stock on the site real?",
    a: "Yes. Every product shows live remaining stock from our inventory, and it drops the moment an order is placed. If it says 3 left, there are 3 left.",
  },
  {
    q: "Do I need an account to buy?",
    a: "No. Checkout works as a guest. A free member profile just makes checkout faster and keeps your favourites saved.",
  },
];

const TOPICS = [
  { icon: PackageSearch, title: "Track an order", text: "Live status with your order ID + email.", href: "/Order-Tracking/track" },
  { icon: Truck, title: "Delivery", text: "Free over ₹10,000, flat ₹499 below.", href: "/Bag" },
  { icon: RotateCcw, title: "Returns", text: "30 days, unworn, box kept.", href: "/Help" },
  { icon: MapPin, title: "Find a store", text: "Store locations and opening hours.", href: "/Stores" },
];

export default function Help() {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState<number | null>(0);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return FAQS;
    return FAQS.filter((f) => `${f.q} ${f.a}`.toLowerCase().includes(q));
  }, [query]);

  return (
    <main className="bg-[#f4f8f7]">
      <div className="mx-auto max-w-[1180px] px-4 py-8 sm:px-6 lg:py-10">
        <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#0b5a49]">Help</p>
        <h1 className="display-type mt-1 text-3xl text-[#0f2422] sm:text-4xl">How can we help?</h1>

        <label className="mt-6 flex max-w-xl items-center gap-2.5 rounded-full border-[1.5px] border-[#0f2422]/10 bg-white py-3 pl-4.5 pr-4 shadow-sm transition focus-within:border-[#0b5a49] focus-within:ring-4 focus-within:ring-[#0b5a49]/15">
          <Search className="h-4.5 w-4.5 shrink-0 text-[#5f716e]" aria-hidden />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search help — delivery, returns, sizes…"
            className="min-w-0 flex-1 bg-transparent text-[15px] outline-none placeholder:text-[#8aa39c]"
            aria-label="Search help articles"
          />
        </label>

        <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {TOPICS.map((topic) => (
            <Link
              key={topic.title}
              href={topic.href}
              className="rounded-3xl bg-white p-5 shadow-[0_12px_32px_-18px_rgba(15,36,34,0.25)] ring-1 ring-[#0f2422]/5 transition hover:-translate-y-1"
            >
              <span className="grid h-11 w-11 place-items-center rounded-full bg-[#e6f5f1] text-[#083f34]">
                <topic.icon className="h-5 w-5" aria-hidden />
              </span>
              <span className="mt-3 block font-bold text-[#0f2422]">{topic.title}</span>
              <span className="mt-0.5 block text-[13px] text-[#5f716e]">{topic.text}</span>
            </Link>
          ))}
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_340px]">
          <section className="rounded-[2rem] bg-white p-5 shadow-[0_12px_32px_-18px_rgba(15,36,34,0.25)] ring-1 ring-[#0f2422]/5 sm:p-7" aria-label="Frequently asked questions">
            <h2 className="display-type text-2xl text-[#0f2422]">Frequently asked</h2>
            {visible.length === 0 ? (
              <p className="mt-4 text-sm text-[#5f716e]">
                Nothing matches “{query}”. Try “delivery” or “returns”, or contact us below.
              </p>
            ) : (
              <ul className="mt-4 divide-y divide-[#0f2422]/5">
                {visible.map((faq, i) => {
                  const isOpen = open === i;
                  return (
                    <li key={faq.q}>
                      <button
                        type="button"
                        onClick={() => setOpen(isOpen ? null : i)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-3 py-4 text-left font-bold text-[#0f2422]"
                      >
                        {faq.q}
                        <ChevronDown
                          className={`h-5 w-5 shrink-0 text-[#0b5a49] transition-transform ${isOpen ? "rotate-180" : ""}`}
                          aria-hidden
                        />
                      </button>
                      {isOpen && <p className="pb-4 text-sm leading-relaxed text-[#3d5550]">{faq.a}</p>}
                    </li>
                  );
                })}
              </ul>
            )}
          </section>

          <aside className="h-fit rounded-[2rem] bg-[#083f34] p-6 text-white sm:p-7" aria-label="Contact us">
            <h2 className="display-type text-2xl">Still stuck?</h2>
            <p className="mt-1.5 text-sm text-white/70">Real humans, seven days a week.</p>
            <div className="mt-5 space-y-4 text-sm">
              <p className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#6ee6a3]" aria-hidden />
                <span>
                  <strong className="block">000 800 919 0566</strong>
                  <span className="text-white/70">Products &amp; orders, 24/7</span>
                </span>
              </p>
              <p className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#6ee6a3]" aria-hidden />
                <span>
                  <strong className="block">Message us</strong>
                  <span className="text-white/70">We reply within five business days</span>
                </span>
              </p>
              <p className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#6ee6a3]" aria-hidden />
                <span>
                  <strong className="block">Visit a store</strong>
                  <Link href="/Stores" className="text-[#6ee6a3] underline underline-offset-4">
                    Find one near you
                  </Link>
                </span>
              </p>
            </div>
            <Link
              href="/SignIn?mode=join"
              className="mt-6 block rounded-full bg-white py-3.5 text-center text-sm font-bold text-[#083f34] transition hover:-translate-y-0.5"
            >
              Become a member
            </Link>
          </aside>
        </div>
      </div>
    </main>
  );
}

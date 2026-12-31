import Link from "next/link";
import { ArrowRight, RotateCcw, ShieldCheck, Truck } from "lucide-react";
import Reveal from "./Reveal";

const CATEGORIES = [
  { label: "Men", hint: "Running · Training · Everyday", href: "/mens" },
  { label: "Women", hint: "Her run, her way", href: "/womens" },
  { label: "Kids", hint: "Small sizes, big energy", href: "/kids" },
  { label: "SNKRS Drops", hint: "Just-in shoes, freshest first", href: "/SNKRS" },
];

const BENEFITS = [
  { icon: Truck, title: "Free delivery ₹10,000+", text: "Orders over ₹10,000 ship free. Below that, a flat ₹499." },
  { icon: RotateCcw, title: "30-day easy returns", text: "Changed your mind? Send it back within 30 days." },
  { icon: ShieldCheck, title: "Authentic, always", text: "Every pair verified before it leaves the store." },
];

export default function HomeExtras() {
  return (
    <section className="mx-auto max-w-[1180px] px-4 pb-14 sm:px-6">
      <Reveal>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {CATEGORIES.map((c) => (
            <Link
              key={c.href}
              href={c.href}
              className="group rounded-3xl bg-white p-5 shadow-[0_12px_32px_-18px_rgba(15,36,34,0.25)] ring-1 ring-[#0f2422]/5 transition hover:-translate-y-1"
            >
              <span className="display-type block text-xl text-[#0f2422]">{c.label}</span>
              <span className="mt-1 block text-[13px] text-[#5f716e]">{c.hint}</span>
              <span className="mt-3 inline-flex items-center gap-1 text-[13px] font-bold text-[#0b5a49]">
                Shop now
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden />
              </span>
            </Link>
          ))}
        </div>
      </Reveal>
      <Reveal>
        <div className="mt-4 grid gap-3 rounded-[2rem] bg-[#083f34] p-6 text-white sm:grid-cols-3 sm:p-8">
          {BENEFITS.map((b) => (
            <div key={b.title} className="flex gap-3.5">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/10 text-[#6ee6a3]">
                <b.icon className="h-5 w-5" aria-hidden />
              </span>
              <span>
                <span className="block font-bold">{b.title}</span>
                <span className="mt-0.5 block text-sm text-white/70">{b.text}</span>
              </span>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

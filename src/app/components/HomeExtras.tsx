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
    <section className="mx-auto max-w-[1440px] px-4 pb-14 sm:px-8 lg:px-12">
      <Reveal>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {CATEGORIES.map((c) => (
            <Link
              key={c.href}
              href={c.href}
              className="group border-t-2 border-[#2e2822] bg-transparent py-5 transition hover:bg-white/50"
            >
              <span className="display-type block text-xl text-[#2e2822]">{c.label}</span>
              <span className="mt-1 block text-[13px] text-[#6e6455]">{c.hint}</span>
              <span className="mt-3 inline-flex items-center gap-1 text-[13px] font-bold text-[#8a7a5c]">
                Shop now
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden />
              </span>
            </Link>
          ))}
        </div>
      </Reveal>
      <Reveal>
        <div className="mt-4 grid gap-3 rounded-[2px] bg-[#f1e9da] p-6 text-[#2e2822] sm:grid-cols-3 sm:p-8">
          {BENEFITS.map((b) => (
            <div key={b.title} className="flex gap-3.5">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#faf5ec] text-[#8a7a5c]">
                <b.icon className="h-5 w-5" aria-hidden />
              </span>
              <span>
                <span className="block font-bold">{b.title}</span>
                <span className="mt-0.5 block text-sm text-[#6e6455]">{b.text}</span>
              </span>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

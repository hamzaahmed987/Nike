import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowRight, Bell, ShieldCheck, Truck } from "lucide-react";

const TICKER_ITEMS = [
  "Just Do It",
  "Air Max Pulse",
  "Extreme Comfort",
  "Hyper Durable",
  "Max Volume",
  "New Drops Weekly",
];

const STATS = [
  { value: "36+", label: "styles in store" },
  { value: "Free", label: "member delivery" },
  { value: "30-day", label: "easy returns" },
];

export default function HeroSection() {
  return (
    <section aria-label="Featured release" className="relative isolate overflow-hidden bg-[#f4f8f7]">
      {/* Soft colour blobs, Vizara-style */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-36 -top-36 -z-10 h-[480px] w-[480px] rounded-full bg-[#cdeedd] opacity-80 blur-[90px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-28 -left-36 -z-10 h-[400px] w-[400px] rounded-full bg-[#f7e3bd] opacity-70 blur-[90px]"
      />

      <div className="mx-auto grid max-w-[1180px] items-center gap-8 px-4 pb-10 pt-8 sm:px-8 sm:pt-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:px-6 lg:pb-14">
        {/* Copy */}
        <div className="min-w-0">
          <p
            className="rise-in mb-3 inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.15em] text-[#0b5a49] shadow-sm ring-1 ring-[#0f2422]/5 sm:mb-4 sm:text-xs"
            style={{ "--rise-delay": "80ms" } as CSSProperties}
          >
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#0b5a49]" aria-hidden />
            First Look · Air Max Pulse
          </p>

          <h1
            className="display-type rise-in text-[42px] text-[#0f2422] sm:text-6xl lg:text-[64px]"
            style={{ "--rise-delay": "200ms" } as CSSProperties}
          >
            Nike Air Max,
            <br />
            <span className="text-[#0b5a49]">maxed out.</span>
          </h1>

          <p
            className="rise-in mt-4 max-w-[52ch] text-[15px] leading-relaxed text-[#5f716e] sm:text-base"
            style={{ "--rise-delay": "340ms" } as CSSProperties}
          >
            Extreme comfort. Hyper durable. Max volume. The Air Max Pulse is
            designed to push you past your limits — clearly priced, easy to
            order, no guesswork.
          </p>

          <div
            className="rise-in mt-6 flex flex-wrap gap-2.5 sm:mt-7 sm:gap-3"
            style={{ "--rise-delay": "480ms" } as CSSProperties}
          >
            <Link
              href="/Products"
              className="btn-shine group inline-flex items-center gap-2 rounded-full bg-[#0f2422] px-6 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#083f34] active:scale-95 sm:px-7 sm:py-3.5"
            >
              Shop Air Max
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>
            <Link
              href="/SignIn?mode=join"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-[#0f2422] shadow-sm ring-1 ring-[#0f2422]/10 transition hover:-translate-y-0.5 hover:ring-[#0b5a49]/40 active:scale-95 sm:px-7 sm:py-3.5"
            >
              <Bell className="h-4 w-4 text-[#0b5a49]" aria-hidden />
              Notify Me
            </Link>
          </div>

          <dl
            className="rise-in mt-8 grid max-w-md grid-cols-3 gap-4 border-t border-[#0f2422]/10 pt-5 sm:mt-10"
            style={{ "--rise-delay": "620ms" } as CSSProperties}
          >
            {STATS.map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd className="display-type text-xl text-[#0f2422] sm:text-2xl">{stat.value}</dd>
                <dd className="mt-0.5 text-xs leading-snug text-[#5f716e]">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Visual */}
        <div
          className="rise-in relative"
          style={{ "--rise-delay": "300ms" } as CSSProperties}
        >
          <div className="zoom-card relative overflow-hidden rounded-[2rem] shadow-[0_24px_60px_-24px_rgba(15,36,34,0.35)] ring-1 ring-[#0f2422]/5">
            <div className="relative aspect-[4/3] w-full lg:aspect-[5/4]">
              <Image
                src="/hero.png"
                alt="Nike Air Max Pulse in white with an exposed Air unit"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 560px"
                className="hero-zoom object-cover object-center"
              />
            </div>
          </div>

          <div className="absolute -bottom-4 left-4 flex items-center gap-3 rounded-2xl bg-white/95 py-2.5 pl-3 pr-4 shadow-lg shadow-[#0f2422]/10 ring-1 ring-[#0f2422]/5 backdrop-blur sm:left-6">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-[#e6f5f1] text-[#0b5a49]">
              <ShieldCheck className="h-5 w-5" aria-hidden />
            </span>
            <span className="leading-tight">
              <span className="block text-[13px] font-bold text-[#0f2422]">Authentic Nike</span>
              <span className="block text-xs text-[#5f716e]">Verified quality, every pair</span>
            </span>
          </div>

          <div className="absolute -top-3 right-4 hidden items-center gap-2 rounded-full bg-[#0f2422] px-3.5 py-2 text-xs font-bold text-white shadow-lg sm:flex">
            <Truck className="h-4 w-4 text-[#6ee6a3]" aria-hidden />
            Free member delivery
          </div>
        </div>
      </div>

      {/* Ticker */}
      <div className="marquee overflow-hidden bg-[#083f34] py-2.5 sm:py-3" aria-hidden>
        <div className="marquee-track flex w-max items-center gap-8 pr-8 sm:gap-10 sm:pr-10">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, index) => (
            <span
              key={`${item}-${index}`}
              className="flex items-center gap-8 whitespace-nowrap text-xs font-bold uppercase tracking-[0.22em] text-white sm:gap-10 sm:text-[13px]"
            >
              {item}
              <span className="text-[#e8a23a]">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

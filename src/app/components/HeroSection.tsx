import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowRight, Bell } from "lucide-react";

const TICKER_ITEMS = [
  "Just Do It",
  "Air Max Pulse",
  "Extreme Comfort",
  "Hyper Durable",
  "Max Volume",
  "New Drops Weekly",
];

export default function HeroSection() {
  return (
    <section aria-label="Featured release">
      {/* Promo strip */}
      <div className="bg-[#f5f5f5] px-4 py-2.5 text-center">
        <p className="text-sm font-medium text-black">Hello Nike App</p>
        <p className="text-xs text-neutral-600">
          Download the app to access everything Nike.{" "}
          <Link href="/JoinUs" className="font-medium text-black underline underline-offset-2 hover:text-neutral-600">
            Get Your Great
          </Link>
        </p>
      </div>

      {/* Full-bleed campaign hero */}
      <div className="relative isolate overflow-hidden bg-black">
        <div className="relative h-[78svh] min-h-[540px] max-h-[820px] w-full">
          <Image
            src="/hero.png"
            alt="Nike Air Max Pulse in white with an exposed Air unit"
            fill
            priority
            sizes="100vw"
            className="hero-zoom object-cover object-center"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-r from-black/45 via-transparent to-transparent"
          />

          <div className="absolute inset-x-0 bottom-0">
            <div className="mx-auto max-w-[1440px] px-5 pb-10 pt-24 sm:px-8 lg:px-12 lg:pb-14">
              <p
                className="rise-in mb-4 inline-flex items-center gap-2 rounded-full bg-[#d9ff3d] px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-black"
                style={{ "--rise-delay": "120ms" } as CSSProperties}
              >
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-black" aria-hidden />
                First Look
              </p>

              <h1
                className="display-type rise-in max-w-4xl text-[17vw] text-white sm:text-7xl lg:text-8xl xl:text-9xl"
                style={{ "--rise-delay": "240ms" } as CSSProperties}
              >
                Nike Air
                <br />
                Max Pulse
              </h1>

              <p
                className="rise-in mt-5 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg"
                style={{ "--rise-delay": "380ms" } as CSSProperties}
              >
                Extreme comfort. Hyper durable. Max volume. Designed to push you
                past your limits — and help you go to the max.
              </p>

              <div
                className="rise-in mt-8 flex flex-wrap gap-3"
                style={{ "--rise-delay": "520ms" } as CSSProperties}
              >
                <Link
                  href="/Products"
                  className="btn-shine group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-black transition hover:bg-[#d9ff3d] active:scale-95"
                >
                  Shop Air Max
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
                </Link>
                <Link
                  href="/JoinUs"
                  className="inline-flex items-center gap-2 rounded-full bg-white/10 px-7 py-3.5 text-sm font-semibold text-white ring-1 ring-inset ring-white/50 backdrop-blur-md transition hover:bg-white hover:text-black active:scale-95"
                >
                  <Bell className="h-4 w-4" aria-hidden />
                  Notify Me
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Ticker */}
      <div className="marquee overflow-hidden bg-black py-3.5" aria-hidden>
        <div className="marquee-track flex w-max items-center gap-10 pr-10">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, index) => (
            <span
              key={`${item}-${index}`}
              className="flex items-center gap-10 whitespace-nowrap text-sm font-bold uppercase tracking-[0.22em] text-white"
            >
              {item}
              <span className="text-[#d9ff3d]">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

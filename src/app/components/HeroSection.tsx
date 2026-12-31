import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";

const TICKER_ITEMS = [
  "Just Do It",
  "Air Max Pulse",
  "Extreme Comfort",
  "Hyper Durable",
  "Max Volume",
  "New Drops Weekly",
];

const SPECS = [
  { value: "36+", label: "Styles in store" },
  { value: "Free", label: "Member delivery" },
  { value: "30-day", label: "Easy returns" },
];

// Editorial campaign hero: index line, poster type overlapping a sharp
// full-bleed image, hairline spec table. No blobs, no pills, no floating
// glass chips.
export default function HeroSection() {
  return (
    <section aria-label="Featured release" className="bg-[#f4f1ea] text-[#171512]">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12">
        {/* Index line */}
        <div className="flex items-center justify-between border-b border-[#171512]/15 py-3 text-[11px] font-bold uppercase tracking-[0.22em]">
          <span>First Look — Air Max Pulse</span>
          <span className="hidden sm:block">SS26 / 001</span>
          <span className="text-[#556b2f]">In store now</span>
        </div>

        <div className="relative grid gap-6 pb-10 pt-8 sm:pt-12 lg:grid-cols-12 lg:gap-0 lg:pb-16 lg:pt-16">
          {/* Poster type */}
          <div className="relative z-10 lg:col-span-7 lg:pr-6">
            <h1
              className="display-type rise-in text-[64px] leading-[0.92] sm:text-[104px] lg:text-[148px]"
              style={{ "--rise-delay": "120ms" } as CSSProperties}
            >
              Maxed
              <br />
              <span className="text-[#556b2f]">Out.</span>
            </h1>
            <p
              className="rise-in mt-6 max-w-[46ch] text-[15px] leading-relaxed text-[#4a463c] sm:text-base"
              style={{ "--rise-delay": "280ms" } as CSSProperties}
            >
              The Air Max Pulse. Extreme comfort, hyper durable, max volume —
              built to push past your limits, priced clearly, no guesswork.
            </p>
            <div
              className="rise-in mt-8 flex flex-wrap items-center gap-x-7 gap-y-4"
              style={{ "--rise-delay": "420ms" } as CSSProperties}
            >
              <Link
                href="/Products"
                className="group inline-flex items-center gap-2.5 bg-[#171512] px-7 py-3.5 text-sm font-bold uppercase tracking-wide text-[#f4f1ea] transition hover:bg-[#556b2f]"
              >
                Shop Air Max
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </Link>
              <Link
                href="/JoinUs"
                className="group inline-flex items-center gap-1.5 text-sm font-bold uppercase tracking-wide underline decoration-[#171512]/30 underline-offset-8 transition hover:decoration-[#556b2f]"
              >
                Become a member
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
              </Link>
            </div>

            <dl
              className="rise-in mt-12 grid max-w-lg grid-cols-3 border-t border-[#171512]/15 lg:mt-16"
              style={{ "--rise-delay": "560ms" } as CSSProperties}
            >
              {SPECS.map((spec) => (
                <div key={spec.label} className="border-r border-[#171512]/15 py-4 pr-4 last:border-r-0 last:pl-4 [&:nth-child(2)]:pl-4">
                  <dd className="display-type text-2xl sm:text-3xl">{spec.value}</dd>
                  <dt className="mt-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#6f6a5e]">
                    {spec.label}
                  </dt>
                </div>
              ))}
            </dl>
          </div>

          {/* Image, sharp and offset */}
          <div
            className="rise-in relative lg:col-span-5 lg:-ml-16 lg:mt-24"
            style={{ "--rise-delay": "240ms" } as CSSProperties}
          >
            <div className="zoom-card relative overflow-hidden">
              <div className="relative aspect-[4/3] w-full lg:aspect-[4/5]">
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
            <div className="flex items-center justify-between pt-3 text-[11px] font-bold uppercase tracking-[0.2em] text-[#6f6a5e]">
              <span>Air Max Pulse</span>
              <span>Authentic Nike — verified</span>
            </div>
          </div>
        </div>
      </div>

      {/* Ticker */}
      <div className="marquee overflow-hidden bg-[#171512] py-3" aria-hidden>
        <div className="marquee-track flex w-max items-center gap-10 pr-10">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, index) => (
            <span
              key={`${item}-${index}`}
              className="display-type flex items-center gap-10 whitespace-nowrap text-base tracking-[0.08em] text-[#f4f1ea]"
            >
              {item}
              <span className="text-[#d7e94a]">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

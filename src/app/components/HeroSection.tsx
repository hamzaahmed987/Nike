import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";

// Nike.com structure, cream palette: full-bleed campaign image, centered
// headline + short subline + pill CTAs below it. Nothing else competing.
export default function HeroSection() {
  return (
    <section aria-label="Featured release" className="bg-[#faf5ec] text-[#2e2822]">
      <div className="px-3 pt-3 sm:px-6 sm:pt-4 lg:px-12">
        <div className="zoom-card relative overflow-hidden">
          <div className="relative aspect-[16/10] w-full sm:aspect-[16/9] lg:aspect-[1344/700]">
            <Image
              src="/hero.png"
              alt="Nike Air Max Pulse in white with an exposed Air unit"
              fill
              priority
              sizes="100vw"
              className="hero-zoom object-cover object-center"
            />
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-4 pb-14 pt-10 text-center sm:pb-20 sm:pt-14">
        <p
          className="rise-in text-sm font-medium text-[#6e6455]"
          style={{ "--rise-delay": "80ms" } as CSSProperties}
        >
          First Look
        </p>
        <h1
          className="display-type rise-in mt-2 text-[40px] uppercase leading-[1.02] sm:text-6xl lg:text-7xl"
          style={{ "--rise-delay": "200ms" } as CSSProperties}
        >
          Air Max Pulse
        </h1>
        <p
          className="rise-in mx-auto mt-4 max-w-[52ch] text-[15px] leading-relaxed text-[#5c554a] sm:text-base"
          style={{ "--rise-delay": "340ms" } as CSSProperties}
        >
          Extreme comfort. Hyper durable. Max volume — designed to push you
          past your limits.
        </p>
        <div
          className="rise-in mt-7 flex flex-wrap items-center justify-center gap-3"
          style={{ "--rise-delay": "480ms" } as CSSProperties}
        >
          <Link
            href="/Products"
            className="rounded-full bg-[#2e2822] px-6 py-2.5 text-sm font-semibold text-[#faf5ec] transition hover:bg-[#8a7a5c]"
          >
            Shop
          </Link>
          <Link
            href="/JoinUs"
            className="rounded-full bg-[#f1e9da] px-6 py-2.5 text-sm font-semibold text-[#2e2822] transition hover:bg-[#e8dcc3]"
          >
            Become a Member
          </Link>
        </div>
      </div>
    </section>
  );
}

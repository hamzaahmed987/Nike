import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";

export default function Featured() {
  return (
    <section className="mx-auto max-w-[1440px] px-4 pb-2 sm:px-8 sm:pb-4 lg:px-12" aria-label="Featured">
      <Reveal>
        <div className="mb-5 flex items-end justify-between gap-4 sm:mb-8 sm:gap-6">
          <div>
            <p className="mb-1.5 text-[11px] font-bold sm:mb-2 sm:text-xs uppercase tracking-[0.18em] text-[#556b2f]">
              Featured
            </p>
            <h2 className="display-type text-[28px] text-[#171512] sm:text-5xl">Run your way</h2>
          </div>
          <Link href="/mens" className="nav-link hidden shrink-0 text-sm font-semibold text-[#171512] sm:block">
            Shop Running
          </Link>
        </div>
      </Reveal>

      <Reveal delay={120}>
        <Link
          href="/mens"
          className="zoom-card group relative block overflow-hidden rounded-[4px] sm:rounded-[4px] bg-[#556b2f] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#556b2f]/40"
        >
          <div className="relative aspect-[4/3] w-full sm:aspect-[16/9] lg:aspect-[21/9]">
            <Image
              src="/assets/Running.png"
              alt="Runner wearing Nike trail shoes on a dirt path"
              fill
              sizes="(max-width: 1440px) 100vw, 1440px"
              className="object-cover object-center"
            />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />

            <span className="zoom-arrow absolute right-4 top-4 grid h-10 w-10 sm:right-8 sm:top-8 sm:h-12 sm:w-12 place-items-center rounded-full bg-white text-[#171512]">
              <ArrowUpRight className="h-5 w-5" aria-hidden />
            </span>

            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-10 lg:p-12">
              <h3 className="display-type max-w-3xl text-3xl text-white sm:text-6xl lg:text-7xl">
                Step into what feels good
              </h3>
              <p className="mt-2 line-clamp-2 max-w-lg text-sm text-white/85 sm:mt-4 sm:line-clamp-none sm:text-lg">
                Because everyone should know the feeling of running in that perfect pair.
              </p>
              <span className="btn-shine mt-4 inline-flex items-center gap-2 rounded-[3px] bg-white px-5 py-2.5 text-[13px] sm:mt-7 sm:px-7 sm:py-3.5 sm:text-sm font-semibold text-[#171512] transition group-hover:bg-[#556b2f] group-hover:text-white">
                Find Your Shoes
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </span>
            </div>
          </div>
        </Link>
      </Reveal>
    </section>
  );
}

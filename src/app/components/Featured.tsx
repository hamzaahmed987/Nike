import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";

export default function Featured() {
  return (
    <section className="mx-auto max-w-[1440px] px-5 pb-4 sm:px-8 lg:px-12" aria-label="Featured">
      <Reveal>
        <div className="mb-8 flex items-end justify-between gap-6">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.22em] text-neutral-500">
              Featured
            </p>
            <h2 className="display-type text-4xl text-black sm:text-5xl">Run Your Way</h2>
          </div>
          <Link href="/mens" className="nav-link hidden shrink-0 text-sm font-semibold text-black sm:block">
            Shop Running
          </Link>
        </div>
      </Reveal>

      <Reveal delay={120}>
        <Link
          href="/mens"
          className="zoom-card group relative block overflow-hidden rounded-[2rem] bg-black focus:outline-none focus-visible:ring-4 focus-visible:ring-black/40"
        >
          <div className="relative aspect-[4/5] w-full sm:aspect-[16/9] lg:aspect-[21/9]">
            <Image
              src="/assets/Running.png"
              alt="Runner wearing Nike trail shoes on a dirt path"
              fill
              sizes="(max-width: 1440px) 100vw, 1440px"
              className="object-cover object-center"
            />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />

            <span className="zoom-arrow absolute right-5 top-5 grid h-12 w-12 place-items-center rounded-full bg-white text-black sm:right-8 sm:top-8">
              <ArrowUpRight className="h-5 w-5" aria-hidden />
            </span>

            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10 lg:p-12">
              <h3 className="display-type max-w-3xl text-4xl text-white sm:text-6xl lg:text-7xl">
                Step Into What Feels Good
              </h3>
              <p className="mt-4 max-w-lg text-base text-white/85 sm:text-lg">
                Because everyone should know the feeling of running in that perfect pair.
              </p>
              <span className="btn-shine mt-7 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-black transition group-hover:bg-[#d9ff3d]">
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

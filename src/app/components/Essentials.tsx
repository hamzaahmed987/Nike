import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";

const COLLECTIONS = [
  {
    label: "Men’s",
    caption: "Everyday icons, built to move",
    href: "/mens",
    src: "/assets/Essen1.png",
    alt: "Men’s Nike essentials with Air Force 1 shoes",
  },
  {
    label: "Women’s",
    caption: "Soft layers, strong energy",
    href: "/womens",
    src: "/assets/Essen2.png",
    alt: "Women’s Nike essentials in volt yellow",
  },
  {
    label: "Kids’",
    caption: "Ready for school and play",
    href: "/kids",
    src: "/assets/Essen3.png",
    alt: "Kids’ Nike essentials by yellow lockers",
  },
];

const LINK_GROUPS = [
  {
    title: "Icons",
    links: ["Air Force 1", "Huarache", "Air Max 90", "Air Max 95"],
    href: "/Products",
  },
  {
    title: "Shoes",
    links: ["All Shoes", "Custom Shoes", "Jordan Shoes", "Running Shoes"],
    href: "/Products",
  },
  {
    title: "Clothing",
    links: ["All Clothing", "Modest Clothing", "Hoodies & Pullovers", "Shirts & Tops"],
    href: "/Products",
  },
  {
    title: "Kids’",
    links: ["Infant & Toddler Shoes", "Kids’ Shoes", "Kids’ Jordan Shoes", "Kids’ Basketball Shoes"],
    href: "/kids",
  },
];

export default function Essentials() {
  return (
    <section className="mx-auto max-w-[1440px] px-4 py-10 sm:px-8 sm:py-14 lg:px-12 lg:py-20" aria-label="The essentials">
      <Reveal>
        <div className="mb-5 sm:mb-8">
          <p className="mb-1.5 text-[11px] font-bold sm:mb-2 sm:text-xs uppercase tracking-[0.18em] text-[#0b5a49]">
            Shop by Collection
          </p>
          <h2 className="display-type text-[28px] text-[#0f2422] sm:text-5xl">The essentials</h2>
        </div>
      </Reveal>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:gap-6">
        {COLLECTIONS.map((collection, index) => (
          <Reveal key={collection.label} delay={index * 120} className={index === 2 ? "col-span-2 sm:col-span-1" : ""}>
            <Link
              href={collection.href}
              className="zoom-card group relative block overflow-hidden rounded-3xl sm:rounded-[1.75rem] bg-[#e9f2ee] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#0b5a49]/40"
            >
              <div className={`relative w-full ${index === 2 ? "aspect-[16/9] sm:aspect-[4/5]" : "aspect-[3/4] sm:aspect-[4/5]"}`}>
                <Image
                  src={collection.src}
                  alt={collection.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, 33vw"
                  className="object-cover object-center"
                />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                <span className="zoom-arrow absolute right-3 top-3 grid h-9 w-9 sm:right-4 sm:top-4 sm:h-11 sm:w-11 place-items-center rounded-full bg-white text-[#0f2422]">
                  <ArrowUpRight className="h-5 w-5" aria-hidden />
                </span>
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6">
                  <span className="inline-block rounded-full bg-white px-3 py-1.5 text-[13px] font-semibold text-[#0f2422] sm:px-4 sm:py-2 sm:text-sm">
                    {collection.label}
                  </span>
                  <p className="mt-2 line-clamp-1 text-xs font-medium text-white/90 sm:mt-3 sm:text-sm">{collection.caption}</p>
                </div>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>

      <Reveal delay={150}>
        <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-8 border-t border-[#0f2422]/10 pt-8 sm:mt-16 sm:gap-x-6 sm:gap-y-10 sm:pt-12 md:grid-cols-4 lg:mt-20">
          {LINK_GROUPS.map((group) => (
            <div key={group.title}>
              <h3 className="mb-3 text-sm font-semibold text-[#0f2422] sm:mb-4 sm:text-base">{group.title}</h3>
              <ul className="ess-ul">
                {group.links.map((link) => (
                  <li key={link}>
                    <Link
                      href={group.href}
                      className="text-sm text-[#5f716e] sm:text-[15px] transition hover:translate-x-0.5 hover:text-[#0f2422]"
                    >
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

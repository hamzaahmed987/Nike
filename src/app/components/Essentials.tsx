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
    <section className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 lg:px-12 lg:py-20" aria-label="The essentials">
      <Reveal>
        <div className="mb-8">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.22em] text-neutral-500">
            Shop by Collection
          </p>
          <h2 className="display-type text-4xl text-black sm:text-5xl">The Essentials</h2>
        </div>
      </Reveal>

      <div className="grid gap-4 sm:grid-cols-3 lg:gap-6">
        {COLLECTIONS.map((collection, index) => (
          <Reveal key={collection.label} delay={index * 120}>
            <Link
              href={collection.href}
              className="zoom-card group relative block overflow-hidden rounded-[1.75rem] bg-[#f5f5f5] focus:outline-none focus-visible:ring-4 focus-visible:ring-black/40"
            >
              <div className="relative aspect-[4/5] w-full">
                <Image
                  src={collection.src}
                  alt={collection.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, 33vw"
                  className="object-cover object-center"
                />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                <span className="zoom-arrow absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-white text-black">
                  <ArrowUpRight className="h-5 w-5" aria-hidden />
                </span>
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <span className="inline-block rounded-full bg-white px-4 py-2 text-sm font-semibold text-black">
                    {collection.label}
                  </span>
                  <p className="mt-3 text-sm font-medium text-white/90">{collection.caption}</p>
                </div>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>

      <Reveal delay={150}>
        <div className="mt-16 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-black/10 pt-12 md:grid-cols-4 lg:mt-20">
          {LINK_GROUPS.map((group) => (
            <div key={group.title}>
              <h3 className="mb-4 font-semibold text-black">{group.title}</h3>
              <ul className="ess-ul">
                {group.links.map((link) => (
                  <li key={link}>
                    <Link
                      href={group.href}
                      className="text-[15px] text-neutral-500 transition hover:translate-x-0.5 hover:text-black"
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

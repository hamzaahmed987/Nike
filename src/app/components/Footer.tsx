import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const COLUMNS = [
  {
    title: null,
    links: [
      { label: "FIND A STORE", href: "/Stores", strong: true },
      { label: "BECOME A MEMBER", href: "/JoinUs", strong: true },
      { label: "SIGN UP FOR EMAIL", href: "/JoinUs", strong: true },
      { label: "Send Us Feedback", href: "/Help", strong: false },
      { label: "STUDENT DISCOUNTS", href: "/sale", strong: true },
    ],
  },
  {
    title: "GET HELP",
    links: [
      { label: "Order Status", href: "/Order-Tracking", strong: false },
      { label: "Delivery", href: "/Help", strong: false },
      { label: "Returns", href: "/Help", strong: false },
      { label: "Payment Options", href: "/Help", strong: false },
      { label: "Contact Us", href: "/Help", strong: false },
    ],
  },
  {
    title: "ABOUT NIKE",
    links: [
      { label: "News", href: "/Products", strong: false },
      { label: "Careers", href: "/JoinUs", strong: false },
      { label: "Investors", href: "/Help", strong: false },
      { label: "Sustainability", href: "/Help", strong: false },
    ],
  },
];

const SOCIALS = [
  { label: "X (Twitter)", href: "https://twitter.com/nike", src: "/x.png" },
  { label: "Facebook", href: "https://facebook.com/nike", src: "/fb.png" },
  { label: "YouTube", href: "https://youtube.com/nike", src: "/yt.png" },
  { label: "Instagram", href: "https://instagram.com/nike", src: "/insta.png" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="overflow-hidden bg-black text-neutral-400">
      {/* Member CTA */}
      <div className="border-b border-white/10">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-6 px-5 py-12 sm:px-8 lg:flex-row lg:items-center lg:px-12">
          <div>
            <p className="display-type text-4xl text-white sm:text-5xl">
              Just Do It<span className="text-[#d9ff3d]">.</span>
            </p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-neutral-400">
              Join Nike Membership for early access to drops, member-only
              products and free delivery on every order.
            </p>
          </div>
          <Link
            href="/JoinUs"
            className="btn-shine group inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-black transition hover:bg-[#d9ff3d] active:scale-95"
          >
            Become a Member
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
          </Link>
        </div>
      </div>

      <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 lg:px-12">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-4">
          {COLUMNS.map((column, columnIndex) => (
            <div key={column.title ?? `column-${columnIndex}`}>
              {column.title && (
                <h3 className="mb-5 text-sm font-semibold tracking-wide text-white">
                  {column.title}
                </h3>
              )}
              <ul className="space-y-3.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className={`text-sm transition hover:text-white ${
                        link.strong ? "font-semibold tracking-wide text-white" : ""
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="mb-5 text-sm font-semibold tracking-wide text-white">FOLLOW NIKE</h3>
            <div className="flex gap-3">
              {SOCIALS.map((social) => (
                <Link
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  className="grid h-11 w-11 place-items-center rounded-full bg-white/10 transition hover:-translate-y-1 hover:bg-[#d9ff3d] [&:hover_img]:invert-0"
                >
                  <Image
                    src={social.src}
                    alt=""
                    width={20}
                    height={20}
                    className="invert transition"
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-5 border-t border-white/10 pt-8 text-sm sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="flex items-center gap-2 text-white">
              <span aria-hidden>🌍</span> India
            </span>
            <span>© {year} Nike, Inc. All Rights Reserved</span>
          </div>
          <nav className="flex flex-wrap gap-x-6 gap-y-2" aria-label="Legal">
            <Link href="/Help" className="transition hover:text-white">Guides</Link>
            <Link href="/Help" className="transition hover:text-white">Terms of Sale</Link>
            <Link href="/Help" className="transition hover:text-white">Terms of Use</Link>
            <Link href="/Help" className="transition hover:text-white">Privacy Policy</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}

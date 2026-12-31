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
      { label: "Order Status", href: "/Order-Tracking/track", strong: false },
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
    <footer className="overflow-hidden bg-[#fffdf8] text-[#6e6455]">
      {/* Member CTA */}
      <div className="border-b border-[#2e2822]/10">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-5 px-4 py-10 sm:gap-6 sm:px-8 sm:py-12 lg:flex-row lg:items-center lg:px-12">
          <div>
            <p className="display-type text-3xl text-[#2e2822] sm:text-5xl">
              Just do it<span className="text-[#8a7a5c]">.</span>
            </p>
            <p className="mt-2 max-w-md text-[13px] leading-relaxed sm:mt-3 sm:text-sm text-[#b3a98f]">
              Join Nike Membership for early access to drops, member-only
              products and free delivery on every order.
            </p>
          </div>
          <Link
            href="/JoinUs"
            className="btn-shine group inline-flex shrink-0 items-center gap-2 rounded-full bg-[#2e2822] px-6 py-3 text-sm font-semibold text-[#faf5ec] sm:px-7 sm:py-3.5 transition hover:bg-[#8a7a5c] active:scale-95"
          >
            Become a Member
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
          </Link>
        </div>
      </div>

      <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-8 sm:py-14 lg:px-12">
        <div className="grid grid-cols-2 gap-x-5 gap-y-9 sm:gap-x-6 sm:gap-y-12 md:grid-cols-4">
          {COLUMNS.map((column, columnIndex) => (
            <div key={column.title ?? `column-${columnIndex}`}>
              {column.title && (
                <h3 className="mb-3.5 text-[13px] font-semibold tracking-wide text-[#2e2822] sm:mb-5 sm:text-sm">
                  {column.title}
                </h3>
              )}
              <ul className="space-y-2.5 sm:space-y-3.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className={`text-[13px] transition hover:text-[#2e2822] sm:text-sm ${
                        link.strong ? "font-semibold tracking-wide text-[#2e2822]" : ""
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
            <h3 className="mb-3.5 text-[13px] font-semibold tracking-wide text-[#2e2822] sm:mb-5 sm:text-sm">FOLLOW NIKE</h3>
            <div className="flex gap-3">
              {SOCIALS.map((social) => (
                <Link
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  className="grid h-11 w-11 place-items-center rounded-full bg-white/10 transition hover:-translate-y-1 hover:bg-[#8a7a5c] hover:text-[#2e2822] [&:hover_img]:invert-0"
                >
                  <Image
                    src={social.src}
                    alt=""
                    width={20}
                    height={20}
                    className="transition"
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-[#2e2822]/10 pt-6 text-[13px] sm:mt-14 sm:gap-5 sm:pt-8 sm:text-sm sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="flex items-center gap-2 text-[#2e2822]">
              <span aria-hidden>🌍</span> United States
            </span>
            <span>© {year} Nike, Inc. All Rights Reserved</span>
          </div>
          <nav className="flex flex-wrap gap-x-6 gap-y-2" aria-label="Legal">
            <Link href="/Help" className="transition hover:text-[#2e2822]">Guides</Link>
            <Link href="/Help" className="transition hover:text-[#2e2822]">Terms of Sale</Link>
            <Link href="/Help" className="transition hover:text-[#2e2822]">Terms of Use</Link>
            <Link href="/Help" className="transition hover:text-[#2e2822]">Privacy Policy</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}

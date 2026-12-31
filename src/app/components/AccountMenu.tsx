"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ChevronDown,
  Heart,
  KeyRound,
  LogOut,
  Package,
  Settings,
  ShoppingBag,
  Store,
  User,
} from "lucide-react";
import { signOutMember, type Member } from "@/lib/member";

// "Hi, Name" account menu: personal details at the top, then every account
// destination, change password, and sign out.
export default function AccountMenu({
  member,
  onNavigate,
}: {
  member: Member;
  onNavigate?: () => void;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClickOutside = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) setOpen(false);
    };
    const onEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onClickOutside);
    document.addEventListener("keydown", onEscape);
    return () => {
      document.removeEventListener("mousedown", onClickOutside);
      document.removeEventListener("keydown", onEscape);
    };
  }, []);

  const fullName = `${member.firstName} ${member.lastName}`.trim();
  const initial = (member.firstName || member.email || "?").charAt(0).toUpperCase();

  const links = [
    { label: "My Orders", href: "/account", icon: Package },
    ...(member.role === "seller"
      ? [{ label: "Seller Centre", href: "/seller", icon: Store }]
      : []),
    { label: "Favourites", href: "/WishList", icon: Heart },
    { label: "Bag", href: "/Bag", icon: ShoppingBag },
    { label: "Account Settings", href: "/account/settings", icon: Settings },
    { label: "Change Password", href: "/account/settings#password", icon: KeyRound },
  ];

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-haspopup="menu"
        className="flex items-center gap-1 font-semibold transition hover:text-[#5f716e]"
      >
        Hi, {member.firstName}
        <ChevronDown className={`h-3.5 w-3.5 transition ${open ? "rotate-180" : ""}`} aria-hidden />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 top-full z-50 mt-2.5 w-[300px] overflow-hidden rounded-3xl bg-white text-left shadow-[0_24px_60px_-20px_rgba(15,36,34,0.45)] ring-1 ring-[#0f2422]/10"
        >
          <div className="flex items-center gap-3 bg-[#083f34] px-5 py-4 text-white">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#6ee6a3] font-[family-name:var(--font-bricolage)] text-lg font-bold text-[#083f34]">
              {initial}
            </span>
            <span className="min-w-0">
              <span className="block truncate text-sm font-bold">{fullName}</span>
              <span className="block truncate text-xs text-white/75">{member.email}</span>
              <span className="mt-1 inline-block rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-[#6ee6a3]">
                {member.role === "seller" ? `Seller · ${member.shopName || "My shop"}` : "Buyer"}
              </span>
            </span>
          </div>

          <dl className="space-y-1.5 px-5 py-4 text-[13px]">
            <div className="flex justify-between gap-3">
              <dt className="text-[#5f716e]">Email</dt>
              <dd className="truncate font-semibold">{member.email}</dd>
            </div>
            {member.country && (
              <div className="flex justify-between gap-3">
                <dt className="text-[#5f716e]">Country</dt>
                <dd className="font-semibold">{member.country}</dd>
              </div>
            )}
            <div className="flex justify-between gap-3">
              <dt className="text-[#5f716e]">Member since</dt>
              <dd className="font-semibold">
                {member.joinedAt
                  ? new Date(member.joinedAt).toLocaleDateString("en-IN", { month: "short", year: "numeric" })
                  : "—"}
              </dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-[#5f716e]">Status</dt>
              <dd className="font-semibold text-[#0b5a49]">Signed in</dd>
            </div>
          </dl>

          <nav className="border-t border-[#0f2422]/5 py-2" aria-label="Account">
            {links.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                role="menuitem"
                onClick={() => {
                  setOpen(false);
                  onNavigate?.();
                }}
                className="flex items-center gap-3 px-5 py-2.5 text-sm font-semibold text-[#0f2422] transition hover:bg-[#eef5f1]"
              >
                <link.icon className="h-4 w-4 text-[#0b5a49]" aria-hidden />
                {link.label}
              </Link>
            ))}
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                signOutMember();
                setOpen(false);
                onNavigate?.();
              }}
              className="flex w-full items-center gap-3 px-5 py-2.5 text-left text-sm font-semibold text-[#b3261e] transition hover:bg-[#fdecec]"
            >
              <LogOut className="h-4 w-4" aria-hidden />
              Sign Out
            </button>
          </nav>
        </div>
      )}
    </div>
  );
}

export function AccountSummary({ member }: { member: Member }) {
  const fullName = `${member.firstName} ${member.lastName}`.trim();
  return (
    <div className="flex items-center gap-3">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#083f34] text-sm font-bold text-[#6ee6a3]">
        {(member.firstName || "?").charAt(0).toUpperCase()}
      </span>
      <span className="min-w-0">
        <span className="flex items-center gap-1.5 truncate text-sm font-bold text-[#0f2422]">
          <User className="h-3.5 w-3.5 text-[#0b5a49]" aria-hidden /> {fullName}
        </span>
        <span className="block truncate text-xs text-[#5f716e]">
          {member.email} · {member.role === "seller" ? `Seller · ${member.shopName || "My shop"}` : "Buyer"}
        </span>
      </span>
    </div>
  );
}

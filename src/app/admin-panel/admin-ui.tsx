"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { ReactNode } from "react";
import {
  Boxes,
  LayoutDashboard,
  LogOut,
  ShoppingBag,
  Store,
  Users,
} from "lucide-react";

// Vizara-style admin shell: deep-teal sidebar on desktop, clean top nav on
// mobile, one clear stat strip per screen, separate route per job.
const NAV = [
  { href: "/admin-panel", label: "Overview", icon: LayoutDashboard },
  { href: "/admin-panel/orders", label: "Orders", icon: ShoppingBag },
  { href: "/admin-panel/products", label: "Products & Stock", icon: Boxes },
  { href: "/admin-panel/customers", label: "Customers", icon: Users },
];

export function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  async function signOut() {
    await fetch("/api/admin/login", { method: "DELETE" });
    router.push("/admin-panel/login");
    router.refresh();
  }

  const isActive = (href: string) =>
    href === "/admin-panel" ? pathname === href : pathname.startsWith(href);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#faf5ec] font-[family-name:var(--font-admin-body)] text-[#2e2822]">
      <div className="mx-auto flex min-h-full max-w-[1280px]">
        {/* Sidebar */}
        <aside className="sticky top-0 hidden h-screen w-60 shrink-0 flex-col bg-[#2e2822] px-4 py-6 text-white lg:flex">
          <Link href="/admin-panel" className="px-2">
            <span className="block font-[family-name:var(--font-admin-display)] text-xl font-bold tracking-tight">
              Nike Store
            </span>
            <span className="mt-0.5 block text-xs font-semibold uppercase tracking-[0.18em] text-[#e8dcc3]">
              Admin Panel
            </span>
          </Link>
          <nav className="mt-8 space-y-1" aria-label="Admin">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 rounded-full px-4 py-2.5 text-sm font-semibold transition ${
                  isActive(item.href)
                    ? "bg-white text-[#2e2822]"
                    : "text-white/80 hover:bg-white/10 hover:text-white"
                }`}
              >
                <item.icon className="h-4.5 w-4.5 shrink-0" aria-hidden />
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-auto space-y-1">
            <Link
              href="/"
              className="flex items-center gap-3 rounded-full px-4 py-2.5 text-sm font-semibold text-white/80 transition hover:bg-white/10 hover:text-white"
            >
              <Store className="h-4.5 w-4.5" aria-hidden />
              View store
            </Link>
            <button
              type="button"
              onClick={signOut}
              className="flex w-full items-center gap-3 rounded-full px-4 py-2.5 text-left text-sm font-semibold text-white/80 transition hover:bg-white/10 hover:text-white"
            >
              <LogOut className="h-4.5 w-4.5" aria-hidden />
              Sign out
            </button>
          </div>
        </aside>

        {/* Main */}
        <div className="min-w-0 flex-1">
          <header className="sticky top-0 z-10 border-b border-[#2e2822]/5 bg-[#faf5ec]/90 backdrop-blur lg:hidden">
            <div className="flex items-center justify-between px-4 py-3">
              <div>
                <span className="block font-[family-name:var(--font-admin-display)] text-lg font-bold leading-none">
                  Nike Store
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8a7a5c]">
                  Admin Panel
                </span>
              </div>
              <button
                type="button"
                onClick={signOut}
                className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-xs font-bold text-[#2e2822] shadow-sm ring-1 ring-[#2e2822]/10"
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden />
                Sign out
              </button>
            </div>
            <nav className="flex gap-1.5 overflow-x-auto px-4 pb-3" aria-label="Admin">
              {NAV.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`whitespace-nowrap rounded-full px-3.5 py-2 text-[13px] font-semibold transition ${
                    isActive(item.href)
                      ? "bg-[#2e2822] text-white"
                      : "bg-white text-[#5c554a] ring-1 ring-[#2e2822]/10"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </header>
          <main className="px-4 py-6 sm:px-6 lg:px-8 lg:py-8">{children}</main>
        </div>
      </div>
    </div>
  );
}

export function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-6">
      <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#8a7a5c]">
        {eyebrow}
      </p>
      <h1 className="mt-1 font-[family-name:var(--font-admin-display)] text-3xl font-bold tracking-tight sm:text-4xl">
        {title}
      </h1>
      {description && <p className="mt-1.5 max-w-[62ch] text-sm text-[#6e6455]">{description}</p>}
    </div>
  );
}

export function StatCard({
  label,
  value,
  hint,
  tone = "teal",
}: {
  label: string;
  value: string;
  hint?: string;
  tone?: "teal" | "amber" | "red" | "blue";
}) {
  const dot = {
    teal: "bg-[#8a7a5c]",
    amber: "bg-[#e8a23a]",
    red: "bg-[#d64545]",
    blue: "bg-[#3a86c8]",
  }[tone];
  return (
    <div className="rounded-3xl bg-white p-4 shadow-[0_12px_32px_-18px_rgba(46,40,34,0.25)] ring-1 ring-[#2e2822]/5 transition hover:-translate-y-0.5 hover:shadow-[0_16px_36px_-16px_rgba(46,40,34,0.3)] sm:p-5">
      <p className="flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#5c554a]">
        <span className={`h-2 w-2 rounded-full ${dot}`} aria-hidden />
        {label}
      </p>
      <p className="mt-2 font-[family-name:var(--font-admin-display)] text-[26px] font-bold leading-none tracking-tight sm:text-3xl">
        {value}
      </p>
      {hint && <p className="mt-1.5 text-xs text-[#6e6455]">{hint}</p>}
    </div>
  );
}

export function EmptyState({ title, description }: { title: string; description: string }) {
  return (
    <div className="rounded-3xl bg-white px-6 py-12 text-center shadow-[0_12px_32px_-18px_rgba(46,40,34,0.25)] ring-1 ring-[#2e2822]/5">
      <p className="font-[family-name:var(--font-admin-display)] text-lg font-bold">{title}</p>
      <p className="mx-auto mt-1.5 max-w-[46ch] text-sm text-[#6e6455]">{description}</p>
    </div>
  );
}

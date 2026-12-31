"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useState, type ReactNode } from "react";
import {
  Boxes,
  LayoutDashboard,
  LogOut,
  PackagePlus,
  Settings,
  ShoppingBag,
  Store,
} from "lucide-react";
import { memberAccessToken, signedInMember, signOutMember, type Member } from "@/lib/member";

// Seller dashboard shell, separate from the storefront and from the owner
// admin panel (same Vizara/MeraMohalla pattern): deep-teal sidebar on
// desktop, clean top nav on mobile, one route per job.
const NAV = [
  { href: "/seller", label: "Overview", icon: LayoutDashboard },
  { href: "/seller/products", label: "My Products", icon: Boxes },
  { href: "/seller/products/new", label: "Add Product", icon: PackagePlus },
  { href: "/seller/orders", label: "Orders & Sales", icon: ShoppingBag },
  { href: "/seller/settings", label: "Shop Settings", icon: Settings },
];

export type SellerProduct = {
  id: string;
  name: string;
  category: string;
  description: string;
  price: number;
  inventory: number;
  status: string;
  colors: string[] | null;
  image_url: string | null;
  is_active: boolean;
};

export type SellerItem = {
  id: string;
  product_name: string;
  price: number;
  quantity: number;
  orders?: {
    order_number: string;
    customer_first_name: string;
    customer_last_name: string;
    customer_email: string;
    status: string;
    created_at: string;
  };
};

export function sellerHeaders() {
  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${memberAccessToken() ?? ""}`,
  };
}

export function useSellerData() {
  const [products, setProducts] = useState<SellerProduct[]>([]);
  const [items, setItems] = useState<SellerItem[]>([]);
  const [revenue, setRevenue] = useState(0);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    const [productsRes, ordersRes] = await Promise.all([
      fetch("/api/seller/products", { headers: sellerHeaders() }),
      fetch("/api/seller/orders", { headers: sellerHeaders() }),
    ]);
    const productsData = await productsRes.json().catch(() => ({}));
    const ordersData = await ordersRes.json().catch(() => ({}));
    if (productsData.ok) setProducts(productsData.products);
    if (ordersData.ok) {
      setItems(ordersData.items);
      setRevenue(ordersData.revenue);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return { products, items, revenue, loading, load };
}

export function SellerShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [member, setMember] = useState<Member | null>(null);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    setMember(signedInMember());
    setChecked(true);
  }, [pathname]);

  const isActive = (href: string) => {
    if (href === "/seller") return pathname === href;
    if (href === "/seller/products") return pathname === href;
    return pathname.startsWith(href);
  };

  function signOut() {
    signOutMember();
    router.push("/JoinUs?mode=signin");
    router.refresh();
  }

  if (!checked) {
    return (
      <div className="fixed inset-0 z-50 grid place-items-center bg-[#f4f1ea] text-sm text-[#6f6a5e]">
        Loading Seller Centre…
      </div>
    );
  }

  if (!member || member.role !== "seller") {
    return (
      <div className="fixed inset-0 z-50 overflow-y-auto bg-[#f4f1ea] font-[family-name:var(--font-admin-body)] text-[#171512]">
        <main className="mx-auto max-w-[640px] px-4 py-16 text-center">
          <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-[#ece7da] text-[#171512]">
            <Store className="h-7 w-7" aria-hidden />
          </span>
          <h1 className="mt-4 font-[family-name:var(--font-admin-display)] text-3xl font-bold">Seller Centre</h1>
          <p className="mx-auto mt-2 max-w-[46ch] text-sm text-[#6f6a5e]">
            Sell your own products on Nike Store — list products, manage stock,
            and watch your orders and revenue, like a marketplace seller.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link href="/JoinUs" className="rounded-[3px] bg-[#171512] px-7 py-3.5 text-sm font-bold text-white transition hover:bg-[#556b2f]">
              Create seller account
            </Link>
            <Link href="/JoinUs?mode=signin" className="rounded-full bg-white px-7 py-3.5 text-sm font-bold text-[#171512] ring-1 ring-[#171512]/15 transition hover:bg-[#efe9db]">
              Seller sign in
            </Link>
          </div>
          <Link href="/" className="mt-6 inline-block text-sm font-semibold text-[#556b2f] underline-offset-4 hover:underline">
            Back to store
          </Link>
        </main>
      </div>
    );
  }

  const shopName = member.shopName || `${member.firstName}'s shop`;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#f4f1ea] font-[family-name:var(--font-admin-body)] text-[#171512]">
      <div className="mx-auto flex min-h-full max-w-[1280px]">
        <aside className="sticky top-0 hidden h-screen w-60 shrink-0 flex-col bg-[#171512] px-4 py-6 text-white lg:flex">
          <Link href="/seller" className="px-2">
            <span className="block font-[family-name:var(--font-admin-display)] text-xl font-bold tracking-tight">
              {shopName}
            </span>
            <span className="mt-0.5 block text-xs font-semibold uppercase tracking-[0.18em] text-[#d7e94a]">
              Seller Centre
            </span>
          </Link>
          <nav className="mt-8 space-y-1" aria-label="Seller">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 rounded-full px-4 py-2.5 text-sm font-semibold transition ${
                  isActive(item.href)
                    ? "bg-white text-[#171512]"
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

        <div className="min-w-0 flex-1">
          <header className="sticky top-0 z-10 border-b border-[#171512]/5 bg-[#f4f1ea]/90 backdrop-blur lg:hidden">
            <div className="flex items-center justify-between px-4 py-3">
              <div>
                <span className="block font-[family-name:var(--font-admin-display)] text-lg font-bold leading-none">
                  {shopName}
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#556b2f]">
                  Seller Centre
                </span>
              </div>
              <button
                type="button"
                onClick={signOut}
                className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-xs font-bold text-[#171512] shadow-sm ring-1 ring-[#171512]/10"
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden />
                Sign out
              </button>
            </div>
            <nav className="flex gap-1.5 overflow-x-auto px-4 pb-3" aria-label="Seller">
              {NAV.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`whitespace-nowrap rounded-full px-3.5 py-2 text-[13px] font-semibold transition ${
                    isActive(item.href)
                      ? "bg-[#171512] text-white"
                      : "bg-white text-[#4a463c] ring-1 ring-[#171512]/10"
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

"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { Heart, Menu, Search, ShoppingBag, X } from "lucide-react";
import { fetchProducts } from "@/lib/products";
import { useCart } from "./CartContext";
import { useWishList } from "./WishList";
import { signedInMember, signOutMember, type Member } from "@/lib/member";
import AccountMenu, { AccountSummary } from "./AccountMenu";

type SearchProduct = {
  _id: string;
  name: string;
  category?: string;
  price?: number;
  imageUrl?: string;
};

const NAV_LINKS = [
  { label: "New & Featured", href: "/Products" },
  { label: "Men", href: "/mens" },
  { label: "Women", href: "/womens" },
  { label: "Kids", href: "/kids" },
  { label: "Sale", href: "/sale" },
  { label: "SNKRS", href: "/SNKRS" },
];

const UTILITY_LINKS = [
  { label: "Find a Store", href: "/Stores" },
  { label: "Help", href: "/Help" },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [products, setProducts] = useState<SearchProduct[]>([]);
  const searchRef = useRef<HTMLDivElement>(null);

  const [member, setMember] = useState<Member | null>(null);
  useEffect(() => {
    const sync = () => setMember(signedInMember());
    sync();
    window.addEventListener("nike-member-change", sync);
    return () => window.removeEventListener("nike-member-change", sync);
  }, []);
  const utilityLinks = member
    ? [
        ...UTILITY_LINKS,
        member.role === "seller"
          ? { label: "Seller Centre", href: "/seller" }
          : { label: "My Orders", href: "/account" },
      ]
    : [
        ...UTILITY_LINKS,
        { label: "Join Us", href: "/JoinUs" },
      ];
  const { cart } = useCart();
  const { wishList } = useWishList();
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    let cancelled = false;
    fetchProducts()
      .then((data) => {
        if (!cancelled)
          setProducts(data.map((p) => ({ _id: p._id, name: p.productName, category: p.category, price: p.price, imageUrl: p.imageUrl })));
      })
      .catch(() => {
        if (!cancelled) setProducts([]);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const onClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setSearchQuery("");
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  const results = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return [];
    return products
      .filter((product) => product.name?.toLowerCase().includes(query))
      .slice(0, 6);
  }, [products, searchQuery]);

  const closeAll = () => {
    setIsMenuOpen(false);
    setIsSearchOpen(false);
    setSearchQuery("");
  };

  const searchBox = (autoFocus = false) => (
    <div ref={searchRef} className="relative w-full">
      <div className="flex items-center gap-2 rounded-full bg-[#eae3d3] px-4 py-2.5 ring-[#556b2f]/0 transition focus-within:bg-white focus-within:ring-2 focus-within:ring-[#556b2f]/30">
        <Search className="h-5 w-5 shrink-0 text-[#4a463c]" aria-hidden />
        <input
          type="search"
          autoFocus={autoFocus}
          placeholder="Search shoes…"
          value={searchQuery}
          onChange={(event) => setSearchQuery(event.target.value)}
          className="w-full bg-transparent text-sm text-[#171512] outline-none placeholder:text-[#6f6a5e]"
          aria-label="Search products"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery("")}
            className="rounded-full p-0.5 text-[#6f6a5e] transition hover:bg-[#eae3d3] hover:text-[#171512]"
            aria-label="Clear search"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {searchQuery.trim() && (
        <div className="menu-in absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-2xl border border-[#171512]/10 bg-white shadow-2xl shadow-[#171512]/10">
          {results.length > 0 ? (
            <ul className="max-h-80 overflow-y-auto py-2">
              {results.map((product) => (
                <li key={product._id}>
                  <Link
                    href={`/Products/${product._id}`}
                    onClick={closeAll}
                    className="flex items-center gap-3 px-4 py-2.5 transition hover:bg-[#eae3d3]"
                  >
                    {product.imageUrl ? (
                      <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-lg bg-[#eae3d3]">
                        <Image
                          src={product.imageUrl}
                          alt=""
                          fill
                          sizes="44px"
                          className="object-contain p-1"
                        />
                      </span>
                    ) : (
                      <span className="h-11 w-11 shrink-0 rounded-lg bg-[#eae3d3]" />
                    )}
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium text-[#171512]">
                        {product.name}
                      </span>
                      {product.category && (
                        <span className="block truncate text-xs capitalize text-[#6f6a5e]">
                          {product.category}
                        </span>
                      )}
                    </span>
                    {typeof product.price === "number" && (
                      <span className="text-sm font-medium text-[#171512]">
                        ₹ {product.price.toLocaleString("en-IN")}
                      </span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="px-4 py-5 text-sm text-[#6f6a5e]">
              No matches for “{searchQuery.trim()}”. Try “Air Max”.
            </p>
          )}
        </div>
      )}
    </div>
  );

  const iconButton =
    "relative grid h-9 w-9 place-items-center sm:h-10 sm:w-10 rounded-full text-[#171512] transition hover:bg-[#eae3d3] active:scale-95";

  const badge = (count: number) =>
    count > 0 ? (
      <span className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-[3px] bg-[#171512] px-1 text-[11px] font-bold text-[#d7e94a]">
        {count}
      </span>
    ) : null;

  return (
    <header className="sticky top-0 z-50">
      {/* Utility bar */}
      <div className="hidden bg-[#171512] text-[#f4f1ea] sm:block">
        <div className="mx-auto flex h-9 max-w-[1440px] items-center justify-between px-6 lg:px-12">
          <Link href="/" aria-label="Nike home" className="transition hover:opacity-60">
            <Image src="/assets/Vector.png" alt="" width={20} height={20} className="invert" />
          </Link>
          <nav className="flex items-center text-xs font-medium" aria-label="Utility">
            {utilityLinks.map((link, index) => (
              <span key={link.href} className="flex items-center">
                {index > 0 && <span className="mx-3 h-3 w-px bg-[#556b2f]/70" aria-hidden />}
                <Link href={link.href} className="transition hover:text-[#6f6a5e]">
                  {link.label}
                </Link>
              </span>
            ))}
            {member && (
              <span className="flex items-center">
                <span className="mx-3 h-3 w-px bg-[#556b2f]/70" aria-hidden />
                <AccountMenu member={member} />
              </span>
            )}
          </nav>
        </div>
      </div>

      {/* Main bar */}
      <div
        className={`border-b bg-[#f4f1ea]/92 backdrop-blur-xl transition-shadow duration-300 ${
          scrolled ? "border-[#171512]/10 shadow-[0_12px_40px_rgba(0,0,0,0.08)]" : "border-transparent"
        }`}
      >
        <div className="mx-auto flex h-14 max-w-[1440px] items-center gap-3 px-3 sm:h-16 sm:gap-4 sm:px-6 lg:px-12">
          <Link href="/" aria-label="Nike home" className="shrink-0 transition hover:opacity-60">
            <Image src="/Vector.png" alt="Nike" width={56} height={21} priority className="sm:w-16" />
          </Link>

          <nav
            className="mx-auto hidden items-center gap-7 text-[15px] font-medium text-[#171512] lg:flex"
            aria-label="Main"
          >
            {NAV_LINKS.map((link) => (
              <Link key={link.href} href={link.href} className="nav-link whitespace-nowrap">
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-1 lg:ml-0">
            <div className="hidden w-52 transition-all duration-300 focus-within:w-72 xl:block">
              {searchBox()}
            </div>
            <button
              type="button"
              onClick={() => {
                setIsSearchOpen((open) => !open);
                setIsMenuOpen(false);
              }}
              className={`${iconButton} xl:hidden`}
              aria-label="Toggle search"
              aria-expanded={isSearchOpen}
            >
              <Search className="h-5 w-5" />
            </button>
            <Link href="/WishList" className={iconButton} aria-label="Wishlist">
              <Heart className="h-5 w-5" />
              {badge(wishList.length)}
            </Link>
            <Link href="/Bag" className={iconButton} aria-label="Shopping bag">
              <ShoppingBag className="h-5 w-5" />
              {badge(cartCount)}
            </Link>
            <button
              type="button"
              onClick={() => {
                setIsMenuOpen((open) => !open);
                setIsSearchOpen(false);
              }}
              className={`${iconButton} lg:hidden`}
              aria-label="Toggle menu"
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile search */}
        {isSearchOpen && (
          <div className="menu-in border-t border-[#171512]/5 px-4 pb-4 pt-3 xl:hidden">
            {searchBox(true)}
          </div>
        )}

        {/* Mobile menu */}
        {isMenuOpen && (
          <nav className="menu-in border-t border-[#171512]/5 bg-white px-5 pb-5 pt-1 lg:hidden" aria-label="Mobile">
            {NAV_LINKS.map((link, index) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeAll}
                className="rise-in flex items-center justify-between border-b border-[#171512]/5 py-3 text-xl font-medium tracking-tight text-[#171512] last:border-0"
                style={{ "--rise-delay": `${index * 55}ms` } as React.CSSProperties}
              >
                {link.label}
                <span aria-hidden className="text-[#cfc6ae]">→</span>
              </Link>
            ))}
            {member && (
              <div className="mt-5 rounded-3xl bg-[#f4f1ea] p-4">
                <AccountSummary member={member} />
                <div className="mt-4 flex flex-wrap gap-2 text-[13px] font-bold">
                  <Link href="/account" onClick={closeAll} className="rounded-full bg-white px-4 py-2 ring-1 ring-[#171512]/10">My Orders</Link>
                  {member.role === "seller" && (
                    <Link href="/seller" onClick={closeAll} className="rounded-full bg-white px-4 py-2 ring-1 ring-[#171512]/10">Seller Centre</Link>
                  )}
                  <Link href="/account/settings" onClick={closeAll} className="rounded-full bg-white px-4 py-2 ring-1 ring-[#171512]/10">Account Settings</Link>
                  <Link href="/account/settings#password" onClick={closeAll} className="rounded-full bg-white px-4 py-2 ring-1 ring-[#171512]/10">Change Password</Link>
                </div>
              </div>
            )}
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-[#6f6a5e]">
              {utilityLinks.map((link) => (
                <Link key={link.href} href={link.href} onClick={closeAll} className="hover:text-[#171512]">
                  {link.label}
                </Link>
              ))}
              {member && (
                <button
                  type="button"
                  onClick={() => { signOutMember(); closeAll(); }}
                  className="hover:text-[#171512]"
                >
                  Sign Out
                </button>
              )}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}

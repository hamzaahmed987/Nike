"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Heart, Search, ShoppingBag, SlidersHorizontal, X } from "lucide-react";
import { client } from "@/sanity/lib/client";
import { useCart } from "./CartContext";
import { useWishList } from "./WishList";

export type ShopProduct = {
  _id: string;
  productName: string;
  category?: string;
  price: number;
  inventory?: number;
  status?: string;
  colors?: string[];
  imageUrl?: string;
};

export type ShopPreset = "all" | "mens" | "womens" | "kids" | "sale" | "snkrs";

const PRESET_MATCH: Record<ShopPreset, (p: ShopProduct) => boolean> = {
  all: () => true,
  mens: (p) => (p.category ?? "").startsWith("Men"),
  womens: (p) => (p.category ?? "").startsWith("Women"),
  kids: (p) => (p.category ?? "").toLowerCase().includes("kid"),
  sale: (p) => (p.category ?? "").toLowerCase().includes("sale"),
  snkrs: (p) => p.status === "Just In" && (p.category ?? "").includes("Shoes"),
};

const SORTS = [
  { value: "featured", label: "Featured" },
  { value: "price-low", label: "Price: Low to High" },
  { value: "price-high", label: "Price: High to Low" },
  { value: "name", label: "Name A–Z" },
  { value: "stock", label: "Most in stock" },
] as const;

export default function ShopGrid({
  eyebrow,
  title,
  description,
  preset = "all",
  emptyTitle,
  emptyDescription,
}: {
  eyebrow: string;
  title: string;
  description: string;
  preset?: ShopPreset;
  emptyTitle?: string;
  emptyDescription?: string;
}) {
  const [products, setProducts] = useState<ShopProduct[] | null>(null);
  const [error, setError] = useState(false);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState<(typeof SORTS)[number]["value"]>("featured");
  const [maxPrice, setMaxPrice] = useState<number | null>(null);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [addedId, setAddedId] = useState<string | null>(null);
  const { addToCart } = useCart();
  const { wishList, addToWishList, removeFromWishList } = useWishList();

  useEffect(() => {
    let cancelled = false;
    client
      .fetch<ShopProduct[]>(
        `*[_type == "product"] | order(productName asc) {
          _id, productName, category, price, inventory, status, colors,
          "imageUrl": image.asset->url
        }`,
      )
      .then((data) => !cancelled && setProducts(data ?? []))
      .catch(() => !cancelled && setError(true));
    return () => {
      cancelled = true;
    };
  }, []);

  const presetProducts = useMemo(
    () => (products ?? []).filter(PRESET_MATCH[preset]),
    [products, preset],
  );
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(presetProducts.map((p) => p.category).filter(Boolean) as string[]))],
    [presetProducts],
  );

  const visible = useMemo(() => {
    let list = presetProducts.filter((p) => {
      if (category !== "All" && p.category !== category) return false;
      if (maxPrice !== null && p.price > maxPrice) return false;
      if (inStockOnly && (p.inventory ?? 0) === 0) return false;
      if (query) {
        const hay = `${p.productName} ${p.category ?? ""} ${p.status ?? ""}`.toLowerCase();
        if (!hay.includes(query.toLowerCase())) return false;
      }
      return true;
    });
    list = [...list];
    if (sort === "price-low") list.sort((a, b) => a.price - b.price);
    if (sort === "price-high") list.sort((a, b) => b.price - a.price);
    if (sort === "name") list.sort((a, b) => a.productName.localeCompare(b.productName));
    if (sort === "stock") list.sort((a, b) => (b.inventory ?? 0) - (a.inventory ?? 0));
    return list;
  }, [presetProducts, category, maxPrice, inStockOnly, query, sort]);

  const hasFilters = query || category !== "All" || maxPrice !== null || inStockOnly;
  const clearFilters = () => {
    setQuery("");
    setCategory("All");
    setMaxPrice(null);
    setInStockOnly(false);
  };

  return (
    <main className="bg-[#f4f8f7]">
      <div className="mx-auto max-w-[1180px] px-4 py-8 sm:px-6 lg:py-10">
        <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#0b5a49]">{eyebrow}</p>
        <h1 className="display-type mt-1 text-3xl text-[#0f2422] sm:text-4xl">{title}</h1>
        <p className="mt-1.5 max-w-[62ch] text-sm text-[#5f716e]">{description}</p>

        {/* Toolbar */}
        <div className="mt-6 flex flex-wrap items-center gap-2.5">
          <label className="flex min-w-[200px] flex-1 items-center gap-2.5 rounded-full border-[1.5px] border-[#0f2422]/10 bg-white py-2.5 pl-4 pr-3 shadow-sm transition focus-within:border-[#0b5a49] focus-within:ring-4 focus-within:ring-[#0b5a49]/15 sm:max-w-sm">
            <Search className="h-4 w-4 shrink-0 text-[#5f716e]" aria-hidden />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search shoes, categories…"
              className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-[#8aa39c]"
              aria-label="Search products"
            />
            {query && (
              <button type="button" onClick={() => setQuery("")} aria-label="Clear search">
                <X className="h-4 w-4 text-[#5f716e]" />
              </button>
            )}
          </label>

          <button
            type="button"
            onClick={() => setFiltersOpen(!filtersOpen)}
            className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-bold text-[#0f2422] shadow-sm ring-1 ring-[#0f2422]/10 lg:hidden"
            aria-expanded={filtersOpen}
          >
            <SlidersHorizontal className="h-4 w-4" aria-hidden /> Filters
          </button>

          <label className="ml-auto flex items-center gap-2 text-sm font-semibold text-[#3d5550]">
            Sort
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as typeof sort)}
              className="rounded-full border-[1.5px] border-[#0f2422]/10 bg-white px-3.5 py-2.5 text-sm font-semibold shadow-sm outline-none focus:border-[#0b5a49]"
              aria-label="Sort products"
            >
              {SORTS.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="mt-5 grid gap-6 lg:grid-cols-[220px_1fr]">
          {/* Filters */}
          <aside className={`${filtersOpen ? "block" : "hidden"} lg:block`}>
            <div className="rounded-3xl bg-white p-5 shadow-[0_12px_32px_-18px_rgba(15,36,34,0.25)] ring-1 ring-[#0f2422]/5">
              <h2 className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#3d5550]">Category</h2>
              <div className="mt-3 flex flex-wrap gap-1.5 lg:flex-col lg:items-start">
                {categories.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setCategory(c)}
                    className={`rounded-full px-3.5 py-2 text-[13px] font-semibold transition ${
                      category === c
                        ? "bg-[#083f34] text-white"
                        : "bg-[#eef5f1] text-[#3d5550] hover:bg-[#e6f5f1]"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>

              <h2 className="mt-6 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#3d5550]">Price</h2>
              <div className="mt-3 space-y-1.5">
                {[
                  { label: "All prices", value: null },
                  { label: "Under ₹ 7,500", value: 7500 },
                  { label: "Under ₹ 10,000", value: 10000 },
                  { label: "Under ₹ 15,000", value: 15000 },
                ].map((option) => (
                  <button
                    key={option.label}
                    type="button"
                    onClick={() => setMaxPrice(option.value)}
                    className={`block w-full rounded-full px-3.5 py-2 text-left text-[13px] font-semibold transition ${
                      maxPrice === option.value
                        ? "bg-[#083f34] text-white"
                        : "bg-[#eef5f1] text-[#3d5550] hover:bg-[#e6f5f1]"
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>

              <label className="mt-6 flex cursor-pointer items-center gap-2.5 text-sm font-semibold text-[#3d5550]">
                <input
                  type="checkbox"
                  checked={inStockOnly}
                  onChange={(e) => setInStockOnly(e.target.checked)}
                  className="h-4 w-4 accent-[#0b5a49]"
                />
                In stock only
              </label>

              {hasFilters && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-5 text-sm font-bold text-[#0b5a49] underline underline-offset-4"
                >
                  Clear all filters
                </button>
              )}
            </div>
          </aside>

          {/* Grid */}
          <section aria-label="Products">
            <p className="mb-3 text-sm font-semibold text-[#5f716e]" aria-live="polite">
              {products === null
                ? "Loading products…"
                : `${visible.length} ${visible.length === 1 ? "product" : "products"}`}
            </p>

            {error ? (
              <div className="rounded-3xl bg-white px-6 py-12 text-center ring-1 ring-[#0f2422]/5">
                <p className="font-bold">Products could not load</p>
                <p className="mt-1 text-sm text-[#5f716e]">Check your connection and refresh.</p>
              </div>
            ) : products === null ? (
              <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="rounded-3xl bg-white p-3 ring-1 ring-[#0f2422]/5">
                    <div className="skeleton aspect-square rounded-2xl" />
                    <div className="skeleton mt-3 h-4 w-3/4 rounded-full" />
                    <div className="skeleton mt-2 h-4 w-1/2 rounded-full" />
                  </div>
                ))}
              </div>
            ) : visible.length === 0 ? (
              <div className="rounded-3xl bg-white px-6 py-12 text-center ring-1 ring-[#0f2422]/5">
                <p className="display-type text-xl text-[#0f2422]">
                  {hasFilters ? "Nothing matches those filters" : emptyTitle ?? "Nothing here yet"}
                </p>
                <p className="mx-auto mt-1.5 max-w-[44ch] text-sm text-[#5f716e]">
                  {hasFilters
                    ? "Try a different search or clear the filters."
                    : emptyDescription ?? "New drops land here first — check back soon."}
                </p>
                {hasFilters ? (
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="mt-5 rounded-full bg-[#0f2422] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#083f34]"
                  >
                    Clear filters
                  </button>
                ) : (
                  <Link
                    href="/Products"
                    className="mt-5 inline-block rounded-full bg-[#0f2422] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#083f34]"
                  >
                    Shop everything
                  </Link>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3">
                {visible.map((product) => {
                  const wished = wishList.some((i) => i.id === product._id);
                  const out = (product.inventory ?? 0) === 0;
                  return (
                    <article
                      key={product._id}
                      className="group rounded-3xl bg-white p-3 shadow-[0_12px_32px_-18px_rgba(15,36,34,0.25)] ring-1 ring-[#0f2422]/5 transition hover:-translate-y-1"
                    >
                      <div className="relative overflow-hidden rounded-2xl bg-[#eef5f1]">
                        <Link href={`/Products/${product._id}`} aria-label={product.productName}>
                          {product.imageUrl && (
                            <Image
                              src={product.imageUrl}
                              alt={product.productName}
                              width={480}
                              height={480}
                              className="aspect-square w-full object-cover transition duration-500 group-hover:scale-105"
                            />
                          )}
                        </Link>
                        {product.status && (
                          <span className="absolute left-2.5 top-2.5 rounded-full bg-[#e6f5f1] px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wide text-[#083f34]">
                            {product.status}
                          </span>
                        )}
                        <button
                          type="button"
                          aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
                          onClick={() =>
                            wished
                              ? removeFromWishList(product._id)
                              : addToWishList({
                                  id: product._id,
                                  name: product.productName,
                                  price: product.price,
                                  imageUrl: product.imageUrl ?? "",
                                })
                          }
                          className="absolute right-2.5 top-2.5 grid h-9 w-9 place-items-center rounded-full bg-white/95 shadow-sm transition hover:scale-110"
                        >
                          <Heart
                            className={`h-4 w-4 ${wished ? "fill-[#d64545] text-[#d64545]" : "text-[#0f2422]"}`}
                          />
                        </button>
                      </div>
                      <Link href={`/Products/${product._id}`}>
                        <h3 className="mt-3 line-clamp-2 text-sm font-bold leading-snug text-[#0f2422]">
                          {product.productName}
                        </h3>
                      </Link>
                      <p className="mt-0.5 line-clamp-1 text-xs text-[#5f716e]">
                        {product.category}
                        {product.colors?.length ? ` · ${product.colors.join(", ")}` : ""}
                      </p>
                      <div className="mt-2 flex items-center justify-between gap-2">
                        <p className="text-sm font-extrabold text-[#0f2422]">
                          ₹ {product.price.toLocaleString("en-IN")}
                        </p>
                        <p className={`text-[11px] font-bold ${out ? "text-[#b3261e]" : (product.inventory ?? 0) <= 10 ? "text-[#7a5410]" : "text-[#0b5a49]"}`}>
                          {out ? "Out of stock" : `${product.inventory} left`}
                        </p>
                      </div>
                      <button
                        type="button"
                        disabled={out}
                        onClick={() => {
                          addToCart({
                            id: product._id,
                            name: product.productName,
                            price: product.price,
                            imageUrl: product.imageUrl ?? "",
                            quantity: 1,
                          });
                          setAddedId(product._id);
                          setTimeout(() => setAddedId(null), 1600);
                        }}
                        className="mt-3 flex w-full items-center justify-center gap-2 rounded-full bg-[#0f2422] py-2.5 text-[13px] font-bold text-white transition hover:bg-[#083f34] active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-[#c9dad5]"
                      >
                        <ShoppingBag className="h-4 w-4" aria-hidden />
                        {out ? "Sold out" : addedId === product._id ? "Added ✓" : "Add to Bag"}
                      </button>
                    </article>
                  );
                })}
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}

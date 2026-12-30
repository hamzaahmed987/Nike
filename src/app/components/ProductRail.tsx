"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Heart } from "lucide-react";
import { client } from "../../sanity/lib/client";
import Reveal from "./Reveal";
import { useWishList } from "./WishList";

export type RailProduct = {
  _id: string;
  name: string;
  category?: string;
  price?: number;
  status?: string;
  imageUrl?: string;
};

type ProductRailProps = {
  title: string;
  eyebrow?: string;
  offset?: number;
  limit?: number;
  shopHref?: string;
};

const QUERY = `*[_type == "product"] | order(_createdAt asc) {
  _id,
  "name": coalesce(productName, name),
  category,
  price,
  status,
  "imageUrl": image.asset->url
}`;

export default function ProductRail({
  title,
  eyebrow,
  offset = 0,
  limit = 8,
  shopHref = "/Products",
}: ProductRailProps) {
  const [products, setProducts] = useState<RailProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const railRef = useRef<HTMLDivElement>(null);
  const { wishList, addToWishList, removeFromWishList } = useWishList();

  useEffect(() => {
    let cancelled = false;
    client
      .fetch<RailProduct[]>(QUERY)
      .then((data) => {
        if (cancelled) return;
        const all = (data ?? []).filter((product) => product.name);
        const selected = all.slice(offset, offset + limit);
        setProducts(selected.length >= 4 ? selected : all.slice(0, limit));
      })
      .catch(() => {
        if (!cancelled) setProducts([]);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [limit, offset]);

  const updateProgress = () => {
    const rail = railRef.current;
    if (!rail) return;
    const max = rail.scrollWidth - rail.clientWidth;
    setProgress(max > 0 ? rail.scrollLeft / max : 0);
  };

  const scrollRail = (direction: 1 | -1) => {
    const rail = railRef.current;
    if (!rail) return;
    rail.scrollBy({ left: direction * rail.clientWidth * 0.8, behavior: "smooth" });
  };

  const toggleWishList = (product: RailProduct) => {
    if (wishList.some((item) => item.id === product._id)) {
      removeFromWishList(product._id);
    } else {
      addToWishList({
        id: product._id,
        name: product.name,
        price: product.price ?? 0,
        imageUrl: product.imageUrl ?? "",
      });
    }
  };

  return (
    <section className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 lg:px-12 lg:py-20" aria-label={title}>
      <Reveal>
        <div className="mb-8 flex items-end justify-between gap-6">
          <div>
            {eyebrow && (
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.22em] text-neutral-500">
                {eyebrow}
              </p>
            )}
            <h2 className="display-type text-4xl text-black sm:text-5xl">{title}</h2>
          </div>

          <div className="flex shrink-0 items-center gap-3">
            <Link
              href={shopHref}
              className="nav-link hidden text-sm font-semibold text-black sm:block"
            >
              Shop All
            </Link>
            <button
              type="button"
              onClick={() => scrollRail(-1)}
              disabled={progress <= 0.01}
              className="grid h-11 w-11 place-items-center rounded-full bg-[#f5f5f5] text-black transition hover:bg-black hover:text-white active:scale-95 disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-[#f5f5f5] disabled:hover:text-black"
              aria-label={`Scroll ${title} backwards`}
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollRail(1)}
              disabled={progress >= 0.99}
              className="grid h-11 w-11 place-items-center rounded-full bg-[#f5f5f5] text-black transition hover:bg-black hover:text-white active:scale-95 disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-[#f5f5f5] disabled:hover:text-black"
              aria-label={`Scroll ${title} forwards`}
            >
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </Reveal>

      {loading ? (
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6" aria-label="Loading products">
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index}>
              <div className="skeleton aspect-square rounded-3xl" />
              <div className="skeleton mt-4 h-4 w-3/4 rounded-full" />
              <div className="skeleton mt-2 h-4 w-1/3 rounded-full" />
            </div>
          ))}
        </div>
      ) : products.length === 0 ? (
        <div className="rounded-3xl bg-[#f5f5f5] px-6 py-14 text-center">
          <p className="text-lg font-medium text-black">New styles are on the way.</p>
          <p className="mt-1 text-sm text-neutral-500">Check back soon for the latest drop.</p>
          <Link
            href={shopHref}
            className="btn-shine mt-6 inline-block rounded-full bg-black px-6 py-3 text-sm font-semibold text-white transition hover:bg-neutral-800 active:scale-95"
          >
            Browse Products
          </Link>
        </div>
      ) : (
        <>
          <div
            ref={railRef}
            onScroll={updateProgress}
            className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 sm:-mx-8 sm:px-8 lg:-mx-12 lg:gap-6 lg:px-12"
          >
            {products.map((product, index) => {
              const wished = wishList.some((item) => item.id === product._id);
              return (
                <article
                  key={product._id}
                  className="product-card group w-[72vw] max-w-[320px] shrink-0 snap-start sm:w-[300px] lg:w-[calc((100%-4.5rem)/4)] lg:max-w-none"
                >
                  <div className="product-media relative aspect-square overflow-hidden rounded-3xl bg-[#f5f5f5]">
                    <Link href={`/Products/${product._id}`} aria-label={`View ${product.name}`}>
                      {product.imageUrl ? (
                        <Image
                          src={product.imageUrl}
                          alt={product.name}
                          fill
                          sizes="(max-width: 640px) 72vw, (max-width: 1024px) 300px, 25vw"
                          className="object-contain p-6"
                        />
                      ) : (
                        <span className="grid h-full place-items-center text-sm text-neutral-400">
                          Image coming soon
                        </span>
                      )}
                    </Link>

                    {(index === 0 || product.status) && (
                      <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-black backdrop-blur">
                        {product.status || "Just In"}
                      </span>
                    )}

                    <button
                      type="button"
                      onClick={() => toggleWishList(product)}
                      aria-label={wished ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
                      aria-pressed={wished}
                      className={`absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full backdrop-blur transition active:scale-90 ${
                        wished
                          ? "bg-black text-[#d9ff3d]"
                          : "bg-white/90 text-black hover:bg-black hover:text-white"
                      }`}
                    >
                      <Heart className={`h-5 w-5 ${wished ? "fill-current" : ""}`} />
                    </button>

                    <span className="quick-view pointer-events-none absolute inset-x-4 bottom-4 rounded-full bg-black/90 py-2.5 text-center text-sm font-semibold text-white backdrop-blur">
                      Quick View
                    </span>
                  </div>

                  <div className="px-1 pt-4">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-medium leading-snug text-black">
                        <Link href={`/Products/${product._id}`} className="hover:underline underline-offset-4">
                          {product.name}
                        </Link>
                      </h3>
                      {typeof product.price === "number" && (
                        <p className="shrink-0 font-medium text-black">
                          ₹ {product.price.toLocaleString("en-IN")}
                        </p>
                      )}
                    </div>
                    {product.category && (
                      <p className="mt-1 text-sm capitalize text-neutral-500">{product.category}</p>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          {/* Scroll progress */}
          <div className="mt-6 h-1 overflow-hidden rounded-full bg-black/10" aria-hidden>
            <div
              className="h-full rounded-full bg-black transition-[width] duration-200 ease-out"
              style={{ width: `${Math.max(12, progress * 100)}%` }}
            />
          </div>
        </>
      )}
    </section>
  );
}

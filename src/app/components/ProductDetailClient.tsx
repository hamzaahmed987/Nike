"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Check, Heart, Minus, Plus, RotateCcw, ShoppingBag, Truck } from "lucide-react";
import { fetchProducts } from "@/lib/products";
import { useCart } from "./CartContext";
import { useWishList } from "./WishList";

export interface DetailProduct {
  _id: string;
  productName: string;
  imageUrl?: string;
  colors?: string[];
  price: number;
  description?: string;
  category?: string;
  inventory?: number;
  status?: string;
  sellerName?: string;
}

const SIZES = ["UK 6", "UK 7", "UK 8", "UK 9", "UK 10", "UK 11", "UK 12"];

export default function ProductDetailClient({ product }: { product: DetailProduct }) {
  const { addToCart } = useCart();
  const { wishList, addToWishList, removeFromWishList } = useWishList();
  const [size, setSize] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [sizeError, setSizeError] = useState(false);
  const [related, setRelated] = useState<DetailProduct[]>([]);

  const wished = wishList.some((i) => i.id === product._id);
  const stock = product.inventory ?? 0;
  const out = stock === 0;
  const isShoe = (product.category ?? "").includes("Shoes");

  useEffect(() => {
    let cancelled = false;
    fetchProducts()
      .then((data) => !cancelled && setRelated(data.filter((p) => p._id !== product._id && p.category === product.category).slice(0, 4)))
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [product._id, product.category]);

  function handleAddToBag() {
    if (isShoe && !size) {
      setSizeError(true);
      return;
    }
    addToCart({
      id: product._id,
      name: size ? `${product.productName} (${size})` : product.productName,
      price: product.price,
      imageUrl: product.imageUrl ?? "",
      quantity,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  return (
    <main className="bg-[#f4f1ea]">
      <div className="mx-auto max-w-[1180px] px-4 py-6 sm:px-6 lg:py-10">
        <nav className="mb-5 text-[13px] font-semibold text-[#6f6a5e]" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-[#556b2f]">Home</Link>
          <span className="mx-2" aria-hidden>/</span>
          <Link href="/Products" className="hover:text-[#556b2f]">Shop</Link>
          {product.category && (
            <>
              <span className="mx-2" aria-hidden>/</span>
              <span className="text-[#171512]">{product.category}</span>
            </>
          )}
        </nav>

        <div className="grid gap-6 lg:grid-cols-2 lg:gap-12">
          <div className="relative overflow-hidden rounded-[2rem] bg-white shadow-[0_24px_60px_-24px_rgba(23,21,18,0.3)] ring-1 ring-[#171512]/5">
            {product.imageUrl && (
              <Image
                src={product.imageUrl}
                alt={product.productName}
                width={900}
                height={900}
                priority
                className="aspect-square w-full object-cover transition duration-700 hover:scale-105"
              />
            )}
            {product.status && (
              <span className="absolute left-4 top-4 rounded-full bg-[#ece7da] px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-wide text-[#171512]">
                {product.status}
              </span>
            )}
          </div>

          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#556b2f]">
              {product.category}
            </p>
            <h1 className="display-type mt-1.5 text-3xl text-[#171512] sm:text-4xl">
              {product.productName}
            </h1>
            {product.sellerName && (
              <p className="mt-1.5 text-sm font-semibold text-[#6f6a5e]">
                Sold by <span className="font-bold text-[#556b2f]">{product.sellerName}</span>
              </p>
            )}
            <p className="mt-3 text-2xl font-extrabold text-[#171512]">
              ₹ {product.price.toLocaleString("en-IN")}
              <span className="ml-2 align-middle text-sm font-semibold text-[#6f6a5e]">incl. taxes</span>
            </p>
            <p className={`mt-2 text-sm font-bold ${out ? "text-[#b3261e]" : stock <= 10 ? "text-[#7a5410]" : "text-[#556b2f]"}`}>
              {out ? "Out of stock" : stock <= 10 ? `Only ${stock} left — order soon` : `${stock} in stock, ready to ship`}
            </p>

            {product.description && (
              <p className="mt-4 max-w-[56ch] leading-relaxed text-[#4a463c]">{product.description}</p>
            )}

            {product.colors && product.colors.length > 0 && (
              <div className="mt-6">
                <h2 className="text-sm font-bold text-[#171512]">
                  Colour: <span className="font-semibold text-[#6f6a5e]">{product.colors.join(", ")}</span>
                </h2>
                <div className="mt-2.5 flex gap-2.5">
                  {product.colors.map((color) => (
                    <span
                      key={color}
                      title={color}
                      className="h-9 w-9 rounded-full shadow-inner ring-2 ring-[#171512]/10"
                      style={{ backgroundColor: color.toLowerCase() }}
                    />
                  ))}
                </div>
              </div>
            )}

            {isShoe && (
              <div className="mt-6">
                <h2 className="text-sm font-bold text-[#171512]">
                  Select size {sizeError && <span className="ml-1 font-semibold text-[#b3261e]">— please pick a size</span>}
                </h2>
                <div className="mt-2.5 grid grid-cols-4 gap-2 sm:grid-cols-7">
                  {SIZES.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => {
                        setSize(s);
                        setSizeError(false);
                      }}
                      aria-pressed={size === s}
                      className={`rounded-full py-2.5 text-[13px] font-bold transition ${
                        size === s
                          ? "bg-[#171512] text-white"
                          : "bg-white text-[#171512] ring-1 ring-[#171512]/15 hover:ring-[#556b2f]"
                      } ${sizeError ? "ring-[#d64545]" : ""}`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <div className="flex items-center rounded-full bg-white ring-1 ring-[#171512]/15">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="grid h-12 w-11 place-items-center rounded-l-full transition hover:bg-[#efe9db] disabled:opacity-40"
                  disabled={quantity <= 1}
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-8 text-center font-extrabold" aria-live="polite">{quantity}</span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() => setQuantity(Math.min(Math.max(stock, 1), quantity + 1))}
                  className="grid h-12 w-11 place-items-center rounded-r-full transition hover:bg-[#efe9db] disabled:opacity-40"
                  disabled={quantity >= stock}
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddToBag}
                disabled={out}
                className="btn-shine flex flex-1 items-center justify-center gap-2 rounded-[3px] bg-[#171512] px-8 py-3.5 font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#556b2f] active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-[#d8d0ba] sm:flex-none"
              >
                {added ? <Check className="h-5 w-5" aria-hidden /> : <ShoppingBag className="h-5 w-5" aria-hidden />}
                {out ? "Sold out" : added ? "Added to Bag" : "Add to Bag"}
              </button>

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
                className="grid h-12 w-12 place-items-center rounded-full bg-white shadow-sm ring-1 ring-[#171512]/10 transition hover:scale-105"
              >
                <Heart className={`h-5 w-5 ${wished ? "fill-[#d64545] text-[#d64545]" : "text-[#171512]"}`} />
              </button>
            </div>

            {added && (
              <p className="mt-3 text-sm font-semibold text-[#556b2f]" role="status">
                In your bag.{" "}
                <Link href="/Bag" className="underline underline-offset-4">Review bag</Link>
                {" "}or keep shopping.
              </p>
            )}

            <div className="mt-7 space-y-2.5 rounded-3xl bg-white p-5 text-sm ring-1 ring-[#171512]/5">
              <p className="flex items-center gap-2.5 text-[#4a463c]">
                <Truck className="h-4.5 w-4.5 shrink-0 text-[#556b2f]" aria-hidden />
                Free delivery on orders ₹10,000+. Flat ₹499 below that.
              </p>
              <p className="flex items-center gap-2.5 text-[#4a463c]">
                <RotateCcw className="h-4.5 w-4.5 shrink-0 text-[#556b2f]" aria-hidden />
                30-day easy returns, no questions asked.
              </p>
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <section className="mt-14">
            <h2 className="display-type text-2xl text-[#171512]">You may also like</h2>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              {related.map((p) => (
                <Link
                  key={p._id}
                  href={`/Products/${p._id}`}
                  className="group rounded-3xl bg-white p-3 shadow-[0_12px_32px_-18px_rgba(23,21,18,0.25)] ring-1 ring-[#171512]/5 transition hover:-translate-y-1"
                >
                  {p.imageUrl && (
                    <Image
                      src={p.imageUrl}
                      alt={p.productName}
                      width={400}
                      height={400}
                      className="aspect-square w-full rounded-2xl bg-[#efe9db] object-cover transition duration-500 group-hover:scale-105"
                    />
                  )}
                  <h3 className="mt-3 line-clamp-2 text-sm font-bold text-[#171512]">{p.productName}</h3>
                  <p className="mt-0.5 text-xs text-[#6f6a5e]">{p.category}</p>
                  <p className="mt-1 text-sm font-extrabold text-[#171512]">
                    ₹ {p.price.toLocaleString("en-IN")}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}

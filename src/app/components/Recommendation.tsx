"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { fetchProducts, type StoreProduct } from "@/lib/products";

export default function Recommendation() {
  const [products, setProducts] = useState<StoreProduct[]>([]);

  useEffect(() => {
    let cancelled = false;
    fetchProducts()
      .then((data) => !cancelled && setProducts(data.slice(4, 8)))
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
      {products.map((product) => (
        <Link
          key={product._id}
          href={`/Products/${product._id}`}
          className="group rounded-3xl bg-white p-3 shadow-[0_12px_32px_-18px_rgba(15,36,34,0.25)] ring-1 ring-[#0f2422]/5 transition hover:-translate-y-1"
        >
          {product.imageUrl && (
            <Image
              src={product.imageUrl}
              alt={product.productName}
              width={400}
              height={400}
              className="aspect-square w-full rounded-2xl bg-[#eef5f1] object-cover transition duration-500 group-hover:scale-105"
            />
          )}
          <h3 className="mt-3 line-clamp-2 text-sm font-bold text-[#0f2422]">{product.productName}</h3>
          <p className="mt-0.5 text-xs text-[#5f716e]">
            {product.category}
            {product.sellerName ? ` · Sold by ${product.sellerName}` : ""}
          </p>
          <p className="mt-1 text-sm font-extrabold text-[#0f2422]">
            ₹ {product.price.toLocaleString("en-IN")}
          </p>
        </Link>
      ))}
    </div>
  );
}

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
          className="group rounded-[20px] bg-white p-3  ring-1 ring-[#2e2822]/5 transition hover:-translate-y-1"
        >
          {product.imageUrl && (
            <Image
              src={product.imageUrl}
              alt={product.productName}
              width={400}
              height={400}
              className="aspect-square w-full rounded-full bg-[#f5eedd] object-cover transition duration-500 group-hover:scale-105"
            />
          )}
          <h3 className="mt-3 line-clamp-2 text-sm font-bold text-[#2e2822]">{product.productName}</h3>
          <p className="mt-0.5 text-xs text-[#6e6455]">
            {product.category}
            {product.sellerName ? ` · Sold by ${product.sellerName}` : ""}
          </p>
          <p className="mt-1 text-sm font-extrabold text-[#2e2822]">
            ₹ {product.price.toLocaleString("en-IN")}
          </p>
        </Link>
      ))}
    </div>
  );
}

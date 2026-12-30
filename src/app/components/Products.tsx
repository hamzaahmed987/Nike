import React from 'react'
import { useState, useEffect } from "react";
import { client } from "@/sanity/lib/client";
import Link from "next/link";

type Product = {
  _id: string;
  productName: string;
  imageUrl: string;
  colors?: string[];
  price: number;
};

export default function Products() {
      const [isSidebarOpen, setIsSidebarOpen] = useState(false);
      const [products, setProducts] = useState<Product[]>([]);
      const [error, setError] = useState<string | null>(null); 

      useEffect(() => {
        const fetchProducts = async () => {
          try {
            const query = `  *[_type == "product"]{
              _id,
              productName,
              category,
              price,
              inventory,
              colors,
              status,
              "imageUrl": image.asset->url,
              description
            }`;
            const fetchedProducts = await client.fetch(query);
            setProducts(fetchedProducts); // Update state with fetched products
          } catch (error) {
            console.error("Error fetching products:", error); // Log error for debugging
            setError("Failed to fetch products. Please try again later."); // Update error state
          }
        };
      
        fetchProducts();
      }, []);
      const toggleSidebar = () => {
        setIsSidebarOpen(!isSidebarOpen);
      };
  return (
    <>
    {error? (
      <div className="text-red-500 text-center mt-4">
      {error}
    </div>
    ):
    <main className="w-full p-4 sm:p-6 lg:w-3/4">
    <div className="mb-4 flex items-center justify-between gap-3">
    {!isSidebarOpen && (
    <button
      className="lg:hidden top-4 left-4 z-50 bg-gray-800 text-white p-2 rounded-full"
      onClick={toggleSidebar}
    >
    </button>
  )}
      <h2 className="text-base font-semibold sm:text-xl">Sort By</h2>
      <button className="text-sm text-gray-600 sm:text-base">Hide Filters</button>
    </div>

    <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
      {/* Map through the products array */}
      {products.map((product: Product) => (
        <Link href={`/Products/${product._id}`} key={product._id}>
        <div className="group rounded-2xl bg-white p-3 shadow-[0_12px_32px_-18px_rgba(15,36,34,0.25)] ring-1 ring-[#0f2422]/5 transition hover:-translate-y-1 sm:rounded-3xl sm:p-4">
          <img
            src={product.imageUrl}
            alt={product.productName}
            className="mb-3 aspect-square w-full rounded-xl object-contain transition duration-500 group-hover:scale-105 sm:mb-4"
          />
          <h3 className="line-clamp-2 text-sm font-medium leading-snug sm:text-lg">{product.productName}</h3>
          <p className="mt-0.5 line-clamp-1 text-xs text-gray-500 sm:text-sm">{product.colors}</p>
          <p className="mt-1 text-sm font-medium text-gray-900 sm:text-base">MRP: ₹ {product.price?.toLocaleString("en-IN")}</p>
        </div>
        </Link>
      ))}
    </div>
  </main>
  }
  </>
  )
}

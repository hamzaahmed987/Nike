import Link from "next/link";
import { client } from "@/sanity/lib/client";
import ProductDetailClient, { type DetailProduct } from "../../components/ProductDetailClient";

interface ProductDetailProps {
  params: Promise<{ id: string }>;
}

export default async function ProductDetail({ params }: ProductDetailProps) {
  const { id } = await params;

  const product = await client
    .fetch<DetailProduct | null>(
      `*[_type == "product" && _id == $id][0] {
        _id, productName, category, price, inventory, status, colors, description,
        "imageUrl": image.asset->url
      }`,
      { id },
    )
    .catch(() => null);

  if (!product) {
    return (
      <main className="bg-[#f4f8f7] px-4 py-20 text-center">
        <h1 className="display-type text-3xl text-[#0f2422]">Product not found</h1>
        <p className="mx-auto mt-2 max-w-[42ch] text-sm text-[#5f716e]">
          This product may have sold out or moved. The full collection is still here.
        </p>
        <Link
          href="/Products"
          className="mt-6 inline-block rounded-full bg-[#0f2422] px-7 py-3.5 text-sm font-bold text-white transition hover:bg-[#083f34]"
        >
          Shop everything
        </Link>
      </main>
    );
  }

  return <ProductDetailClient product={product} />;
}

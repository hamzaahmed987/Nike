import Link from "next/link";
import { fetchProduct } from "@/lib/products";
import ProductDetailClient, { type DetailProduct } from "../../components/ProductDetailClient";

interface ProductDetailProps {
  params: Promise<{ id: string }>;
}

export default async function ProductDetail({ params }: ProductDetailProps) {
  const { id } = await params;

  const product = await fetchProduct(id).catch(() => null);

  if (!product) {
    return (
      <main className="bg-[#faf5ec] px-4 py-20 text-center">
        <h1 className="display-type text-3xl text-[#2e2822]">Product not found</h1>
        <p className="mx-auto mt-2 max-w-[42ch] text-sm text-[#6e6455]">
          This product may have sold out or moved. The full collection is still here.
        </p>
        <Link
          href="/Products"
          className="mt-6 inline-block rounded-full bg-[#2e2822] px-7 py-3.5 text-sm font-bold text-white transition hover:bg-[#8a7a5c]"
        >
          Shop everything
        </Link>
      </main>
    );
  }

  return <ProductDetailClient product={product} />;
}

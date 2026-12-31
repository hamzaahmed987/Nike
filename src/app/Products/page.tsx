import ShopGrid from "../components/ShopGrid";

export const metadata = { title: "Shop All — Nike Store" };

export default function ProductsPage() {
  return (
    <ShopGrid
      eyebrow="New & Featured"
      title="Shop everything"
      description="Every shoe and top in the store, with live stock. Search, filter by category and price, and add straight to your bag."
    />
  );
}

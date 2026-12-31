"use client";

import { usePathname } from "next/navigation";
import ShopGrid, { type ShopPreset } from "../components/ShopGrid";

const PAGES: Record<
  string,
  { preset: ShopPreset; eyebrow: string; title: string; description: string; emptyTitle?: string; emptyDescription?: string }
> = {
  "/mens": {
    preset: "mens",
    eyebrow: "Men",
    title: "Men's collection",
    description: "Running, training and everyday shoes plus fitness tops — with live stock on every pair.",
  },
  "/womens": {
    preset: "womens",
    eyebrow: "Women",
    title: "Women's collection",
    description: "Shoes built for her run, her training, her everyday. Live stock on every pair.",
  },
  "/kids": {
    preset: "kids",
    eyebrow: "Kids",
    title: "Kids' collection",
    description: "Small sizes, big energy.",
    emptyTitle: "Kids' drops coming soon",
    emptyDescription:
      "We have no kids' products in stock right now. The full collection is one tap away.",
  },
  "/sale": {
    preset: "sale",
    eyebrow: "Sale",
    title: "Sale",
    description: "Marked-down favourites while stock lasts.",
    emptyTitle: "No sale items right now",
    emptyDescription:
      "Nothing is marked down at the moment. Best sellers and new drops are in the full shop.",
  },
  "/SNKRS": {
    preset: "snkrs",
    eyebrow: "SNKRS",
    title: "Latest drops",
    description: "Just-in shoes, freshest first. When they're gone, they're gone.",
  },
};

export default function Categories() {
  const pathname = usePathname();
  const page = PAGES[pathname] ?? {
    preset: "all" as ShopPreset,
    eyebrow: "Shop",
    title: "Shop everything",
    description: "Every shoe and top in the store, with live stock.",
  };
  return <ShopGrid {...page} />;
}

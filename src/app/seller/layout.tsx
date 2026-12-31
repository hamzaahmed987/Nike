import type { ReactNode } from "react";
import { DM_Sans, Manrope } from "next/font/google";
import { SellerShell } from "./seller-ui";

// Same dashboard type pairing as Vizara/MeraMohalla admin: DM Sans + Manrope.
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-admin-display", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-admin-body", display: "swap" });

export const metadata = { title: "Seller Centre — Nike Store", robots: { index: false } };

export default function SellerLayout({ children }: { children: ReactNode }) {
  return (
    <div className={`${dmSans.variable} ${manrope.variable}`}>
      <SellerShell>{children}</SellerShell>
    </div>
  );
}

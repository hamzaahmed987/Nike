import type { ReactNode } from "react";
import { DM_Sans, Manrope } from "next/font/google";
import { redirect } from "next/navigation";
import { isAdmin } from "../../../lib/admin/auth";
import { AdminShell } from "../admin-ui";

// Same admin type pairing as Vizara: DM Sans display, Manrope body.
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-admin-display", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-admin-body", display: "swap" });

export const metadata = { title: "Admin Panel — Nike Store", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function AdminLayout({ children }: { children: ReactNode }) {
  if (!(await isAdmin())) redirect("/admin-panel/login");
  return (
    <div className={`${dmSans.variable} ${manrope.variable}`}>
      <AdminShell>{children}</AdminShell>
    </div>
  );
}

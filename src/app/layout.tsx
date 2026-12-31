import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";
import Header from "../app/components/Header";
import Footer from "../app/components/Footer";
import { CartProvider } from "../app/components/CartContext";
import { WishListProvider } from "../app/components/WishList";

// Nike.com-inspired: one clean sans (Archivo) for display and body,
// cream palette on top. Variable names kept stable across the codebase.
const bricolage = Archivo({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-bricolage",
  display: "swap",
});

const figtree = Archivo({
  subsets: ["latin"],
  variable: "--font-figtree",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nike Store — Just Do It",
  description:
    "Shop the latest Nike shoes, clothing and collections. Air Max, Jordan, running essentials and more.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${bricolage.variable} ${figtree.variable}`}>
      <head>
        <link rel="shortcut icon" href="/assets/Nike.png" type="image/x-icon" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </head>
      <body>
        <CartProvider>
        <WishListProvider>
          <Header />
          {children}
          <Footer />
          </WishListProvider>
        </CartProvider>
      </body>
    </html>
  );
}

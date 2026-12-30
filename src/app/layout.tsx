import type { Metadata } from "next";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import "./globals.css";
import Header from "../app/components/Header";
import Footer from "../app/components/Footer";
import { CartProvider } from "../app/components/CartContext";
import { WishListProvider } from "../app/components/WishList";

// Same type pairing as vizara.najam.pk: Bricolage Grotesque for display
// headings, Figtree for body text.
const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

const figtree = Figtree({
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

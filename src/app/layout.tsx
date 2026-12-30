import type { Metadata } from "next";
import "./globals.css";
import Header from "../app/components/Header";
import Footer from "../app/components/Footer";
import { CartProvider } from "../app/components/CartContext";
import { WishListProvider } from "../app/components/WishList";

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
    <html lang="en">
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

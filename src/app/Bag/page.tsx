"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, Minus, Plus, ShoppingBag, Trash2, Truck } from "lucide-react";
import Recommendation from "../components/Recommendation";
import { useCart } from "../components/CartContext";
import { useWishList } from "../components/WishList";

const FREE_DELIVERY_MIN = 10000;
const DELIVERY_FEE = 499;

export default function Bag() {
  const { cart, removeFromCart, updateCartItemQuantity, addToCart } = useCart();
  const { wishList, removeFromWishList } = useWishList();
  const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);
  const delivery = cart.length === 0 || subtotal >= FREE_DELIVERY_MIN ? 0 : DELIVERY_FEE;
  const awayFromFree = FREE_DELIVERY_MIN - subtotal;

  return (
    <main className="bg-[#f4f1ea]">
      <div className="mx-auto max-w-[1180px] px-4 py-8 sm:px-6 lg:py-10">
        <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#556b2f]">Your Bag</p>
        <h1 className="display-type mt-1 text-3xl text-[#171512] sm:text-4xl">
          {cart.length === 0 ? "Your bag is empty" : "Review your bag"}
        </h1>

        {cart.length === 0 ? (
          <div className="mt-8 rounded-[2rem] bg-white px-6 py-14 text-center shadow-[0_12px_32px_-18px_rgba(23,21,18,0.25)] ring-1 ring-[#171512]/5">
            <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-[#ece7da] text-[#171512]">
              <ShoppingBag className="h-7 w-7" aria-hidden />
            </span>
            <p className="display-type mt-4 text-2xl text-[#171512]">Nothing here yet</p>
            <p className="mx-auto mt-1.5 max-w-[42ch] text-sm text-[#6f6a5e]">
              Your bag is saved on this device, so what you add will still be here when you come back.
            </p>
            <Link
              href="/Products"
              className="mt-6 inline-block rounded-[3px] bg-[#171512] px-7 py-3.5 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#556b2f]"
            >
              Start shopping
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid gap-4 lg:grid-cols-[1fr_360px]">
            <section className="rounded-[2rem] bg-white p-5 shadow-[0_12px_32px_-18px_rgba(23,21,18,0.25)] ring-1 ring-[#171512]/5 sm:p-6" aria-label="Bag items">
              <div className="mb-5 flex items-start gap-3 rounded-2xl bg-[#ece7da] px-4 py-3.5 text-sm text-[#171512]">
                <Truck className="mt-0.5 h-4.5 w-4.5 shrink-0" aria-hidden />
                {delivery === 0 ? (
                  <p><strong>Free delivery unlocked.</strong> Your order ships free.</p>
                ) : (
                  <p>
                    Add <strong>₹ {awayFromFree.toLocaleString("en-IN")}</strong> more for free
                    delivery (free over ₹ {FREE_DELIVERY_MIN.toLocaleString("en-IN")}).
                  </p>
                )}
              </div>
              <ul className="divide-y divide-[#171512]/5">
                {cart.map((item) => (
                  <li key={item.id + item.name} className="flex gap-4 py-4 first:pt-0 last:pb-0">
                    {item.imageUrl && (
                      <Image
                        src={item.imageUrl}
                        alt={item.name}
                        width={112}
                        height={112}
                        className="h-24 w-24 shrink-0 rounded-2xl bg-[#efe9db] object-cover sm:h-28 sm:w-28"
                      />
                    )}
                    <div className="min-w-0 flex-1">
                      <h3 className="font-bold leading-snug text-[#171512]">{item.name}</h3>
                      <p className="mt-0.5 text-sm text-[#6f6a5e]">
                        ₹ {item.price.toLocaleString("en-IN")} each
                      </p>
                      <div className="mt-3 flex flex-wrap items-center gap-3">
                        <div className="flex items-center rounded-full ring-1 ring-[#171512]/15">
                          <button
                            type="button"
                            aria-label="Decrease quantity"
                            onClick={() => updateCartItemQuantity(item.id, item.quantity - 1)}
                            disabled={item.quantity <= 1}
                            className="grid h-9 w-9 place-items-center rounded-l-full transition hover:bg-[#efe9db] disabled:opacity-40"
                          >
                            <Minus className="h-4 w-4" />
                          </button>
                          <span className="w-7 text-center text-sm font-extrabold">{item.quantity}</span>
                          <button
                            type="button"
                            aria-label="Increase quantity"
                            onClick={() => updateCartItemQuantity(item.id, item.quantity + 1)}
                            className="grid h-9 w-9 place-items-center rounded-r-full transition hover:bg-[#efe9db]"
                          >
                            <Plus className="h-4 w-4" />
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.id)}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#b3261e] hover:underline"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden /> Remove
                        </button>
                      </div>
                    </div>
                    <p className="shrink-0 font-extrabold text-[#171512]">
                      ₹ {(item.price * item.quantity).toLocaleString("en-IN")}
                    </p>
                  </li>
                ))}
              </ul>
            </section>

            <aside className="h-fit rounded-[2rem] bg-white p-6 shadow-[0_12px_32px_-18px_rgba(23,21,18,0.25)] ring-1 ring-[#171512]/5" aria-label="Order summary">
              <h2 className="display-type text-xl text-[#171512]">Summary</h2>
              <dl className="mt-4 space-y-2.5 text-sm">
                <div className="flex justify-between">
                  <dt className="text-[#6f6a5e]">Subtotal</dt>
                  <dd className="font-semibold">₹ {subtotal.toLocaleString("en-IN")}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#6f6a5e]">Delivery</dt>
                  <dd className="font-semibold">{delivery === 0 ? "Free" : `₹ ${delivery.toLocaleString("en-IN")}`}</dd>
                </div>
              </dl>
              <div className="mt-4 flex justify-between border-t border-[#171512]/10 pt-4 text-lg font-extrabold text-[#171512]">
                <span>Total</span>
                <span>₹ {(subtotal + delivery).toLocaleString("en-IN")}</span>
              </div>
              <Link
                href="/CheckOut"
                className="btn-shine mt-5 block rounded-[3px] bg-[#171512] py-3.5 text-center font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#556b2f]"
              >
                Checkout
              </Link>
              <Link href="/Products" className="mt-3 block text-center text-sm font-bold text-[#556b2f] hover:underline">
                Continue shopping
              </Link>
            </aside>
          </div>
        )}

        {wishList.length > 0 && (
          <section className="mt-10">
            <h2 className="display-type flex items-center gap-2 text-2xl text-[#171512]">
              <Heart className="h-6 w-6 fill-[#d64545] text-[#d64545]" aria-hidden /> Favourites
            </h2>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              {wishList.map((item) => (
                <article key={item.id} className="rounded-3xl bg-white p-3 ring-1 ring-[#171512]/5">
                  <Link href={`/Products/${item.id}`}>
                    {item.imageUrl && (
                      <Image
                        src={item.imageUrl}
                        alt={item.name}
                        width={400}
                        height={400}
                        className="aspect-square w-full rounded-2xl bg-[#efe9db] object-cover"
                      />
                    )}
                    <h3 className="mt-3 line-clamp-2 text-sm font-bold text-[#171512]">{item.name}</h3>
                  </Link>
                  <p className="mt-1 text-sm font-extrabold">₹ {item.price.toLocaleString("en-IN")}</p>
                  <div className="mt-3 flex gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        addToCart({ ...item, quantity: 1 });
                        removeFromWishList(item.id);
                      }}
                      className="flex-1 rounded-[3px] bg-[#171512] py-2.5 text-[13px] font-bold text-white transition hover:bg-[#556b2f]"
                    >
                      Move to Bag
                    </button>
                    <button
                      type="button"
                      aria-label={`Remove ${item.name} from favourites`}
                      onClick={() => removeFromWishList(item.id)}
                      className="grid w-10 place-items-center rounded-full ring-1 ring-[#171512]/15 transition hover:bg-[#fdecec]"
                    >
                      <Trash2 className="h-4 w-4 text-[#b3261e]" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        <section className="mt-12">
          <h2 className="display-type text-2xl text-[#171512]">You may also like</h2>
          <Recommendation />
        </section>
      </div>
    </main>
  );
}

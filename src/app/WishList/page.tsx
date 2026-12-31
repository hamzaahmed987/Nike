"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingBag, Trash2 } from "lucide-react";
import { useCart } from "../components/CartContext";
import { useWishList } from "../components/WishList";

export default function WishListPage() {
  const { wishList, removeFromWishList, clearWishList } = useWishList();
  const { addToCart } = useCart();

  return (
    <main className="bg-[#f4f8f7]">
      <div className="mx-auto max-w-[1180px] px-4 py-8 sm:px-6 lg:py-10">
        <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#0b5a49]">Favourites</p>
        <div className="mt-1 flex flex-wrap items-end justify-between gap-3">
          <h1 className="display-type text-3xl text-[#0f2422] sm:text-4xl">My wishlist</h1>
          {wishList.length > 0 && (
            <button
              type="button"
              onClick={clearWishList}
              className="rounded-full bg-white px-4 py-2.5 text-sm font-bold text-[#b3261e] shadow-sm ring-1 ring-[#0f2422]/10 transition hover:bg-[#fdecec]"
            >
              Clear wishlist
            </button>
          )}
        </div>
        <p className="mt-1.5 text-sm text-[#5f716e]">
          Saved on this device — your favourites stay here between visits.
        </p>

        {wishList.length === 0 ? (
          <div className="mt-8 rounded-[2rem] bg-white px-6 py-14 text-center shadow-[0_12px_32px_-18px_rgba(15,36,34,0.25)] ring-1 ring-[#0f2422]/5">
            <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-[#fdecec] text-[#d64545]">
              <Heart className="h-7 w-7" aria-hidden />
            </span>
            <p className="display-type mt-4 text-2xl text-[#0f2422]">No favourites yet</p>
            <p className="mx-auto mt-1.5 max-w-[42ch] text-sm text-[#5f716e]">
              Tap the heart on any product and it will wait for you here.
            </p>
            <Link
              href="/Products"
              className="mt-6 inline-block rounded-full bg-[#0f2422] px-7 py-3.5 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#083f34]"
            >
              Find something to love
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {wishList.map((item) => (
              <article
                key={item.id}
                className="group rounded-3xl bg-white p-3 shadow-[0_12px_32px_-18px_rgba(15,36,34,0.25)] ring-1 ring-[#0f2422]/5 transition hover:-translate-y-1"
              >
                <Link href={`/Products/${item.id}`}>
                  {item.imageUrl && (
                    <Image
                      src={item.imageUrl}
                      alt={item.name}
                      width={480}
                      height={480}
                      className="aspect-square w-full rounded-2xl bg-[#eef5f1] object-cover transition duration-500 group-hover:scale-105"
                    />
                  )}
                  <h3 className="mt-3 line-clamp-2 text-sm font-bold text-[#0f2422]">{item.name}</h3>
                </Link>
                <p className="mt-1 text-sm font-extrabold text-[#0f2422]">
                  ₹ {item.price.toLocaleString("en-IN")}
                </p>
                <div className="mt-3 flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      addToCart({ ...item, quantity: 1 });
                      removeFromWishList(item.id);
                    }}
                    className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#0f2422] py-2.5 text-[13px] font-bold text-white transition hover:bg-[#083f34]"
                  >
                    <ShoppingBag className="h-4 w-4" aria-hidden /> Move to Bag
                  </button>
                  <button
                    type="button"
                    aria-label={`Remove ${item.name} from wishlist`}
                    onClick={() => removeFromWishList(item.id)}
                    className="grid w-10 place-items-center rounded-full ring-1 ring-[#0f2422]/15 transition hover:bg-[#fdecec]"
                  >
                    <Trash2 className="h-4 w-4 text-[#b3261e]" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

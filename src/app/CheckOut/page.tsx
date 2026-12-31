"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, Lock, ShoppingBag } from "lucide-react";
import { useCart } from "../components/CartContext";
import { memberAccessToken, signedInMember } from "@/lib/member";

const FREE_DELIVERY_MIN = 10000;
const DELIVERY_FEE = 499;

type FormData = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
};

const FIELDS: Array<{
  name: keyof FormData;
  label: string;
  type?: string;
  placeholder: string;
  autoComplete: string;
  half?: boolean;
}> = [
  { name: "firstName", label: "First name", placeholder: "Hamza", autoComplete: "given-name", half: true },
  { name: "lastName", label: "Last name", placeholder: "Ahmed", autoComplete: "family-name", half: true },
  { name: "email", label: "Email", type: "email", placeholder: "you@example.com", autoComplete: "email" },
  { name: "phone", label: "Phone", type: "tel", placeholder: "+92 3xx xxxxxxx", autoComplete: "tel" },
  { name: "address", label: "Delivery address", placeholder: "House, street, area", autoComplete: "street-address" },
  { name: "city", label: "City", placeholder: "Karachi", autoComplete: "address-level2" },
];

export default function CheckOut() {
  const { cart, clearCart } = useCart();
  const router = useRouter();
  const [formData, setFormData] = useState<FormData>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [placing, setPlacing] = useState(false);
  const [orderId, setOrderId] = useState<string | null>(null);
  const [memberChecked, setMemberChecked] = useState(false);
  const [isMember, setIsMember] = useState(false);

  const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);
  const delivery = cart.length === 0 || subtotal >= FREE_DELIVERY_MIN ? 0 : DELIVERY_FEE;
  const total = subtotal + delivery;

  useEffect(() => {
    const member = signedInMember();
    setIsMember(Boolean(member));
    setMemberChecked(true);
    if (member) {
      setFormData((prev) => ({
        ...prev,
        firstName: prev.firstName || member.firstName,
        lastName: prev.lastName || member.lastName,
        email: prev.email || member.email,
      }));
    }
  }, []);

  function validate(): boolean {
    const next: Partial<Record<keyof FormData, string>> = {};
    if (!formData.firstName.trim()) next.firstName = "First name is required.";
    if (!formData.lastName.trim()) next.lastName = "Last name is required.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim()))
      next.email = "Enter a valid email — your order updates go here.";
    if (formData.phone.replace(/\D/g, "").length < 10)
      next.phone = "Enter a valid phone number.";
    if (!formData.address.trim()) next.address = "Delivery address is required.";
    if (!formData.city.trim()) next.city = "City is required.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (cart.length === 0 || placing) return;
    if (!validate()) return;
    setPlacing(true);

    const generatedOrderId = `ORD-${Math.floor(100000 + Math.random() * 900000)}`;
    try {
      await fetch("/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(memberAccessToken()
            ? { Authorization: `Bearer ${memberAccessToken()}` }
            : {}),
        },
        body: JSON.stringify({
          orderId: generatedOrderId,
          customer: {
            firstName: formData.firstName.trim(),
            lastName: formData.lastName.trim(),
            email: formData.email.trim(),
            phone: formData.phone.trim(),
            address: `${formData.address.trim()}, ${formData.city.trim()}`,
          },
          items: cart.map((item) => ({
            id: item.id,
            name: item.name,
            price: item.price,
            quantity: item.quantity,
          })),
        }),
      });
    } catch {
      // Order confirmation still shows; the store can follow up by email.
    }
    sessionStorage.setItem(
      "orderDetails",
      JSON.stringify({ formData, cart, orderId: generatedOrderId }),
    );
    setOrderId(generatedOrderId);
    clearCart();
    setPlacing(false);
  }

  if (orderId) {
    return (
      <main className="bg-[#f4f1ea]">
        <div className="mx-auto max-w-[640px] px-4 py-14 text-center sm:py-20">
          <span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-[#ece7da] text-[#556b2f]">
            <CheckCircle2 className="h-10 w-10" aria-hidden />
          </span>
          <h1 className="display-type mt-5 text-3xl text-[#171512] sm:text-4xl">Order placed</h1>
          <p className="mx-auto mt-2 max-w-[46ch] text-sm leading-relaxed text-[#6f6a5e]">
            Thank you, {formData.firstName}. Your order{" "}
            <strong className="text-[#171512]">{orderId}</strong> is confirmed. We will contact
            you at {formData.email} with delivery details.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => router.push(`/Order-Tracking/${orderId}`)}
              className="rounded-[3px] bg-[#171512] px-7 py-3.5 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#556b2f]"
            >
              Track my order
            </button>
            <Link
              href="/Products"
              className="rounded-full bg-white px-7 py-3.5 text-sm font-bold text-[#171512] shadow-sm ring-1 ring-[#171512]/10 transition hover:-translate-y-0.5"
            >
              Continue shopping
            </Link>
          </div>
        </div>
      </main>
    );
  }

  // Browsing is free, but buying needs an account.
  if (memberChecked && !isMember) {
    return (
      <main className="bg-[#f4f1ea]">
        <div className="mx-auto max-w-[640px] px-4 py-14 text-center sm:py-20">
          <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-[#ece7da] text-[#171512]">
            <Lock className="h-7 w-7" aria-hidden />
          </span>
          <h1 className="display-type mt-4 text-3xl text-[#171512]">Join to complete your order</h1>
          <p className="mx-auto mt-1.5 max-w-[46ch] text-sm text-[#6f6a5e]">
            Browsing and prices are free for everyone. To buy, create a free
            account — it takes a minute, your bag stays saved, and you can
            track your order from your account.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              href="/JoinUs?next=/CheckOut"
              className="rounded-[3px] bg-[#171512] px-7 py-3.5 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#556b2f]"
            >
              Join Us — it&apos;s free
            </Link>
            <Link
              href="/JoinUs?mode=signin&next=/CheckOut"
              className="rounded-full bg-white px-7 py-3.5 text-sm font-bold text-[#171512] ring-1 ring-[#171512]/10 transition hover:bg-[#efe9db]"
            >
              I already have an account
            </Link>
          </div>
          <Link href="/Products" className="mt-5 inline-block text-sm font-bold text-[#556b2f] hover:underline">
            Keep browsing instead
          </Link>
        </div>
      </main>
    );
  }

  if (cart.length === 0) {
    return (
      <main className="bg-[#f4f1ea]">
        <div className="mx-auto max-w-[640px] px-4 py-14 text-center sm:py-20">
          <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-[#ece7da] text-[#171512]">
            <ShoppingBag className="h-7 w-7" aria-hidden />
          </span>
          <h1 className="display-type mt-4 text-3xl text-[#171512]">Nothing to check out</h1>
          <p className="mx-auto mt-1.5 max-w-[42ch] text-sm text-[#6f6a5e]">
            Your bag is empty. Add something you love first.
          </p>
          <Link
            href="/Products"
            className="mt-6 inline-block rounded-[3px] bg-[#171512] px-7 py-3.5 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#556b2f]"
          >
            Shop everything
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="bg-[#f4f1ea]">
      <div className="mx-auto max-w-[1180px] px-4 py-8 sm:px-6 lg:py-10">
        <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#556b2f]">Checkout</p>
        <h1 className="display-type mt-1 text-3xl text-[#171512] sm:text-4xl">Where should it go?</h1>
        <p className="mt-1.5 text-sm text-[#6f6a5e]">
          Delivery details only — pay when your order arrives.
        </p>

        <div className="mt-8 grid gap-4 lg:grid-cols-[1fr_380px]">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-[2rem] bg-white p-5 shadow-[0_12px_32px_-18px_rgba(23,21,18,0.25)] ring-1 ring-[#171512]/5 sm:p-7"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              {FIELDS.map((field) => (
                <div key={field.name} className={field.half ? "" : "sm:col-span-2"}>
                  <label htmlFor={`checkout-${field.name}`} className="text-sm font-bold text-[#171512]">
                    {field.label}
                  </label>
                  <input
                    id={`checkout-${field.name}`}
                    name={field.name}
                    type={field.type ?? "text"}
                    autoComplete={field.autoComplete}
                    placeholder={field.placeholder}
                    value={formData[field.name]}
                    onChange={(e) => {
                      setFormData({ ...formData, [field.name]: e.target.value });
                      setErrors({ ...errors, [field.name]: undefined });
                    }}
                    aria-invalid={Boolean(errors[field.name])}
                    className={`mt-1.5 w-full rounded-full border-[1.5px] bg-white px-4.5 py-3 text-[15px] outline-none transition placeholder:text-[#a39a86] focus:ring-4 ${
                      errors[field.name]
                        ? "border-[#d64545] focus:border-[#d64545] focus:ring-[#d64545]/15"
                        : "border-[#171512]/15 focus:border-[#556b2f] focus:ring-[#556b2f]/15"
                    }`}
                  />
                  {errors[field.name] && (
                    <p role="alert" className="mt-1.5 text-[13px] font-semibold text-[#b3261e]">
                      {errors[field.name]}
                    </p>
                  )}
                </div>
              ))}
            </div>

            <button
              type="submit"
              disabled={placing}
              className="btn-shine mt-7 flex w-full items-center justify-center gap-2 rounded-[3px] bg-[#171512] py-4 font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#556b2f] active:scale-[0.99] disabled:opacity-60"
            >
              <Lock className="h-4.5 w-4.5" aria-hidden />
              {placing ? "Placing your order…" : `Place order · ₹ ${total.toLocaleString("en-IN")}`}
            </button>
            <p className="mt-3 text-center text-xs text-[#6f6a5e]">
              Cash on delivery. Free returns within 30 days.
            </p>
          </form>

          <aside className="h-fit rounded-[2rem] bg-white p-6 shadow-[0_12px_32px_-18px_rgba(23,21,18,0.25)] ring-1 ring-[#171512]/5" aria-label="Order summary">
            <h2 className="display-type text-xl text-[#171512]">Order summary</h2>
            <ul className="mt-4 space-y-3.5">
              {cart.map((item) => (
                <li key={item.id + item.name} className="flex items-center gap-3">
                  {item.imageUrl && (
                    <Image
                      src={item.imageUrl}
                      alt=""
                      width={56}
                      height={56}
                      className="h-14 w-14 shrink-0 rounded-2xl bg-[#efe9db] object-cover"
                    />
                  )}
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-bold text-[#171512]">{item.name}</span>
                    <span className="text-xs text-[#6f6a5e]">Qty {item.quantity}</span>
                  </span>
                  <span className="shrink-0 text-sm font-extrabold">
                    ₹ {(item.price * item.quantity).toLocaleString("en-IN")}
                  </span>
                </li>
              ))}
            </ul>
            <dl className="mt-5 space-y-2 border-t border-[#171512]/10 pt-4 text-sm">
              <div className="flex justify-between">
                <dt className="text-[#6f6a5e]">Subtotal</dt>
                <dd className="font-semibold">₹ {subtotal.toLocaleString("en-IN")}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#6f6a5e]">Delivery</dt>
                <dd className="font-semibold">
                  {delivery === 0 ? "Free" : `₹ ${delivery.toLocaleString("en-IN")}`}
                </dd>
              </div>
              <div className="flex justify-between pt-1 text-lg font-extrabold text-[#171512]">
                <dt>Total</dt>
                <dd>₹ {total.toLocaleString("en-IN")}</dd>
              </div>
            </dl>
            {delivery > 0 && (
              <p className="mt-3 rounded-2xl bg-[#ece7da] px-3.5 py-2.5 text-[13px] font-semibold text-[#171512]">
                Add ₹ {(FREE_DELIVERY_MIN - subtotal).toLocaleString("en-IN")} more for free delivery.
              </p>
            )}
          </aside>
        </div>
      </div>
    </main>
  );
}

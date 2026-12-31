"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { CheckCircle2, Eye, EyeOff } from "lucide-react";
import AuthShell, { authInputClass } from "./AuthShell";
import { joinMember, type MemberRole } from "@/lib/member";
import RoleTabs from "./RoleTabs";

export default function JoinForm({ onSwitch, next }: { onSwitch?: () => void; next?: string }) {
  const router = useRouter();
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    country: "Pakistan",
    gender: "",
    emails: true,
    shopName: "",
  });
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const [role, setRole] = useState<MemberRole>("buyer");

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    if (!form.firstName.trim() || !form.lastName.trim()) {
      setError("Please add your first and last name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError("Enter a valid email address.");
      return;
    }
    if (role === "seller" && !form.shopName.trim()) {
      setError("Sellers need a shop name — it shows on your products.");
      return;
    }
    if (form.password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }
    try {
      await joinMember({
        firstName: form.firstName.trim(),
        lastName: form.lastName.trim(),
        email: form.email.trim(),
        password: form.password,
        country: form.country,
        role,
        shopName: role === "seller" ? form.shopName.trim() : undefined,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not create your account.");
      return;
    }
    setDone(true);
    setTimeout(() => router.push(next && next.startsWith("/") ? next : role === "seller" ? "/seller" : "/Products"), 1400);
  }

  if (done) {
    return (
      <AuthShell eyebrow="Join Us" title="You're in" description="Your member profile is saved on this device.">
        <div className="mt-8 text-center">
          <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-[#ece7da] text-[#556b2f]">
            <CheckCircle2 className="h-8 w-8" aria-hidden />
          </span>
          <p className="mt-4 font-bold text-[#171512]">
            Welcome, {form.firstName}. Taking you to the shop…
          </p>
        </div>
      </AuthShell>
    );
  }

  const field = (
    name: "firstName" | "lastName" | "email",
    label: string,
    placeholder: string,
    type = "text",
    autoComplete = "off",
  ) => (
    <div>
      <label htmlFor={`join-${name}`} className="text-sm font-bold text-[#171512]">{label}</label>
      <input
        id={`join-${name}`}
        type={type}
        autoComplete={autoComplete}
        placeholder={placeholder}
        value={form[name]}
        onChange={(e) => setForm({ ...form, [name]: e.target.value })}
        required
        className={authInputClass}
      />
    </div>
  );

  return (
    <AuthShell
      eyebrow="Join Us"
      title="Become a member"
      description="First access to drops, faster checkout, and favourites that stay saved."
    >
      <div className="mt-7">
        <RoleTabs role={role} onChange={setRole} />
      </div>
      <form onSubmit={submit} className="mt-5">
        <div className="grid gap-4 sm:grid-cols-2">
          {field("firstName", "First name", "Hamza", "text", "given-name")}
          {field("lastName", "Last name", "Ahmed", "text", "family-name")}
        </div>
        <div className="mt-4">{field("email", "Email", "Enter your email address", "email", "email")}</div>
        {role === "seller" && (
          <div className="mt-4">
            <label htmlFor="join-shop" className="text-sm font-bold text-[#171512]">Shop name</label>
            <input
              id="join-shop"
              placeholder="e.g. Hamza Sports"
              value={form.shopName}
              onChange={(e) => setForm({ ...form, shopName: e.target.value })}
              className={authInputClass}
            />
            <p className="mt-1.5 text-xs text-[#6f6a5e]">Shown on every product you list, like a marketplace seller.</p>
          </div>
        )}

        <label htmlFor="join-password" className="mt-4 block text-sm font-bold text-[#171512]">
          Password
        </label>
        <div className="relative">
          <input
            id="join-password"
            type={show ? "text" : "password"}
            autoComplete="new-password"
            placeholder="Create a password (8+ characters)"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            required
            className={`${authInputClass} pr-12`}
          />
          <button
            type="button"
            onClick={() => setShow(!show)}
            aria-label={show ? "Hide password" : "Show password"}
            className="absolute right-2 top-1/2 grid h-9 w-9 -translate-y-1/3 place-items-center rounded-full bg-[#ece7da] text-[#171512]"
          >
            {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>

        <label htmlFor="join-country" className="mt-4 block text-sm font-bold text-[#171512]">
          Country / Region
        </label>
        <select
          id="join-country"
          value={form.country}
          onChange={(e) => setForm({ ...form, country: e.target.value })}
          className={authInputClass}
        >
          {["Pakistan", "India", "UAE", "USA", "Canada", "UK"].map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>

        <div className="mt-4 grid grid-cols-2 gap-2" role="group" aria-label="Gender (optional)">
          {["Male", "Female"].map((g) => (
            <button
              key={g}
              type="button"
              aria-pressed={form.gender === g}
              onClick={() => setForm({ ...form, gender: form.gender === g ? "" : g })}
              className={`rounded-full py-3 text-sm font-bold transition ${
                form.gender === g
                  ? "bg-[#171512] text-white"
                  : "bg-white text-[#171512] ring-1 ring-[#171512]/15 hover:ring-[#556b2f]"
              }`}
            >
              {g}
            </button>
          ))}
        </div>

        <label className="mt-5 flex cursor-pointer items-start gap-2.5 text-sm text-[#4a463c]">
          <input
            type="checkbox"
            checked={form.emails}
            onChange={(e) => setForm({ ...form, emails: e.target.checked })}
            className="mt-0.5 h-4 w-4 accent-[#556b2f]"
          />
          Email me about new drops, offers and member benefits.
        </label>

        {error && (
          <p role="alert" className="mt-4 rounded-2xl bg-[#fdecec] px-4 py-3 text-sm font-semibold text-[#b3261e]">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="btn-shine mt-6 w-full rounded-[3px] bg-[#171512] py-3.5 font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#556b2f] active:scale-[0.99]"
        >
          {role === "seller" ? "Create seller account" : "Join Us"}
        </button>
        <p className="mt-5 text-center text-sm text-[#6f6a5e]">
          Already a member?{" "}
          <button type="button" onClick={onSwitch} className="font-bold text-[#556b2f] hover:underline">
            Sign In
          </button>
        </p>
      </form>
    </AuthShell>
  );
}

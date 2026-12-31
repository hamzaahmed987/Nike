"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Eye, EyeOff, Lock, Mail } from "lucide-react";
import AuthShell, { authInputClass } from "./AuthShell";
import { signInMemberAsync, signedInMember, signOutMember, type MemberRole } from "@/lib/member";
import RoleTabs from "./RoleTabs";

export default function SignInForm({ onSwitch, next }: { onSwitch?: () => void; next?: string }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  const [current, setCurrent] = useState<string | null>(null);
  const [role, setRole] = useState<MemberRole>("buyer");

  useEffect(() => {
    const member = signedInMember();
    if (member) setCurrent(`${member.firstName} ${member.lastName}`);
  }, []);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    try {
      const member = await signInMemberAsync(email, password);
      if ((member.role ?? "buyer") !== role) {
        setError(
          role === "seller"
            ? "This is a buyer account. Switch to I'm a Buyer, or create a seller account."
            : "This is a seller account. Switch to I'm a Seller to open Seller Centre.",
        );
        return;
      }
      router.push(next && next.startsWith("/") ? next : role === "seller" ? "/seller" : "/Products");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Sign in failed. Try again.");
    }
  }

  if (current) {
    return (
      <AuthShell
        eyebrow="Sign In"
        title={`Welcome back, ${current.split(" ")[0]}`}
        description="You are already signed in on this device."
      >
        <div className="mt-7 space-y-3">
          <Link
            href="/Products"
            className="block rounded-[3px] bg-[#171512] py-3.5 text-center font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#556b2f]"
          >
            Continue shopping
          </Link>
          <Link
            href="/WishList"
            className="block rounded-full bg-white py-3.5 text-center font-bold text-[#171512] ring-1 ring-[#171512]/15 transition hover:bg-[#efe9db]"
          >
            My favourites
          </Link>
          <button
            type="button"
            onClick={() => {
              signOutMember();
              setCurrent(null);
            }}
            className="w-full py-2 text-sm font-bold text-[#b3261e] hover:underline"
          >
            Sign out
          </button>
        </div>
      </AuthShell>
    );
  }

  return (
    <AuthShell
      eyebrow="Sign In"
      title="Welcome back"
      description="Sign in with the email you joined with on this device."
    >
      <div className="mt-7">
        <RoleTabs role={role} onChange={setRole} />
      </div>
      <form onSubmit={submit} className="mt-5">
        <label htmlFor="signin-email" className="text-sm font-bold text-[#171512]">Email</label>
        <div className="relative">
          <Mail className="pointer-events-none absolute left-5 top-1/2 h-[18px] w-[18px] -translate-y-1/3 text-[#556b2f]" aria-hidden />
          <input
            id="signin-email"
            type="email"
            autoComplete="email"
            placeholder="Enter your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className={`${authInputClass} pl-12`}
          />
        </div>
        <label htmlFor="signin-password" className="mt-4 block text-sm font-bold text-[#171512]">
          Password
        </label>
        <div className="relative">
          <Lock className="pointer-events-none absolute left-5 top-1/2 z-10 h-[18px] w-[18px] -translate-y-1/3 text-[#556b2f]" aria-hidden />
          <input
            id="signin-password"
            type={show ? "text" : "password"}
            autoComplete="current-password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className={`${authInputClass} pl-12 pr-12`}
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

        {error && (
          <p role="alert" className="mt-4 rounded-2xl bg-[#fdecec] px-4 py-3 text-sm font-semibold text-[#b3261e]">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="btn-shine mt-6 w-full rounded-[3px] bg-[#171512] py-3.5 font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#556b2f] active:scale-[0.99]"
        >
          {role === "seller" ? "Open Seller Centre" : "Sign In"}
        </button>
        <p className="mt-5 text-center text-sm text-[#6f6a5e]">
          Not a member?{" "}
          <button type="button" onClick={onSwitch} className="font-bold text-[#556b2f] hover:underline">
            Create account
          </button>
        </p>
      </form>
    </AuthShell>
  );
}

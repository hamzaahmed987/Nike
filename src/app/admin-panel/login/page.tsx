"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Lock } from "lucide-react";

export default function AdminLogin() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError("");
    const response = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    const data = await response.json().catch(() => ({}));
    setBusy(false);
    if (response.ok) {
      router.push("/admin-panel");
      router.refresh();
    } else {
      setError(data.error ?? "Sign in failed. Try again.");
    }
  }

  return (
    <div className="fixed inset-0 z-50 grid overflow-y-auto bg-[#faf5ec] lg:grid-cols-2">
      <div className="relative hidden overflow-hidden bg-[#2e2822] p-10 text-white lg:flex lg:flex-col lg:justify-between">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[#e8dcc3]/20 blur-[90px]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[#e8a23a]/20 blur-[90px]"
        />
        <p className="relative text-xs font-extrabold uppercase tracking-[0.2em] text-[#e8dcc3]">
          Nike Store
        </p>
        <div className="relative">
          <h1 className="text-5xl font-extrabold leading-[1.05] tracking-tight">
            Your store,
            <br />
            clearly handled.
          </h1>
          <p className="mt-4 max-w-[42ch] text-white/75">
            Sales, orders, customers and stock — one clean dashboard, updated
            the moment someone buys.
          </p>
        </div>
        <p className="relative text-sm text-white/60">Admin access only.</p>
      </div>

      <div className="flex items-center justify-center px-4 py-10">
        <form onSubmit={submit} className="w-full max-w-sm">
          <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#8a7a5c]">
            Admin Panel
          </p>
          <h2 className="mt-1 text-3xl font-extrabold tracking-tight text-[#2e2822]">
            Welcome back
          </h2>
          <p className="mt-1.5 text-sm text-[#8a8172]">
            Enter the admin password to open the dashboard.
          </p>

          <label className="mt-7 block text-sm font-bold text-[#2e2822]" htmlFor="admin-password">
            Password
          </label>
          <div className="mt-2 flex items-center gap-2 rounded-full border-[1.5px] border-[#2e2822]/15 bg-white py-1.5 pl-4 pr-1.5 shadow-sm transition focus-within:border-[#8a7a5c] focus-within:ring-4 focus-within:ring-[#8a7a5c]/15">
            <Lock className="h-4 w-4 shrink-0 text-[#8a8172]" aria-hidden />
            <input
              id="admin-password"
              type={show ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Admin password"
              autoComplete="current-password"
              required
              className="min-w-0 flex-1 bg-transparent text-[15px] outline-none placeholder:text-[#b3a98f]"
            />
            <button
              type="button"
              onClick={() => setShow(!show)}
              aria-label={show ? "Hide password" : "Show password"}
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#f3ecdd] text-[#2e2822]"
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
            disabled={busy}
            className="mt-6 w-full rounded-full bg-[#2e2822] py-3.5 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#8a7a5c] active:scale-[0.98] disabled:opacity-60"
          >
            {busy ? "Checking…" : "Open dashboard"}
          </button>
        </form>
      </div>
    </div>
  );
}

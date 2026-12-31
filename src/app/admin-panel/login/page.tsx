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
    <div className="fixed inset-0 z-50 grid overflow-y-auto bg-[#f4f8f7] lg:grid-cols-2">
      <div className="relative hidden overflow-hidden bg-[#083f34] p-10 text-white lg:flex lg:flex-col lg:justify-between">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[#6ee6a3]/20 blur-[90px]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[#e8a23a]/20 blur-[90px]"
        />
        <p className="relative text-xs font-extrabold uppercase tracking-[0.2em] text-[#6ee6a3]">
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
          <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#0b5a49]">
            Admin Panel
          </p>
          <h2 className="mt-1 text-3xl font-extrabold tracking-tight text-[#0f2422]">
            Welcome back
          </h2>
          <p className="mt-1.5 text-sm text-[#5f716e]">
            Enter the admin password to open the dashboard.
          </p>

          <label className="mt-7 block text-sm font-bold text-[#0f2422]" htmlFor="admin-password">
            Password
          </label>
          <div className="mt-2 flex items-center gap-2 rounded-full border-[1.5px] border-[#0f2422]/15 bg-white py-1.5 pl-4 pr-1.5 shadow-sm transition focus-within:border-[#0b5a49] focus-within:ring-4 focus-within:ring-[#0b5a49]/15">
            <Lock className="h-4 w-4 shrink-0 text-[#5f716e]" aria-hidden />
            <input
              id="admin-password"
              type={show ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Admin password"
              autoComplete="current-password"
              required
              className="min-w-0 flex-1 bg-transparent text-[15px] outline-none placeholder:text-[#8aa39c]"
            />
            <button
              type="button"
              onClick={() => setShow(!show)}
              aria-label={show ? "Hide password" : "Show password"}
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#e6f5f1] text-[#083f34]"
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
            className="mt-6 w-full rounded-full bg-[#0f2422] py-3.5 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#083f34] active:scale-[0.98] disabled:opacity-60"
          >
            {busy ? "Checking…" : "Open dashboard"}
          </button>
        </form>
      </div>
    </div>
  );
}

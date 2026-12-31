"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowLeft, Eye, EyeOff, KeyRound, LogOut, User } from "lucide-react";
import {
  changePassword,
  signedInMember,
  signOutMember,
  updateMemberDetails,
  type Member,
} from "@/lib/member";

const inputClass =
  "mt-1.5 w-full rounded-2xl bg-[#f4f1ea] px-4 py-3 text-sm outline-none ring-1 ring-[#171512]/10 transition focus:bg-white focus:ring-2 focus:ring-[#556b2f]/40";
const cardClass =
  "rounded-[2rem] bg-white p-5 shadow-[0_12px_32px_-18px_rgba(23,21,18,0.25)] ring-1 ring-[#171512]/5 sm:p-7";

export default function AccountSettings() {
  const [member, setMember] = useState<Member | null>(null);
  const [checked, setChecked] = useState(false);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [country, setCountry] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPasswords, setShowPasswords] = useState(false);
  const [passwordNotice, setPasswordNotice] = useState("");
  const [passwordBusy, setPasswordBusy] = useState(false);

  useEffect(() => {
    const current = signedInMember();
    setMember(current);
    if (current) {
      setFirstName(current.firstName);
      setLastName(current.lastName);
      setCountry(current.country ?? "");
    }
    setChecked(true);
  }, []);

  async function saveDetails(event: React.FormEvent) {
    event.preventDefault();
    if (!firstName.trim()) {
      setNotice("First name cannot be empty.");
      return;
    }
    setBusy(true);
    setNotice("");
    try {
      const updated = await updateMemberDetails({ firstName, lastName, country });
      setMember(updated);
      setNotice("Personal details saved.");
    } catch (error) {
      setNotice(error instanceof Error ? error.message : "Could not save your details.");
    }
    setBusy(false);
  }

  async function savePassword(event: React.FormEvent) {
    event.preventDefault();
    if (newPassword.length < 8) {
      setPasswordNotice("New password must be at least 8 characters.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordNotice("New password and confirm password do not match.");
      return;
    }
    setPasswordBusy(true);
    setPasswordNotice("");
    try {
      await changePassword(currentPassword, newPassword);
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setPasswordNotice("Password changed. Use the new password next time you sign in.");
    } catch (error) {
      setPasswordNotice(error instanceof Error ? error.message : "Could not change the password.");
    }
    setPasswordBusy(false);
  }

  if (!checked) {
    return <main className="bg-[#f4f1ea] py-20 text-center text-sm text-[#6f6a5e]">Loading account settings…</main>;
  }

  if (!member) {
    return (
      <main className="bg-[#f4f1ea]">
        <div className="mx-auto max-w-[640px] px-4 py-16 text-center">
          <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-[#ece7da] text-[#171512]">
            <User className="h-7 w-7" aria-hidden />
          </span>
          <h1 className="display-type mt-4 text-3xl text-[#171512]">Account settings</h1>
          <p className="mx-auto mt-2 max-w-[44ch] text-sm text-[#6f6a5e]">
            Sign in to see your personal details and change your password.
          </p>
          <Link href="/JoinUs?mode=signin" className="mt-7 inline-block rounded-[3px] bg-[#171512] px-7 py-3.5 text-sm font-bold text-white transition hover:bg-[#556b2f]">
            Sign in
          </Link>
        </div>
      </main>
    );
  }

  const fullName = `${member.firstName} ${member.lastName}`.trim();

  return (
    <main className="bg-[#f4f1ea]">
      <div className="mx-auto max-w-[760px] px-4 py-8 sm:px-6 lg:py-10">
        <Link href="/account" className="inline-flex items-center gap-1.5 text-sm font-bold text-[#556b2f] underline-offset-4 hover:underline">
          <ArrowLeft className="h-4 w-4" aria-hidden /> My account
        </Link>
        <p className="mt-5 text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#556b2f]">
          {member.role === "seller" ? "Seller account" : "Buyer account"}
        </p>
        <h1 className="display-type mt-1 text-3xl text-[#171512] sm:text-4xl">Account settings</h1>

        <section className={`${cardClass} mt-6 flex items-center gap-4`}>
          <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-[#171512] font-[family-name:var(--font-bricolage)] text-xl font-bold text-[#d7e94a]">
            {(member.firstName || "?").charAt(0).toUpperCase()}
          </span>
          <div className="min-w-0">
            <p className="truncate text-lg font-extrabold text-[#171512]">{fullName}</p>
            <p className="truncate text-sm text-[#6f6a5e]">{member.email}</p>
            <p className="mt-1 text-xs font-semibold text-[#6f6a5e]">
              {member.role === "seller" ? `Seller · ${member.shopName || "My shop"}` : "Buyer"}
              {member.country ? ` · ${member.country}` : ""}
              {member.joinedAt
                ? ` · Member since ${new Date(member.joinedAt).toLocaleDateString("en-IN", { month: "short", year: "numeric" })}`
                : ""}
              {" · Signed in"}
            </p>
          </div>
        </section>

        <form onSubmit={saveDetails} className={`${cardClass} mt-5`}>
          <h2 className="display-type text-2xl text-[#171512]">Personal details</h2>
          {notice && (
            <p role="status" className="mt-4 rounded-2xl bg-[#ece7da] px-4 py-3 text-sm font-semibold text-[#171512]">
              {notice}
            </p>
          )}
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="first-name" className="text-sm font-bold">First name</label>
              <input id="first-name" value={firstName} onChange={(e) => setFirstName(e.target.value)} className={inputClass} />
            </div>
            <div>
              <label htmlFor="last-name" className="text-sm font-bold">Last name</label>
              <input id="last-name" value={lastName} onChange={(e) => setLastName(e.target.value)} className={inputClass} />
            </div>
            <div>
              <label htmlFor="email" className="text-sm font-bold">Email</label>
              <input id="email" value={member.email} disabled className={`${inputClass} cursor-not-allowed opacity-60`} />
              <p className="mt-1.5 text-xs text-[#6f6a5e]">Your sign-in email cannot be changed here.</p>
            </div>
            <div>
              <label htmlFor="country" className="text-sm font-bold">Country</label>
              <input id="country" value={country} onChange={(e) => setCountry(e.target.value)} placeholder="Pakistan" className={inputClass} />
            </div>
          </div>
          <button type="submit" disabled={busy} className="mt-6 rounded-[3px] bg-[#171512] px-8 py-3.5 font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#556b2f] disabled:opacity-60">
            {busy ? "Saving…" : "Save details"}
          </button>
        </form>

        <form id="password" onSubmit={savePassword} className={`${cardClass} mt-5 scroll-mt-28`}>
          <h2 className="display-type flex items-center gap-2 text-2xl text-[#171512]">
            <KeyRound className="h-5 w-5 text-[#556b2f]" aria-hidden /> Change password
          </h2>
          {passwordNotice && (
            <p role="status" className="mt-4 rounded-2xl bg-[#ece7da] px-4 py-3 text-sm font-semibold text-[#171512]">
              {passwordNotice}
            </p>
          )}
          <div className="mt-5 grid gap-4">
            {[
              { id: "current-password", label: "Current password", value: currentPassword, set: setCurrentPassword, auto: "current-password" },
              { id: "new-password", label: "New password (8+ characters)", value: newPassword, set: setNewPassword, auto: "new-password" },
              { id: "confirm-password", label: "Confirm new password", value: confirmPassword, set: setConfirmPassword, auto: "new-password" },
            ].map((field) => (
              <div key={field.id}>
                <label htmlFor={field.id} className="text-sm font-bold">{field.label}</label>
                <div className="relative">
                  <input
                    id={field.id}
                    type={showPasswords ? "text" : "password"}
                    autoComplete={field.auto}
                    value={field.value}
                    onChange={(e) => field.set(e.target.value)}
                    className={`${inputClass} pr-12`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPasswords((value) => !value)}
                    aria-label={showPasswords ? "Hide passwords" : "Show passwords"}
                    className="absolute right-3 top-1/2 mt-0.5 -translate-y-1/2 rounded-full p-1 text-[#6f6a5e] transition hover:text-[#171512]"
                  >
                    {showPasswords ? <EyeOff className="h-4.5 w-4.5" /> : <Eye className="h-4.5 w-4.5" />}
                  </button>
                </div>
              </div>
            ))}
          </div>
          <button type="submit" disabled={passwordBusy} className="mt-6 rounded-[3px] bg-[#171512] px-8 py-3.5 font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#556b2f] disabled:opacity-60">
            {passwordBusy ? "Changing…" : "Change password"}
          </button>
        </form>

        <section className={`${cardClass} mt-5 flex flex-wrap items-center justify-between gap-4`}>
          <div>
            <h2 className="display-type text-2xl text-[#171512]">Sign out</h2>
            <p className="mt-1 text-sm text-[#6f6a5e]">You are signed in as {member.email} on this device.</p>
          </div>
          <button
            type="button"
            onClick={() => {
              signOutMember();
              setMember(null);
            }}
            className="inline-flex items-center gap-2 rounded-full bg-[#fdecec] px-6 py-3 text-sm font-bold text-[#b3261e] transition hover:bg-[#fbdcdc]"
          >
            <LogOut className="h-4 w-4" aria-hidden /> Sign out
          </button>
        </section>
      </div>
    </main>
  );
}

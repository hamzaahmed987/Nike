"use client";

import { useEffect, useState } from "react";
import { PageHeader } from "../../admin-panel/admin-ui";
import { saveMember, signedInMember, type Member } from "@/lib/member";
import { sellerHeaders } from "../seller-ui";

export default function SellerSettings() {
  const [member, setMember] = useState<Member | null>(null);
  const [shopName, setShopName] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const m = signedInMember();
    setMember(m);
    setShopName(m?.shopName ?? "");
  }, []);

  async function save(event: React.FormEvent) {
    event.preventDefault();
    if (!shopName.trim()) {
      setNotice("Shop name cannot be empty.");
      return;
    }
    setBusy(true);
    setNotice("");
    const response = await fetch("/api/seller/profile", {
      method: "PATCH",
      headers: sellerHeaders(),
      body: JSON.stringify({ shopName: shopName.trim() }),
    });
    const data = await response.json().catch(() => ({}));
    setBusy(false);
    if (response.ok && member) {
      const updated = { ...member, shopName: data.shopName };
      saveMember(updated);
      setMember(updated);
      setNotice("Shop name saved — it now shows on your products.");
    } else {
      setNotice(data.error ?? "Could not save. Try again.");
    }
  }

  return (
    <>
      <PageHeader
        eyebrow="Seller Centre"
        title="Shop Settings"
        description="Your shop identity on Nike Store."
      />

      {notice && (
        <p role="status" className="mb-5 rounded-2xl bg-[#e6f5f1] px-4 py-3 text-sm font-semibold text-[#083f34]">
          {notice}
        </p>
      )}

      <form onSubmit={save} className="max-w-[560px] rounded-[2rem] bg-white p-5 shadow-[0_12px_32px_-18px_rgba(15,36,34,0.25)] ring-1 ring-[#0f2422]/5 sm:p-7">
        <label htmlFor="shop-name" className="text-sm font-bold">Shop name</label>
        <input
          id="shop-name"
          value={shopName}
          onChange={(e) => setShopName(e.target.value)}
          placeholder="Hamza Shop"
          className="mt-1.5 w-full rounded-2xl bg-[#f4f8f7] px-4 py-3 text-sm outline-none ring-1 ring-[#0f2422]/10 transition focus:bg-white focus:ring-2 focus:ring-[#0b5a49]/40"
        />
        <p className="mt-1.5 text-xs text-[#5f716e]">Shown on your products as “Sold by {shopName.trim() || "your shop"}”.</p>

        <dl className="mt-6 space-y-2 border-t border-[#0f2422]/5 pt-5 text-sm">
          <div className="flex justify-between gap-4">
            <dt className="font-semibold text-[#5f716e]">Account</dt>
            <dd className="font-bold">{member ? `${member.firstName} ${member.lastName}`.trim() : "—"}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="font-semibold text-[#5f716e]">Email</dt>
            <dd className="truncate font-bold">{member?.email ?? "—"}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="font-semibold text-[#5f716e]">Account type</dt>
            <dd className="font-bold capitalize">{member?.role ?? "—"}</dd>
          </div>
        </dl>

        <button type="submit" disabled={busy} className="mt-6 rounded-full bg-[#0f2422] px-8 py-3.5 font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#083f34] disabled:opacity-60">
          {busy ? "Saving…" : "Save shop name"}
        </button>
      </form>
    </>
  );
}

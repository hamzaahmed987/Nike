"use client";

import { ShoppingBag, Store } from "lucide-react";
import type { MemberRole } from "@/lib/member";

export default function RoleTabs({
  role,
  onChange,
}: {
  role: MemberRole;
  onChange: (role: MemberRole) => void;
}) {
  const options = [
    { value: "buyer" as MemberRole, label: "I'm a Buyer", hint: "Shop & track orders", icon: ShoppingBag },
    { value: "seller" as MemberRole, label: "I'm a Seller", hint: "Sell on Nike Store", icon: Store },
  ];
  return (
    <div className="grid grid-cols-2 gap-2" role="tablist" aria-label="Account type">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          role="tab"
          aria-selected={role === option.value}
          onClick={() => onChange(option.value)}
          className={`rounded-3xl px-4 py-3.5 text-left transition ${
            role === option.value
              ? "bg-[#2e2822] text-white shadow-[0_14px_30px_-14px_rgba(8,63,52,0.7)]"
              : "bg-[#f5eedd] text-[#2e2822] ring-1 ring-[#2e2822]/10 hover:bg-[#f3ecdd]"
          }`}
        >
          <option.icon className="h-5 w-5" aria-hidden />
          <span className="mt-1.5 block text-sm font-extrabold">{option.label}</span>
          <span className={`block text-xs ${role === option.value ? "text-white/70" : "text-[#6e6455]"}`}>
            {option.hint}
          </span>
        </button>
      ))}
    </div>
  );
}

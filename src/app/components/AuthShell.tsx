import type { ReactNode } from "react";

export default function AuthShell({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <main className="bg-[#faf5ec]">
      <div className="mx-auto grid max-w-[1180px] px-4 py-8 sm:px-6 lg:grid-cols-2 lg:py-12">
        <div className="relative hidden overflow-hidden rounded-l-[2rem] bg-[#2e2822] p-10 text-white lg:flex lg:flex-col lg:justify-between">
          <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[#e8dcc3]/20 blur-[90px]" />
          <div aria-hidden className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[#e8a23a]/20 blur-[90px]" />
          <p className="relative text-xs font-extrabold uppercase tracking-[0.2em] text-[#e8dcc3]">
            Nike Membership
          </p>
          <div className="relative">
            <h2 className="display-type text-5xl leading-[1.05]">
              Your account
              <br />
              for everything Nike.
            </h2>
            <p className="mt-4 max-w-[42ch] text-white/75">
              Faster checkout, order tracking, favourites that stay saved, and
              first access to new drops.
            </p>
          </div>
          <p className="relative text-sm text-white/60">Free to join. No card required.</p>
        </div>
        <div className="rounded-[2rem] bg-white p-6 shadow-[0_12px_32px_-18px_rgba(46,40,34,0.25)] ring-1 ring-[#2e2822]/5 sm:p-9 lg:rounded-l-none">
          <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#8a7a5c]">{eyebrow}</p>
          <h1 className="display-type mt-1 text-3xl text-[#2e2822]">{title}</h1>
          <p className="mt-1.5 text-sm text-[#8a8172]">{description}</p>
          {children}
        </div>
      </div>
    </main>
  );
}

export const authInputClass =
  "mt-1.5 w-full rounded-full border-[1.5px] border-[#2e2822]/15 bg-white px-5 py-3.5 text-[15px] outline-none transition placeholder:font-medium placeholder:text-[#9db8b0] focus:border-[#8a7a5c] focus:ring-4 focus:ring-[#8a7a5c]/15";

"use client";

import { useEffect, useMemo, useState } from "react";
import { Clock, MapPin, Navigation, Search } from "lucide-react";

type Store = {
  name: string;
  address: string;
  city: string;
  opens: number;
  closes: number;
  mapQuery: string;
};

const STORES: Store[] = [
  {
    name: "Nike NYC — House of Innovation 000",
    address: "650 5th Ave, New York, NY 10019, US",
    city: "New York",
    opens: 11,
    closes: 21,
    mapQuery: "Nike House of Innovation 650 5th Ave New York",
  },
  {
    name: "Nike By Upper East Side",
    address: "1131 3rd Ave, New York, NY 10065, US",
    city: "New York",
    opens: 11,
    closes: 20,
    mapQuery: "Nike Upper East Side 1131 3rd Ave New York",
  },
  {
    name: "Nike By Flatiron",
    address: "156 Fifth Ave, New York, NY 10010, US",
    city: "New York",
    opens: 10,
    closes: 21,
    mapQuery: "Nike Flatiron 156 Fifth Ave New York",
  },
  {
    name: "Nike Karachi — Dolmen Mall Clifton",
    address: "Dolmen Mall, Clifton, Karachi, PK",
    city: "Karachi",
    opens: 11,
    closes: 23,
    mapQuery: "Dolmen Mall Clifton Karachi",
  },
  {
    name: "Nike Lahore — Packages Mall",
    address: "Packages Mall, Walton Road, Lahore, PK",
    city: "Lahore",
    opens: 11,
    closes: 23,
    mapQuery: "Packages Mall Lahore",
  },
];

function formatHour(hour: number) {
  const suffix = hour >= 12 ? "pm" : "am";
  const h = hour % 12 === 0 ? 12 : hour % 12;
  return `${h}:00 ${suffix}`;
}

export default function Stores() {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(STORES[0]);
  const [nowHour, setNowHour] = useState<number | null>(null);

  useEffect(() => {
    setNowHour(new Date().getHours());
  }, []);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return STORES;
    return STORES.filter((s) =>
      `${s.name} ${s.address} ${s.city}`.toLowerCase().includes(q),
    );
  }, [query]);

  const isOpen = (store: Store) =>
    nowHour !== null && nowHour >= store.opens && nowHour < store.closes;

  return (
    <main className="bg-[#f4f1ea]">
      <div className="mx-auto max-w-[1180px] px-4 py-8 sm:px-6 lg:py-10">
        <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#556b2f]">Stores</p>
        <h1 className="display-type mt-1 text-3xl text-[#171512] sm:text-4xl">Find a Nike store</h1>
        <p className="mt-1.5 text-sm text-[#6f6a5e]">
          Search by city or store name. Open status uses your local time.
        </p>

        <label className="mt-6 flex max-w-xl items-center gap-2.5 rounded-full border-[1.5px] border-[#171512]/10 bg-white py-3 pl-4.5 pr-4 shadow-sm transition focus-within:border-[#556b2f] focus-within:ring-4 focus-within:ring-[#556b2f]/15">
          <Search className="h-4.5 w-4.5 shrink-0 text-[#6f6a5e]" aria-hidden />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search city or store — Karachi, New York…"
            className="min-w-0 flex-1 bg-transparent text-[15px] outline-none placeholder:text-[#a39a86]"
            aria-label="Search stores"
          />
        </label>

        <div className="mt-6 grid gap-4 lg:grid-cols-[420px_1fr]">
          <section aria-label="Store list" className="space-y-3">
            {visible.length === 0 ? (
              <div className="rounded-3xl bg-white px-6 py-10 text-center ring-1 ring-[#171512]/5">
                <p className="font-bold text-[#171512]">No stores match “{query}”</p>
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="mt-3 text-sm font-bold text-[#556b2f] underline underline-offset-4"
                >
                  Show all stores
                </button>
              </div>
            ) : (
              visible.map((store) => {
                const open = isOpen(store);
                const active = selected.name === store.name;
                return (
                  <article
                    key={store.name}
                    className={`rounded-3xl bg-white p-5 ring-1 transition ${
                      active
                        ? "shadow-[0_16px_36px_-16px_rgba(23,21,18,0.3)] ring-2 ring-[#556b2f]"
                        : "shadow-[0_12px_32px_-18px_rgba(23,21,18,0.25)] ring-[#171512]/5"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <h2 className="font-bold leading-snug text-[#171512]">{store.name}</h2>
                      <span
                        className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wide ${
                          open ? "bg-[#ece7da] text-[#171512]" : "bg-[#fdecec] text-[#b3261e]"
                        }`}
                      >
                        {nowHour === null ? "Hours" : open ? "Open now" : "Closed"}
                      </span>
                    </div>
                    <p className="mt-1.5 flex items-start gap-1.5 text-sm text-[#6f6a5e]">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden /> {store.address}
                    </p>
                    <p className="mt-1 flex items-center gap-1.5 text-sm text-[#6f6a5e]">
                      <Clock className="h-4 w-4 shrink-0" aria-hidden />
                      {formatHour(store.opens)} – {formatHour(store.closes)} daily
                    </p>
                    <div className="mt-4 flex gap-2">
                      <button
                        type="button"
                        onClick={() => setSelected(store)}
                        className={`flex-1 rounded-full py-2.5 text-[13px] font-bold transition ${
                          active
                            ? "bg-[#171512] text-white"
                            : "bg-[#efe9db] text-[#171512] hover:bg-[#ece7da]"
                        }`}
                      >
                        {active ? "Showing on map" : "Show on map"}
                      </button>
                      <a
                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(store.mapQuery)}`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-[3px] bg-[#171512] px-4 py-2.5 text-[13px] font-bold text-white transition hover:bg-[#556b2f]"
                      >
                        <Navigation className="h-3.5 w-3.5" aria-hidden /> Directions
                      </a>
                    </div>
                  </article>
                );
              })
            )}
          </section>

          <section
            aria-label={`Map of ${selected.name}`}
            className="min-h-[420px] overflow-hidden rounded-[2rem] bg-white shadow-[0_12px_32px_-18px_rgba(23,21,18,0.25)] ring-1 ring-[#171512]/5 lg:sticky lg:top-24 lg:h-[640px]"
          >
            <iframe
              key={selected.name}
              title={`Map — ${selected.name}`}
              src={`https://www.google.com/maps?q=${encodeURIComponent(selected.mapQuery)}&output=embed`}
              className="h-full min-h-[420px] w-full"
              loading="lazy"
              style={{ border: 0 }}
            />
          </section>
        </div>
      </div>
    </main>
  );
}

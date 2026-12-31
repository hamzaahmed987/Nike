import Image from "next/image";
import { formatPrice, getAdminData } from "../../../../lib/admin/data";
import { EmptyState, PageHeader, StatCard } from "../../admin-ui";

export const dynamic = "force-dynamic";

function stockBadge(remaining: number) {
  if (remaining === 0)
    return <span className="rounded-full bg-[#fdecec] px-2.5 py-1 text-xs font-extrabold text-[#b3261e]">Out of stock</span>;
  if (remaining <= 10)
    return <span className="rounded-full bg-[#fdf3e0] px-2.5 py-1 text-xs font-extrabold text-[#7a5410]">Low · {remaining} left</span>;
  return <span className="rounded-full bg-[#f3ecdd] px-2.5 py-1 text-xs font-extrabold text-[#2e2822]">{remaining} left</span>;
}

export default async function AdminProducts() {
  const { products, stats } = await getAdminData();
  const sorted = [...products].sort((a, b) => a.remaining - b.remaining);

  return (
    <>
      <PageHeader
        eyebrow="Products & Stock"
        title="What is left to sell"
        description="Live inventory from Sanity, minus everything sold through checkout. Restock by editing inventory in Sanity Studio."
      />

      <section className="mb-4 grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4" aria-label="Stock numbers">
        <StatCard label="Products" value={String(products.length)} />
        <StatCard label="Stock left" value={String(stats.stockLeft)} hint="Units across all products" tone="blue" />
        <StatCard label="Low stock" value={String(stats.lowStock)} hint="10 or fewer remaining" tone="amber" />
        <StatCard label="Out of stock" value={String(stats.outOfStock)} tone="red" />
      </section>

      {products.length === 0 ? (
        <EmptyState
          title="No products found"
          description="The Sanity catalogue returned no products. Check the Sanity project connection."
        />
      ) : (
        <section className="overflow-hidden rounded-3xl bg-white shadow-[0_12px_32px_-18px_rgba(46,40,34,0.25)] ring-1 ring-[#2e2822]/5">
          <ul className="divide-y divide-[#2e2822]/5">
            {sorted.map((p) => {
              const pct = p.inventory > 0 ? Math.round((p.remaining / p.inventory) * 100) : 0;
              return (
                <li key={p._id} className="flex items-center gap-4 px-5 py-4 sm:px-6">
                  {p.imageUrl ? (
                    <Image
                      src={p.imageUrl}
                      alt=""
                      width={56}
                      height={56}
                      className="h-14 w-14 shrink-0 rounded-2xl bg-[#f5eedd] object-cover"
                    />
                  ) : (
                    <span className="h-14 w-14 shrink-0 rounded-2xl bg-[#f5eedd]" aria-hidden />
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-[family-name:var(--font-admin-display)] text-[15px] font-bold">
                      {p.productName}
                    </p>
                    <p className="text-[13px] text-[#8a8172]">
                      {p.category} · {formatPrice(p.price)} · {p.sold} sold
                    </p>
                    <div className="mt-2 h-1.5 max-w-xs overflow-hidden rounded-full bg-[#f1e9da]" aria-hidden>
                      <div
                        className={`h-full rounded-full ${p.remaining === 0 ? "bg-[#d64545]" : p.remaining <= 10 ? "bg-[#e8a23a]" : "bg-[#8a7a5c]"}`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                  <div className="shrink-0 text-right">
                    {stockBadge(p.remaining)}
                    <p className="mt-1.5 text-xs text-[#8a8172]">of {p.inventory} stocked</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      )}
    </>
  );
}

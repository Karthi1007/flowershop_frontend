import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { getCategories, getProducts } from "@/lib/api";
import ProductCard from "@/components/ProductCard";
import Breadcrumbs from "@/components/Breadcrumbs";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Shop Fresh Flowers Online – Garlands, Bouquets & Pooja Flowers",
  description: `Shop all fresh flowers at ${site.name}: wedding garlands, jasmine malai, rose bouquets, pooja flowers and gajra with same-day delivery in ${site.address.city}.`,
  alternates: { canonical: "/shop" },
};

const SORTS = [
  ["", "Recommended"],
  ["newest", "Newest"],
  ["price_asc", "Price: low to high"],
  ["price_desc", "Price: high to low"],
  ["rating", "Top rated"],
];

type SP = Promise<Record<string, string | string[] | undefined>>;

export default function ShopPage({ searchParams }: { searchParams: SP }) {
  return (
    <div className="kolam">
      <div className="mx-auto max-w-7xl px-4 pb-10 pt-10">
        <Breadcrumbs items={[{ name: "Shop", href: "/shop" }]} />
        <h1 className="mt-6 font-display text-5xl font-bold text-maroon md:text-6xl">Shop fresh flowers</h1>
        <p className="mt-3 max-w-2xl text-lg text-ink/70">
          Garlands, bouquets, pooja flowers and jasmine strings – hand-tied the morning they are delivered.
        </p>
      </div>
      <div className="mx-auto max-w-7xl px-4">
        <Suspense fallback={<GridSkeleton />}>
          <Results searchParams={searchParams} />
        </Suspense>
      </div>
    </div>
  );
}

async function Results({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const one = (k: string) => (Array.isArray(sp[k]) ? sp[k]![0] : (sp[k] as string | undefined)) || "";
  const q = one("q"), category = one("category"), occasion = one("occasion"), sort = one("sort");
  const page = Math.max(1, Number(one("page")) || 1);

  const [categories, data] = await Promise.all([getCategories(), getProducts({ q, category, occasion, sort, page, limit: 12 })]);

  const href = (patch: Record<string, string | number>) => {
    const next = new URLSearchParams({ q, category, occasion, sort, page: "1" });
    for (const [k, v] of Object.entries(patch)) next.set(k, String(v));
    for (const [k, v] of [...next.entries()]) if (!v || (k === "page" && v === "1")) next.delete(k);
    const s = next.toString();
    return `/shop${s ? `?${s}` : ""}`;
  };

  return (
    <>
      <div className="flex flex-wrap items-center gap-2">
        <Link href={href({ category: "" })} className={`rounded-full px-4 py-2 text-sm font-medium ring-1 ${!category ? "bg-maroon text-ivory ring-maroon" : "bg-white ring-maroon/15 hover:ring-marigold"}`}>All</Link>
        {categories.map((c) => (
          <Link key={c.slug} href={href({ category: c.slug })} className={`rounded-full px-4 py-2 text-sm font-medium ring-1 ${category === c.slug ? "bg-maroon text-ivory ring-maroon" : "bg-white ring-maroon/15 hover:ring-marigold"}`}>
            {c.name}
          </Link>
        ))}
        <div className="ml-auto flex flex-wrap items-center gap-2 text-sm">
          <span className="text-ink/60">Sort:</span>
          {SORTS.map(([v, l]) => (
            <Link key={v} href={href({ sort: v })} className={`rounded-full px-3 py-1.5 ${sort === v ? "bg-marigold/25 font-semibold text-maroon" : "hover:bg-cream"}`}>{l}</Link>
          ))}
        </div>
      </div>

      {(q || occasion) && (
        <p className="mt-6 text-ink/70">
          {data.total} result{data.total === 1 ? "" : "s"} {q && <>for “<b className="text-maroon">{q}</b>”</>} {occasion && <>for <b className="text-maroon">{occasion}</b></>} ·{" "}
          <Link href="/shop" className="text-kumkum underline">clear</Link>
        </p>
      )}

      {data.items.length ? (
        <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-3 lg:grid-cols-4">
          {data.items.map((p, i) => <ProductCard key={p._id} product={p} priority={i < 4} />)}
        </div>
      ) : (
        <div className="mt-12 rounded-3xl bg-white p-12 text-center">
          <p className="text-5xl">🥀</p>
          <p className="mt-4 font-display text-2xl text-maroon">No flowers match that search</p>
          <Link href="/shop" className="btn btn-primary mt-6">See all flowers</Link>
        </div>
      )}

      {data.pages > 1 && (
        <nav className="mt-14 flex justify-center gap-2" aria-label="Pagination">
          {Array.from({ length: data.pages }, (_, i) => i + 1).map((n) => (
            <Link key={n} href={href({ page: n })} aria-current={n === page ? "page" : undefined} className={`grid size-11 place-items-center rounded-full font-semibold ${n === page ? "bg-maroon text-ivory" : "bg-white ring-1 ring-maroon/15"}`}>{n}</Link>
          ))}
        </nav>
      )}
    </>
  );
}

function GridSkeleton() {
  return (
    <div className="mt-10 grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
      {Array.from({ length: 8 }).map((_, i) => (
        <div key={i} className="arch aspect-[4/5] animate-pulse bg-cream" />
      ))}
    </div>
  );
}

"use client";
import Link from "next/link";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { api, refreshStorefront } from "@/lib/client-api";
import { categoryOf, money } from "@/lib/format";
import type { Paged, Product } from "@/lib/types";
import { Card, Empty, PageTitle } from "@/components/admin/ui";

export default function ProductsAdmin() {
  const [data, setData] = useState<Paged<Product> | null>(null);
  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);

  const load = useCallback(() => {
    api<Paged<Product>>(`/products?all=true&limit=20&sort=newest&page=${page}&q=${encodeURIComponent(q)}`).then(setData);
  }, [page, q]);
  useEffect(() => {
    const t = setTimeout(load, 250);
    return () => clearTimeout(t);
  }, [load]);

  async function toggle(p: Product, field: "isActive" | "isFeatured" | "isBestSeller") {
    await api(`/products/${p._id}`, { method: "PUT", json: { [field]: !p[field] } });
    load();
    refreshStorefront();
  }
  async function remove(p: Product) {
    if (!confirm(`Delete “${p.name}”? This cannot be undone.`)) return;
    await api(`/products/${p._id}`, { method: "DELETE" });
    load();
    refreshStorefront();
  }

  return (
    <>
      <PageTitle title="Products" subtitle={data ? `${data.total} products` : undefined} action={<Link href="/admin/products/edit" className="btn btn-primary">+ New product</Link>} />
      <Card>
        <input className="input max-w-sm" placeholder="Search products…" value={q} onChange={(e) => { setQ(e.target.value); setPage(1); }} />
        {!data ? (
          <p className="mt-6 text-ink/50">Loading…</p>
        ) : !data.items.length ? (
          <div className="mt-6"><Empty>No products found.</Empty></div>
        ) : (
          <div className="mt-6 overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="text-left text-ink/50">
                <tr><th className="pb-3">Product</th><th>Price</th><th>Stock</th><th className="text-center">Live</th><th className="text-center">Featured</th><th className="text-center">Bestseller</th><th /></tr>
              </thead>
              <tbody>
                {data.items.map((p) => (
                  <tr key={p._id} className="border-t border-maroon/5 align-middle">
                    <td className="py-3">
                      <div className="flex items-center gap-3">
                        <div className="relative size-12 shrink-0 overflow-hidden rounded-lg bg-cream">
                          {p.images[0] && <Image src={p.images[0]} alt="" fill unoptimized className="object-cover" />}
                        </div>
                        <div className="min-w-0">
                          <p className="truncate font-medium text-maroon-deep">{p.name}</p>
                          <p className="text-xs text-ink/50">{categoryOf(p)?.name}</p>
                        </div>
                      </div>
                    </td>
                    <td className="tabular-nums">{money(p.price)}</td>
                    <td className={`tabular-nums ${p.stock <= 5 ? "font-bold text-kumkum" : ""}`}>{p.stock}</td>
                    {(["isActive", "isFeatured", "isBestSeller"] as const).map((f) => (
                      <td key={f} className="text-center">
                        <button onClick={() => toggle(p, f)} role="switch" aria-checked={!!p[f]} aria-label={`${f} for ${p.name}`}
                          className={`relative h-6 w-11 rounded-full transition ${p[f] ? "bg-leaf" : "bg-ink/15"}`}>
                          <span className={`absolute top-0.5 size-5 rounded-full bg-white shadow transition ${p[f] ? "left-[22px]" : "left-0.5"}`} />
                        </button>
                      </td>
                    ))}
                    <td className="whitespace-nowrap text-right">
                      <Link href={`/admin/products/edit?id=${p._id}`} className="rounded-lg px-3 py-1.5 font-medium text-maroon hover:bg-cream">Edit</Link>
                      <button onClick={() => remove(p)} className="rounded-lg px-3 py-1.5 text-kumkum hover:bg-kumkum/10">Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {data && data.pages > 1 && (
          <div className="mt-6 flex justify-end gap-2">
            {Array.from({ length: data.pages }, (_, i) => i + 1).map((n) => (
              <button key={n} onClick={() => setPage(n)} className={`size-9 rounded-full ${n === page ? "bg-maroon text-ivory" : "bg-cream"}`}>{n}</button>
            ))}
          </div>
        )}
      </Card>
    </>
  );
}

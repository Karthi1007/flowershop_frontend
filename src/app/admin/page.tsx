"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { api } from "@/lib/client-api";
import { money } from "@/lib/format";
import type { Order } from "@/lib/types";
import { Card, PageTitle, StatusPill } from "@/components/admin/ui";
import RevenueChart from "@/components/admin/RevenueChart";

type Stats = {
  revenue: number; orderCount: number; pendingOrders: number; productCount: number; customers: number; newEnquiries: number;
  lowStock: { name: string; stock: number; slug: string }[];
  series: { date: string; revenue: number; orders: number }[];
  byStatus: { _id: string; count: number }[];
  topProducts: { _id: string; qty: number; revenue: number }[];
  recentOrders: Order[];
};

export default function Overview() {
  const [s, setS] = useState<Stats | null>(null);
  const [err, setErr] = useState("");
  useEffect(() => {
    api<Stats>("/dashboard/stats").then(setS).catch((e) => setErr(e.message));
  }, []);

  if (err) return <p className="text-kumkum">{err}</p>;
  if (!s) return <div className="grid gap-4 md:grid-cols-4">{Array.from({ length: 8 }).map((_, i) => <div key={i} className="h-28 animate-pulse rounded-2xl bg-white" />)}</div>;

  const greeting = (() => {
    const h = new Date().getHours();
    return h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening";
  })();

  const kpis = [
    ["Total revenue", money(s.revenue), "excl. cancelled"],
    ["Orders", s.orderCount, `${s.pendingOrders} need attention`],
    ["Active products", s.productCount, `${s.lowStock.length} low on stock`],
    ["New enquiries", s.newEnquiries, `${s.customers} registered customers`],
  ];

  return (
    <>
      <PageTitle title={`${greeting} 🌼`} subtitle="Here’s what’s blooming in your shop today." action={<Link href="/admin/products/edit" className="btn btn-primary">+ Add product</Link>} />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map(([label, value, hint]) => (
          <Card key={label as string}>
            <p className="text-sm text-ink/60">{label}</p>
            <p className="mt-2 font-display text-4xl font-bold text-maroon">{value}</p>
            <p className="mt-1 text-xs text-ink/50">{hint}</p>
          </Card>
        ))}
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[2fr_1fr]">
        <Card><RevenueChart data={s.series} /></Card>
        <Card>
          <h2 className="font-semibold text-maroon-deep">Orders by status</h2>
          <ul className="mt-4 space-y-3">
            {["pending", "confirmed", "preparing", "out-for-delivery", "delivered", "cancelled"].map((st) => {
              const n = s.byStatus.find((b) => b._id === st)?.count || 0;
              return (
                <li key={st} className="flex items-center justify-between">
                  <StatusPill status={st} />
                  <Link href={`/admin/orders?status=${st}`} className="font-semibold tabular-nums text-ink hover:text-kumkum">{n}</Link>
                </li>
              );
            })}
          </ul>
        </Card>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[2fr_1fr]">
        <Card>
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-maroon-deep">Recent orders</h2>
            <Link href="/admin/orders" className="text-sm text-kumkum">View all →</Link>
          </div>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="text-left text-ink/50"><tr><th className="pb-2">Order</th><th>Customer</th><th>Status</th><th className="text-right">Total</th></tr></thead>
              <tbody>
                {s.recentOrders.map((o) => (
                  <tr key={o._id} className="border-t border-maroon/5">
                    <td className="py-3 font-medium"><Link href={`/admin/orders?open=${o._id}`} className="hover:text-kumkum">{o.orderNumber}</Link></td>
                    <td>{o.customer.name}</td>
                    <td><StatusPill status={o.status} /></td>
                    <td className="text-right font-semibold tabular-nums">{money(o.total)}</td>
                  </tr>
                ))}
                {!s.recentOrders.length && <tr><td colSpan={4} className="py-6 text-center text-ink/50">No orders yet.</td></tr>}
              </tbody>
            </table>
          </div>
        </Card>
        <div className="space-y-6">
          <Card>
            <h2 className="font-semibold text-maroon-deep">Top sellers</h2>
            <ol className="mt-3 space-y-2 text-sm">
              {s.topProducts.map((p, i) => (
                <li key={p._id} className="flex items-center gap-3">
                  <span className="grid size-6 place-items-center rounded-full bg-cream text-xs font-bold text-maroon">{i + 1}</span>
                  <span className="flex-1 truncate">{p._id}</span>
                  <span className="tabular-nums text-ink/60">{p.qty} sold</span>
                </li>
              ))}
              {!s.topProducts.length && <li className="text-ink/50">No sales yet.</li>}
            </ol>
          </Card>
          <Card>
            <h2 className="font-semibold text-maroon-deep">⚠ Low stock</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {s.lowStock.map((p) => (
                <li key={p.slug} className="flex justify-between"><span className="truncate">{p.name}</span><b className="text-kumkum">{p.stock}</b></li>
              ))}
              {!s.lowStock.length && <li className="text-ink/50">All products well stocked.</li>}
            </ul>
          </Card>
        </div>
      </div>
    </>
  );
}

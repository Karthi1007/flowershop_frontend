"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { errorMessage, useGetOrderQuery, useGetOrdersQuery, useUpdateOrderMutation } from "@/store/api";
import { STATUS_LABEL, money } from "@/lib/format";
import type { Order } from "@/lib/types";
import { Card, Empty, PageTitle, StatusPill } from "./ui";

const STATUSES = ["pending", "confirmed", "preparing", "out-for-delivery", "delivered", "cancelled"];
const fmt = (d?: string) => (d ? new Date(d).toLocaleString("en-SG", { dateStyle: "medium", timeStyle: "short" }) : "—");

export default function OrdersAdmin() {
  const sp = useSearchParams();
  const router = useRouter();
  const status = sp.get("status") || "";
  const openId = sp.get("open");
  const [q, setQ] = useState("");
  const [search, setSearch] = useState(""); // debounced copy of q
  useEffect(() => {
    const t = setTimeout(() => setSearch(q.trim()), 250);
    return () => clearTimeout(t);
  }, [q]);
  const { data } = useGetOrdersQuery({ status, q: search });

  // The order open in the side panel (?open=<id> links from the overview open it directly)
  const [selId, setSelId] = useState<string | null>(openId);
  const { data: detail } = useGetOrderQuery(selId!, { skip: !selId });
  const sel = selId ? detail ?? data?.items.find((o) => o._id === selId) ?? null : null;
  const setSel = (o: Order | null) => setSelId(o?._id ?? null);
  const [updateOrder] = useUpdateOrderMutation();

  const nav = (s: string) => router.push(`/admin/orders${s ? `?status=${s}` : ""}`);

  async function update(patch: Partial<Order>) {
    if (!sel) return;
    if (patch.status === "cancelled" && !confirm("Cancel this order? Stock will be returned.")) return;
    try {
      await updateOrder({ id: sel._id, status: patch.status, paymentStatus: patch.paymentStatus }).unwrap();
    } catch (err) {
      alert(errorMessage(err));
    }
  }

  return (
    <>
      <PageTitle title="Orders" subtitle={data ? `${data.total} orders` : undefined} />
      <div className="mb-4 flex flex-wrap gap-2">
        {["", ...STATUSES].map((s) => (
          <button key={s} onClick={() => nav(s)} className={`rounded-full px-4 py-2 text-sm font-medium ring-1 ${status === s ? "bg-maroon text-ivory ring-maroon" : "bg-white ring-maroon/10"}`}>
            {s ? STATUS_LABEL[s] : "All"}
          </button>
        ))}
      </div>
      <Card>
        <input className="input max-w-sm" placeholder="Search by order no, name or phone…" value={q} onChange={(e) => setQ(e.target.value)} />
        {!data ? <p className="mt-6 text-ink/50">Loading…</p> : !data.items.length ? <div className="mt-6"><Empty>No orders here yet.</Empty></div> : (
          <div className="mt-6 overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="text-left text-ink/50"><tr><th className="pb-3">Order</th><th>Customer</th><th>Delivery</th><th>Status</th><th className="text-right">Total</th></tr></thead>
              <tbody>
                {data.items.map((o) => (
                  <tr key={o._id} onClick={() => setSel(o)} className="cursor-pointer border-t border-maroon/5 hover:bg-cream/40">
                    <td className="py-3"><p className="font-semibold text-maroon-deep">{o.orderNumber}</p><p className="text-xs text-ink/50">{fmt(o.createdAt)}</p></td>
                    <td><p>{o.customer.name}</p><p className="text-xs text-ink/50">{o.customer.phone}</p></td>
                    <td className="text-xs">{o.deliveryDate ? new Date(o.deliveryDate).toLocaleDateString("en-SG", { dateStyle: "medium" }) : "ASAP"}<br /><span className="text-ink/50">{o.deliverySlot}</span></td>
                    <td><StatusPill status={o.status} /></td>
                    <td className="text-right font-semibold tabular-nums">{money(o.total)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      {sel && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/40" onClick={() => { setSel(null); if (openId) router.replace("/admin/orders"); }}>
          <aside onClick={(e) => e.stopPropagation()} className="h-full w-full max-w-lg overflow-y-auto bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between">
              <div>
                <p className="font-display text-3xl font-bold text-maroon">{sel.orderNumber}</p>
                <p className="text-sm text-ink/50">{fmt(sel.createdAt)}</p>
              </div>
              <button onClick={() => setSel(null)} className="text-3xl leading-none text-ink/50" aria-label="Close">×</button>
            </div>
            <label className="mt-6 block">
              <span className="text-sm font-medium">Order status</span>
              <select className="input mt-1" value={sel.status} onChange={(e) => update({ status: e.target.value as Order["status"] })}>
                {STATUSES.map((s) => <option key={s} value={s}>{STATUS_LABEL[s]}</option>)}
              </select>
            </label>
            <label className="mt-3 block">
              <span className="text-sm font-medium">Payment</span>
              <select className="input mt-1" value={sel.paymentStatus} onChange={(e) => update({ paymentStatus: e.target.value })}>
                {["pending", "paid", "refunded"].map((s) => <option key={s} value={s}>{s[0].toUpperCase() + s.slice(1)} ({sel.paymentMethod.toUpperCase()})</option>)}
              </select>
            </label>
            <div className="mt-6 space-y-1 rounded-2xl bg-cream/50 p-4 text-sm">
              <p className="font-semibold text-maroon-deep">{sel.customer.name}</p>
              <p><a href={`tel:${sel.customer.phone}`} className="text-kumkum">📞 {sel.customer.phone}</a> · <a className="text-leaf" target="_blank" rel="noreferrer" href={`https://wa.me/65${sel.customer.phone}`}>WhatsApp</a></p>
              {sel.customer.email && <p>{sel.customer.email}</p>}
              <p className="pt-2">{sel.shippingAddress.line1}{sel.shippingAddress.unit ? ` ${sel.shippingAddress.unit}` : ""}{sel.shippingAddress.building ? `, ${sel.shippingAddress.building}` : ""}, Singapore {sel.shippingAddress.postalCode}</p>
              <p className="pt-2"><b>Delivery:</b> {sel.deliveryDate ? new Date(sel.deliveryDate).toLocaleDateString("en-SG", { dateStyle: "medium" }) : "ASAP"} · {sel.deliverySlot}</p>
              {sel.giftMessage && <p className="pt-2"><b>Gift card:</b> “{sel.giftMessage}”</p>}
              {sel.notes && <p className="pt-2"><b>Notes:</b> {sel.notes}</p>}
            </div>
            <ul className="mt-6 divide-y divide-maroon/5 text-sm">
              {sel.items.map((i) => (
                <li key={i.name} className="flex justify-between py-2"><span>{i.name} × {i.quantity}</span><span className="tabular-nums">{money(i.price * i.quantity)}</span></li>
              ))}
              <li className="flex justify-between py-2 text-ink/60"><span>Delivery{sel.deliveryDistanceKm != null ? ` · ${sel.deliveryDistanceKm} km` : ""}{sel.deliveryRule ? <span className="block text-xs">{sel.deliveryRule}</span> : null}</span><span>{sel.deliveryFee ? money(sel.deliveryFee) : "FREE"}</span></li>
              <li className="flex justify-between py-2 text-lg font-bold text-maroon"><span>Total</span><span>{money(sel.total)}</span></li>
            </ul>
          </aside>
        </div>
      )}
    </>
  );
}

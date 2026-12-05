"use client";
import { useState } from "react";
import { api } from "@/lib/client-api";
import { STATUS_LABEL, money, sgPhone } from "@/lib/format";
import type { Order } from "@/lib/types";

const STEPS = ["pending", "confirmed", "preparing", "out-for-delivery", "delivered"];

export default function TrackOrder() {
  const [no, setNo] = useState("");
  const [phone, setPhone] = useState("");
  const [order, setOrder] = useState<Order | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    setOrder(null);
    try {
      setOrder(await api<Order>(`/orders/track?orderNumber=${encodeURIComponent(no.trim())}&phone=${encodeURIComponent(sgPhone(phone))}`));
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  const idx = order ? STEPS.indexOf(order.status) : -1;
  return (
    <>
      <form onSubmit={submit} className="mt-8 space-y-4 rounded-3xl bg-white p-6 ring-1 ring-maroon/10">
        <input required className="input" placeholder="Order number (e.g. SMP-…)" value={no} onChange={(e) => setNo(e.target.value)} />
        <input required className="input" placeholder="Mobile number (e.g. 9123 4567)" inputMode="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
        <button disabled={busy} className="btn btn-primary w-full">{busy ? "Checking…" : "Track order"}</button>
        {error && <p role="alert" className="text-sm text-kumkum">{error}</p>}
      </form>
      {order && (
        <div className="mt-8 rounded-3xl bg-white p-6 ring-1 ring-maroon/10">
          <p className="font-display text-2xl font-bold text-maroon">{order.orderNumber}</p>
          <p className="text-sm text-ink/60">{money(order.total)} · {order.deliverySlot}</p>
          {order.status === "cancelled" ? (
            <p className="mt-6 rounded-xl bg-kumkum/10 p-4 font-semibold text-kumkum">This order was cancelled.</p>
          ) : (
            <ol className="mt-6 space-y-4">
              {STEPS.map((s, i) => (
                <li key={s} className="flex items-center gap-3">
                  <span className={`grid size-8 place-items-center rounded-full text-sm font-bold ${i <= idx ? "bg-leaf text-white" : "bg-cream text-ink/40"}`}>{i <= idx ? "✓" : i + 1}</span>
                  <span className={i <= idx ? "font-semibold text-maroon" : "text-ink/50"}>{STATUS_LABEL[s]}</span>
                </li>
              ))}
            </ol>
          )}
        </div>
      )}
    </>
  );
}

"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import PetalRain from "@/components/PetalRain";
import { money } from "@/lib/format";
import type { Order } from "@/lib/types";

export default function OrderSuccess() {
  const [order, setOrder] = useState<Order | null>(null);
  useEffect(() => {
    try {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- read the order saved at checkout
      setOrder(JSON.parse(sessionStorage.getItem("pw_last_order") || "null"));
    } catch {}
  }, []);

  return (
    <section className="kolam relative overflow-hidden">
      <PetalRain count={24} />
      <div className="relative mx-auto max-w-2xl px-4 py-24 text-center">
        <div className="mx-auto grid size-24 place-items-center rounded-full bg-leaf text-5xl text-white shadow-xl">✓</div>
        <h1 className="mt-8 font-display text-5xl font-bold text-maroon">Thank you! 🌸</h1>
        <p className="mt-2 font-tamil text-xl text-gold" lang="ta">நன்றி – உங்கள் மலர்கள் தயாராகின்றன</p>
        {order ? (
          <div className="mt-8 rounded-3xl bg-white p-8 text-left ring-1 ring-maroon/10">
            <p className="text-sm text-ink/60">Order number</p>
            <p className="font-display text-3xl font-bold tracking-wide text-kumkum">{order.orderNumber}</p>
            <p className="mt-4 text-ink/70">
              We’ve received your order for <b>{money(order.total)}</b>. Our florist will WhatsApp <b>+65 {order.customer.phone}</b> shortly to confirm. Please keep <b>{money(order.total)}</b> in cash ready for delivery{order.deliveryFee ? <> (includes {money(order.deliveryFee)} delivery)</> : <> – delivery is <b>free</b></>}.
            </p>
            <ul className="mt-4 space-y-1 text-sm">
              {order.items.map((i) => <li key={i.name}>✿ {i.name} × {i.quantity}</li>)}
            </ul>
          </div>
        ) : (
          <p className="mt-6 text-ink/70">Your order has been received.</p>
        )}
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/track-order" className="btn btn-primary">Track order</Link>
          <Link href="/shop" className="btn btn-outline text-maroon">Continue shopping</Link>
        </div>
      </div>
    </section>
  );
}

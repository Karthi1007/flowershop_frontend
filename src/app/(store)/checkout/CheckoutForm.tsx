"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useCart } from "@/components/CartProvider";
import ProductImage from "@/components/ProductImage";
import { api, session } from "@/lib/client-api";
import { isSgPhone, money, sgPhone } from "@/lib/format";
import { site } from "@/lib/site";
import type { Order } from "@/lib/types";

const SLOTS = ["Early morning (6–9 AM)", "Morning (9 AM–12 PM)", "Afternoon (12–4 PM)", "Evening (4–8 PM)"];

const todayISO = () => {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
};

export default function CheckoutForm() {
  const { items, subtotal, clear } = useCart();
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [minDate, setMinDate] = useState("");
  const [form, setForm] = useState({
    name: "", phone: "", email: "", line1: "", unit: "", building: "", postalCode: "",
    deliveryDate: "", deliverySlot: SLOTS[1], giftMessage: "", paymentMethod: "cod", notes: "",
  });

  useEffect(() => {
    const u = session.user;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- browser-only values (date, saved user)
    setMinDate(todayISO());
    if (u) setForm((f) => ({ ...f, name: f.name || u.name, email: f.email || u.email, phone: f.phone || u.phone || "" }));
  }, []);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const fee = subtotal >= site.freeDeliveryAbove ? 0 : site.deliveryFee;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!isSgPhone(form.phone)) return setError("Please enter a valid 8-digit Singapore phone number.");
    if (!/^\d{6}$/.test(form.postalCode)) return setError("Please enter a valid 6-digit Singapore postal code.");
    setBusy(true);
    try {
      const order = await api<Order>("/orders", {
        method: "POST",
        json: {
          customer: { name: form.name, phone: sgPhone(form.phone), email: form.email },
          shippingAddress: { line1: form.line1, unit: form.unit, building: form.building, city: "Singapore", postalCode: form.postalCode },
          deliveryDate: form.deliveryDate || undefined,
          deliverySlot: form.deliverySlot,
          giftMessage: form.giftMessage,
          paymentMethod: form.paymentMethod,
          notes: form.notes,
          items: items.map((i) => ({ productId: i.productId, quantity: i.quantity })),
        },
      });
      sessionStorage.setItem("pw_last_order", JSON.stringify(order));
      clear();
      router.push(`/order-success`);
    } catch (err) {
      setError((err as Error).message);
      setBusy(false);
    }
  }

  if (!items.length)
    return (
      <div className="mt-10 rounded-3xl bg-white p-12 text-center">
        <p className="text-5xl">🌸</p>
        <p className="mt-4 font-display text-2xl text-maroon">Your basket is empty</p>
        <Link href="/shop" className="btn btn-primary mt-6">Browse flowers</Link>
      </div>
    );

  return (
    <form onSubmit={submit} className="mt-10 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
      <div className="space-y-8">
        <fieldset className="rounded-3xl bg-white p-6 ring-1 ring-maroon/10 md:p-8">
          <legend className="font-display text-2xl font-bold text-maroon">1. Your details</legend>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <label className="sm:col-span-2"><span className="text-sm font-medium">Full name *</span><input required className="input mt-1" value={form.name} onChange={set("name")} autoComplete="name" /></label>
            <label><span className="text-sm font-medium">Mobile number *</span>
              <div className="mt-1 flex"><span className="grid place-items-center rounded-l-[.9rem] border border-r-0 border-maroon/18 bg-cream px-3 text-sm font-medium text-maroon">+65</span><input required className="input rounded-l-none" inputMode="tel" value={form.phone} onChange={set("phone")} autoComplete="tel-national" placeholder="9123 4567" /></div></label>
            <label><span className="text-sm font-medium">Email</span><input type="email" className="input mt-1" value={form.email} onChange={set("email")} autoComplete="email" /></label>
          </div>
        </fieldset>

        <fieldset className="rounded-3xl bg-white p-6 ring-1 ring-maroon/10 md:p-8">
          <legend className="font-display text-2xl font-bold text-maroon">2. Delivery address in Singapore</legend>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <label className="sm:col-span-2"><span className="text-sm font-medium">Block & street *</span><input required className="input mt-1" value={form.line1} onChange={set("line1")} autoComplete="address-line1" placeholder="Blk 123 Toa Payoh Lorong 1" /></label>
            <label><span className="text-sm font-medium">Unit no.</span><input className="input mt-1" value={form.unit} onChange={set("unit")} autoComplete="address-line2" placeholder="#05-123" /></label>
            <label><span className="text-sm font-medium">Postal code *</span><input required className="input mt-1" inputMode="numeric" maxLength={6} value={form.postalCode} onChange={set("postalCode")} autoComplete="postal-code" placeholder="310123" /></label>
            <label className="sm:col-span-2"><span className="text-sm font-medium">Building / condo name</span><input className="input mt-1" value={form.building} onChange={set("building")} placeholder="Optional" /></label>
            <p className="text-xs text-ink/50 sm:col-span-2">We deliver islandwide across Singapore – HDB, condos, offices, hospitals, temples and void deck weddings.</p>
          </div>
        </fieldset>

        <fieldset className="rounded-3xl bg-white p-6 ring-1 ring-maroon/10 md:p-8">
          <legend className="font-display text-2xl font-bold text-maroon">3. When & how</legend>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <label><span className="text-sm font-medium">Delivery date</span><input type="date" min={minDate} className="input mt-1" value={form.deliveryDate} onChange={set("deliveryDate")} /></label>
            <label><span className="text-sm font-medium">Time slot</span>
              <select className="input mt-1" value={form.deliverySlot} onChange={set("deliverySlot")}>{SLOTS.map((s) => <option key={s}>{s}</option>)}</select>
            </label>
            <label className="sm:col-span-2"><span className="text-sm font-medium">Gift message (free card)</span><textarea rows={2} className="input mt-1" value={form.giftMessage} onChange={set("giftMessage")} placeholder="Happy anniversary, with love…" /></label>
            <div className="sm:col-span-2">
              <span className="text-sm font-medium">Payment</span>
              <div className="mt-2 grid gap-3 sm:grid-cols-2">
                {[["cod", "Cash on delivery", "Pay when your flowers arrive"], ["paynow", "PayNow", "Scan our PayNow QR – we’ll send it on WhatsApp"]].map(([v, t, d]) => (
                  <label key={v} className={`cursor-pointer rounded-2xl border-2 p-4 transition ${form.paymentMethod === v ? "border-marigold bg-marigold/10" : "border-maroon/10"}`}>
                    <input type="radio" name="pay" value={v} checked={form.paymentMethod === v} onChange={set("paymentMethod")} className="sr-only" />
                    <span className="block font-semibold text-maroon">{t}</span>
                    <span className="text-sm text-ink/60">{d}</span>
                  </label>
                ))}
              </div>
            </div>
            <label className="sm:col-span-2"><span className="text-sm font-medium">Notes for the florist</span><textarea rows={2} className="input mt-1" value={form.notes} onChange={set("notes")} /></label>
          </div>
        </fieldset>
      </div>

      <aside className="lg:sticky lg:top-28 lg:self-start">
        <div className="rounded-3xl bg-white p-6 ring-1 ring-maroon/10 md:p-8">
          <h2 className="font-display text-2xl font-bold text-maroon">Order summary</h2>
          <ul className="mt-5 space-y-4">
            {items.map((i) => (
              <li key={i.productId} className="flex items-center gap-3">
                <div className="relative size-14 shrink-0 overflow-hidden rounded-xl bg-cream"><ProductImage src={i.image} alt={i.name} sizes="56px" /></div>
                <div className="flex-1 text-sm"><p className="font-medium leading-snug">{i.name}</p><p className="text-ink/50">× {i.quantity}</p></div>
                <span className="font-semibold">{money(i.price * i.quantity)}</span>
              </li>
            ))}
          </ul>
          <dl className="mt-6 space-y-2 border-t border-maroon/10 pt-4 text-sm">
            <div className="flex justify-between"><dt>Subtotal</dt><dd>{money(subtotal)}</dd></div>
            <div className="flex justify-between"><dt>Delivery</dt><dd>{fee ? money(fee) : <span className="font-semibold text-leaf">FREE</span>}</dd></div>
            <div className="flex justify-between border-t border-maroon/10 pt-3 text-lg font-bold text-maroon"><dt>Total</dt><dd>{money(subtotal + fee)}</dd></div>
          </dl>
          {error && <p role="alert" className="mt-4 rounded-xl bg-kumkum/10 p-3 text-sm text-kumkum">{error}</p>}
          <button disabled={busy} className="btn btn-primary mt-6 w-full text-base disabled:opacity-60">{busy ? "Placing order…" : `Place order · ${money(subtotal + fee)}`}</button>
          <p className="mt-3 text-center text-xs text-ink/50">Final prices are confirmed by our store at checkout.</p>
        </div>
      </aside>
    </form>
  );
}

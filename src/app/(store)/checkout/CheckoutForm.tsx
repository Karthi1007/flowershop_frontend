"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useCart, useSession } from "@/store/hooks";
import { errorMessage, useCreateOrderMutation } from "@/store/api";
import ProductImage from "@/components/ProductImage";
import { isSgPhone, money, sgPhone } from "@/lib/format";
import { useDeliveryQuote } from "@/components/useDeliveryQuote";

const SLOTS = ["Early morning (6–9 AM)", "Morning (9 AM–12 PM)", "Afternoon (12–4 PM)", "Evening (4–8 PM)"];

const todayISO = () => {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
};

export default function CheckoutForm() {
  const { items, subtotal, clear } = useCart();
  const { user: u } = useSession();
  const router = useRouter();
  const [createOrder, { isLoading: busy, isSuccess: placed }] = useCreateOrderMutation();
  const [error, setError] = useState("");
  const [minDate, setMinDate] = useState("");
  const [form, setForm] = useState({
    name: "", phone: "", email: "", line1: "", unit: "", building: "", postalCode: "",
    deliveryDate: "", deliverySlot: SLOTS[1], giftMessage: "", notes: "",
  });

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- browser-only values (date, saved postal code)
    setMinDate(todayISO());
    const savedPostal = localStorage.getItem("pw_postal") || "";
    setForm((f) => ({ ...f, postalCode: f.postalCode || savedPostal }));
  }, []);
  // Pre-fill contact details for logged-in customers (session comes from Redux)
  useEffect(() => {
    if (!u) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- fill blank fields from the saved session
    setForm((f) => ({ ...f, name: f.name || u.name, email: f.email || u.email, phone: f.phone || u.phone || "" }));
  }, [u]);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  // Live, distance-based delivery charge (the server recalculates it again when the order is placed)
  const { quote, loading: quoting, error: quoteError } = useDeliveryQuote(form.postalCode, subtotal);
  const fee = quote?.fee ?? 0;
  const feeKnown = !!quote;

  // Auto-fill street & building from the postal code when the customer hasn't typed them yet
  useEffect(() => {
    if (!quote?.address) return;
    const { street, building } = quote.address;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- fill blank fields from the postal-code lookup
    setForm((f) => ({ ...f, line1: f.line1 || street, building: f.building || building }));
    if (/^\d{6}$/.test(form.postalCode)) localStorage.setItem("pw_postal", form.postalCode);
  }, [quote, form.postalCode]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!isSgPhone(form.phone)) return setError("Please enter a valid 8-digit Singapore phone number.");
    if (!/^\d{6}$/.test(form.postalCode)) return setError("Please enter a valid 6-digit Singapore postal code.");
    if (quoting) return setError("Please wait – we’re calculating your delivery charge.");
    try {
      const order = await createOrder({
        customer: { name: form.name, phone: sgPhone(form.phone), email: form.email },
        shippingAddress: { line1: form.line1, unit: form.unit, building: form.building, city: "Singapore", postalCode: form.postalCode },
        deliveryDate: form.deliveryDate || undefined,
        deliverySlot: form.deliverySlot,
        giftMessage: form.giftMessage,
        paymentMethod: "cod",
        notes: form.notes,
        items: items.map((i) => ({ productId: i.productId, quantity: i.quantity })),
      }).unwrap();
      sessionStorage.setItem("pw_last_order", JSON.stringify(order));
      clear();
      router.push(`/order-success`);
    } catch (err) {
      setError(errorMessage(err));
    }
  }

  if (!items.length && !placed)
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
            <label><span className="text-sm font-medium">Postal code *</span><input required className="input mt-1" inputMode="numeric" maxLength={6} value={form.postalCode} onChange={(e) => setForm((f) => ({ ...f, postalCode: e.target.value.replace(/\D/g, "").slice(0, 6) }))} autoComplete="postal-code" placeholder="310123" /></label>
            <div className="sm:col-span-2 rounded-2xl bg-cream/60 px-4 py-3 text-sm" aria-live="polite">
              {!/^\d{6}$/.test(form.postalCode) ? (
                <span className="text-ink/60">🛵 Enter your postal code to see the delivery charge.</span>
              ) : quoting ? (
                <span className="text-ink/60">Calculating distance from our shop…</span>
              ) : quoteError ? (
                <span className="text-kumkum">{quoteError}</span>
              ) : quote?.found ? (
                <span>📍 {quote.address?.area ? `${quote.address.area} · ` : ""}<b>{quote.distanceKm} km</b> from our shop – {quote.free ? <b className="text-leaf">FREE delivery</b> : <><b className="text-maroon">{money(quote.fee)}</b> delivery charge</>} <span className="text-ink/50">({quote.rule})</span></span>
              ) : quote ? (
                <span className="text-ink/70">We couldn’t pinpoint this postal code – standard delivery <b>{money(quote.fee)}</b> applies.</span>
              ) : null}
            </div>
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
              <div className="mt-2 flex items-center gap-3 rounded-2xl border-2 border-marigold bg-marigold/10 p-4">
                <span className="text-2xl">💵</span>
                <span>
                  <span className="block font-semibold text-maroon">Cash on delivery</span>
                  <span className="text-sm text-ink/60">Pay in cash when your flowers arrive. No online payment needed.</span>
                </span>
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
            <div className="flex justify-between gap-3">
              <dt>Delivery{quote?.found ? <span className="text-ink/50"> · {quote.distanceKm} km</span> : null}</dt>
              <dd>{!feeKnown ? <span className="text-ink/50">{quoting ? "Calculating…" : "Enter postal code"}</span> : fee ? money(fee) : <span className="font-semibold text-leaf">FREE</span>}</dd>
            </div>
            <div className="flex justify-between border-t border-maroon/10 pt-3 text-lg font-bold text-maroon"><dt>Total</dt><dd>{money(subtotal + fee)}</dd></div>
          </dl>
          {error && <p role="alert" className="mt-4 rounded-xl bg-kumkum/10 p-3 text-sm text-kumkum">{error}</p>}
          <button disabled={busy || quoting || placed} className="btn btn-primary mt-6 w-full text-base disabled:opacity-60">{busy ? "Placing order…" : feeKnown ? `Place order · ${money(subtotal + fee)}` : "Place order"}</button>
          <p className="mt-3 text-center text-xs text-ink/50">💵 Cash on delivery · delivery charge based on distance from our shop</p>
        </div>
      </aside>
    </form>
  );
}

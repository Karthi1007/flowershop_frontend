"use client";
import Link from "next/link";
import { useCart } from "@/store/hooks";
import ProductImage from "./ProductImage";
import { money } from "@/lib/format";
import type { DeliverySettings } from "@/lib/delivery";
import DeliveryChecker from "./DeliveryChecker";

export default function CartDrawer({ delivery }: { delivery: DeliverySettings }) {
  const { items, open, setOpen, setQty, remove, subtotal } = useCart();
  const toFree = delivery.freeAboveAmount > 0 ? Math.max(0, delivery.freeAboveAmount - subtotal) : 0;
  const pct = delivery.freeAboveAmount > 0 ? Math.min(100, (subtotal / delivery.freeAboveAmount) * 100) : 0;

  return (
    <div className={`fixed inset-0 z-50 ${open ? "" : "pointer-events-none"}`} aria-hidden={!open}>
      <div className={`absolute inset-0 bg-maroon-deep/50 backdrop-blur-sm transition ${open ? "opacity-100" : "opacity-0"}`} onClick={() => setOpen(false)} />
      <aside
        role="dialog"
        aria-label="Shopping cart"
        className={`absolute right-0 top-0 flex h-full w-[420px] max-w-full flex-col bg-ivory shadow-2xl transition-transform duration-300 ${open ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex items-center justify-between border-b border-maroon/10 px-6 py-5">
          <h2 className="font-display text-2xl font-bold text-maroon">Your Flower Basket</h2>
          <button onClick={() => setOpen(false)} className="text-3xl leading-none text-maroon" aria-label="Close cart">×</button>
        </div>

        {items.length > 0 && delivery.freeAboveAmount > 0 && (
          <div className="px-6 pt-4">
            <p className="text-sm text-ink/70">
              {toFree > 0 ? <>Add <b className="text-kumkum">{money(toFree)}</b> more for <b>free delivery anywhere</b> 🌼</> : <>Yay! You’ve unlocked <b className="text-leaf">free delivery</b> 🎉</>}
            </p>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-cream">
              <div className="h-full rounded-full bg-gradient-to-r from-marigold to-kumkum transition-all" style={{ width: `${pct}%` }} />
            </div>
          </div>
        )}

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="grid h-full place-items-center text-center">
              <div>
                <div className="text-6xl">🌸</div>
                <p className="mt-4 font-display text-2xl text-maroon">Your basket is empty</p>
                <p className="mt-1 text-ink/60">Fresh garlands & bouquets are waiting.</p>
                <Link href="/shop" onClick={() => setOpen(false)} className="btn btn-primary mt-6">Browse flowers</Link>
              </div>
            </div>
          ) : (
            <ul className="space-y-4">
              {items.map((i) => (
                <li key={i.productId} className="flex gap-4 rounded-2xl bg-white p-3 ring-1 ring-maroon/5">
                  <div className="relative size-20 shrink-0 overflow-hidden rounded-xl bg-cream">
                    <ProductImage src={i.image} alt={i.name} sizes="80px" />
                  </div>
                  <div className="flex flex-1 flex-col">
                    <Link href={`/products/${i.slug}`} onClick={() => setOpen(false)} className="font-medium leading-snug text-maroon-deep hover:text-kumkum">{i.name}</Link>
                    <span className="text-sm font-semibold text-maroon">{money(i.price)}</span>
                    <div className="mt-auto flex items-center justify-between">
                      <div className="flex items-center rounded-full border border-maroon/15">
                        <button className="size-8" onClick={() => setQty(i.productId, i.quantity - 1)} aria-label="Decrease">−</button>
                        <span className="w-6 text-center text-sm">{i.quantity}</span>
                        <button className="size-8" onClick={() => setQty(i.productId, i.quantity + 1)} aria-label="Increase">+</button>
                      </div>
                      <button onClick={() => remove(i.productId)} className="text-xs text-ink/50 underline hover:text-kumkum">Remove</button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
          {items.length > 0 && (
            <div className="mt-5">
              <DeliveryChecker settings={delivery} subtotal={subtotal} compact />
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-maroon/10 bg-white px-6 py-5">
            <div className="flex justify-between text-lg">
              <span>Subtotal</span>
              <b className="text-maroon">{money(subtotal)}</b>
            </div>
            <Link href="/checkout" onClick={() => setOpen(false)} className="btn btn-primary mt-4 w-full">Checkout securely →</Link>
            <p className="mt-2 text-center text-xs text-ink/50">💵 Cash on delivery · delivery charge confirmed at checkout</p>
          </div>
        )}
      </aside>
    </div>
  );
}

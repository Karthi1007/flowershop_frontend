"use client";
import { useState } from "react";
import { useCart } from "./CartProvider";

type P = { _id: string; slug: string; name: string; price: number; images: string[]; stock: number };

export default function AddToCart({ product, compact = false }: { product: P; compact?: boolean }) {
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const out = product.stock <= 0;
  const item = { productId: product._id, slug: product.slug, name: product.name, price: product.price, image: product.images?.[0] };

  if (compact)
    return (
      <button
        disabled={out}
        onClick={(e) => {
          e.preventDefault();
          add(item);
        }}
        className="grid size-11 place-items-center rounded-full bg-maroon text-ivory shadow-lg transition hover:scale-110 hover:bg-kumkum disabled:opacity-40"
        aria-label={`Add ${product.name} to cart`}
      >
        <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 5v14M5 12h14" strokeLinecap="round" /></svg>
      </button>
    );

  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="flex items-center rounded-full border border-maroon/20 bg-white">
        <button className="size-11 text-xl text-maroon" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity">−</button>
        <span className="w-8 text-center font-semibold" aria-live="polite">{qty}</span>
        <button className="size-11 text-xl text-maroon" onClick={() => setQty((q) => Math.min(product.stock || 1, q + 1))} aria-label="Increase quantity">+</button>
      </div>
      <button disabled={out} onClick={() => add(item, qty)} className="btn btn-primary flex-1 sm:flex-none disabled:opacity-50">
        {out ? "Sold out for today" : "Add to cart"}
      </button>
    </div>
  );
}

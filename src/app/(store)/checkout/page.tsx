import type { Metadata } from "next";
import CheckoutForm from "./CheckoutForm";

export const metadata: Metadata = { title: "Checkout", robots: { index: false, follow: false } };

export default function CheckoutPage() {
  return (
    <div className="kolam min-h-[70vh]">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <h1 className="font-display text-5xl font-bold text-maroon">Checkout</h1>
        <p className="mt-2 text-ink/60">Almost there – tell us where your flowers should go.</p>
        <CheckoutForm />
      </div>
    </div>
  );
}

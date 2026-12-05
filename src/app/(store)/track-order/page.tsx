import type { Metadata } from "next";
import TrackOrder from "./TrackOrder";

export const metadata: Metadata = {
  title: "Track Your Flower Order",
  description: "Track the status of your flower garland or bouquet order using your order number and mobile number.",
  alternates: { canonical: "/track-order" },
};

export default function Page() {
  return (
    <div className="kolam min-h-[60vh]">
      <div className="mx-auto max-w-xl px-4 py-16">
        <h1 className="text-center font-display text-5xl font-bold text-maroon">Track your order</h1>
        <p className="mt-2 text-center text-ink/60">Enter the order number from your confirmation and your mobile number.</p>
        <TrackOrder />
      </div>
    </div>
  );
}

import type { Metadata } from "next";
import { site } from "@/lib/site";
import { getDeliverySettings } from "@/lib/api";
import { chargeTable } from "@/lib/delivery";
import { money } from "@/lib/format";

export const metadata: Metadata = { title: "Terms, Delivery & Refund Policy", alternates: { canonical: "/terms" } };

export default async function Terms() {
  const delivery = await getDeliverySettings();
  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="font-display text-5xl font-bold text-maroon">Terms, delivery & refunds</h1>
      <div className="prose-petal mt-8">
        <h2>Delivery</h2>
        <ul>
          <li>Same-day islandwide delivery across Singapore for orders placed before {site.sameDayCutoff}</li>
          <li>
            Delivery charges depend on the straight-line distance from our {delivery.shopLabel} shop to your postal code:{" "}
            {chargeTable(delivery).map((r) => `${r.label} – ${r.fee}`).join("; ")}
            {delivery.freeAboveAmount > 0 ? `; orders of ${money(delivery.freeAboveAmount)} or more are delivered free` : ""}
          </li>
          <li>Payment is cash on delivery only</li>
          <li>Delivery slots are a best-effort window; Deepavali, Thaipusam and Valentine’s Day may see slight delays</li>
          <li>Prices are in Singapore dollars (SGD)</li>
        </ul>
        <h2>Substitutions</h2>
        <p>Flowers are natural and seasonal. If a flower is unavailable we may substitute it with one of equal or higher value while keeping the design and colours.</p>
        <h2>Cancellations & refunds</h2>
        <p>
          You can cancel free of charge before preparation begins. Because flowers are perishable, prepared or delivered orders are not refundable, but if
          you receive damaged or wilted flowers please send us a photo within 2 hours of delivery and we will replace them.
        </p>
        <h2>Contact</h2>
        <p>{site.phone} · {site.email}</p>
      </div>
    </div>
  );
}

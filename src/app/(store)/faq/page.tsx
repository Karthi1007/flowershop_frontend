import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import Faq from "@/components/Faq";
import { homeFaqs } from "@/lib/content";
import { getDeliverySettings } from "@/lib/api";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "FAQs – Flower Delivery, Garlands & Orders",
  description: `Answers to common questions about flower garland orders, same-day delivery, payments, freshness and custom wedding garlands at ${site.name}.`,
  alternates: { canonical: "/faq" },
};

const more = [
  { q: "What areas do you deliver to?", a: `We deliver islandwide across Singapore, including ${site.serviceAreas.join(", ")}. Sentosa and offshore locations – please WhatsApp us.` },
  { q: "Can I cancel or change my order?", a: "Orders can be changed or cancelled free of charge until our florists begin preparing them. Since flowers are perishable, prepared orders cannot be refunded – but we will always make it right if there is a quality issue." },
  { q: "Do you take bulk orders for temples and events?", a: "Yes, we supply temples, community clubs, function halls and corporate events across Singapore, including Deepavali and Thaipusam bulk orders. Use the contact form or WhatsApp us for bulk pricing." },
  { q: "Will my bouquet look exactly like the picture?", a: "We match the design closely. Occasionally a flower may be substituted with one of equal or higher value depending on seasonal availability – we will always keep the look and colours." },
];

export default async function FaqPage() {
  const delivery = await getDeliverySettings();
  return (
    <div className="kolam">
      <div className="mx-auto max-w-4xl px-4 py-12">
        <Breadcrumbs items={[{ name: "FAQs", href: "/faq" }]} />
        <h1 className="mt-6 font-display text-5xl font-bold text-maroon">Frequently asked questions</h1>
        <div className="mt-10"><Faq items={[...homeFaqs(delivery), ...more]} /></div>
      </div>
    </div>
  );
}

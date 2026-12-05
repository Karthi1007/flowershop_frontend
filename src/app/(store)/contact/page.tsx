import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import EnquiryForm from "../wedding-flower-decoration/EnquiryForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `Contact Us – Florist in ${site.address.city}`,
  description: `Contact ${site.name} for flower garlands, bouquets, wedding decoration and bulk orders. Call ${site.phone} or WhatsApp us.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const tel = site.phone.replace(/\s/g, "");
  return (
    <div className="kolam">
      <div className="mx-auto max-w-7xl px-4 py-12">
        <Breadcrumbs items={[{ name: "Contact", href: "/contact" }]} />
        <h1 className="mt-6 font-display text-5xl font-bold text-maroon md:text-6xl">Let’s talk flowers</h1>
        <p className="mt-3 max-w-2xl text-lg text-ink/70">Bulk orders, custom garlands, temple supplies or a quick question – we’re here from 5 AM every day.</p>
        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_1.3fr]">
          <div className="space-y-4">
            {[
              ["📞", "Call us", site.phone, `tel:${tel}`],
              ["💬", "WhatsApp", "Chat with our florist", `https://wa.me/${site.whatsapp}`],
              ["✉️", "Email", site.email, `mailto:${site.email}`],
            ].map(([i, t, v, href]) => (
              <a key={t} href={href} className="flex items-center gap-4 rounded-3xl bg-white p-6 ring-1 ring-maroon/10 transition hover:ring-marigold">
                <span className="grid size-14 place-items-center rounded-full bg-cream text-2xl">{i}</span>
                <span><span className="block text-sm text-ink/60">{t}</span><span className="font-display text-xl font-bold text-maroon">{v}</span></span>
              </a>
            ))}
            <div className="rounded-3xl bg-maroon p-6 text-ivory">
              <p className="text-sm text-ivory/70">Visit our shop</p>
              <address className="mt-1 not-italic font-display text-xl">{site.address.street}, {site.address.city}, {site.address.region} – {site.address.postalCode}</address>
              <p className="mt-2 text-sm text-ivory/70">Open daily 5:00 AM – 10:00 PM</p>
            </div>
          </div>
          <EnquiryForm defaultType="Other" />
        </div>
      </div>
    </div>
  );
}

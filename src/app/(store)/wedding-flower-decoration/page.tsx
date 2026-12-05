import type { Metadata } from "next";
import Image from "next/image";
import Breadcrumbs from "@/components/Breadcrumbs";
import SectionHeading from "@/components/SectionHeading";
import Faq from "@/components/Faq";
import Toran from "@/components/Toran";
import JsonLd from "@/components/JsonLd";
import EnquiryForm from "./EnquiryForm";
import { absoluteUrl, site } from "@/lib/site";

export const metadata: Metadata = {
  title: `Wedding Flower Decoration & Kalyana Malai in ${site.address.city}`,
  description: `Custom wedding garlands, bridal jada, mandap, stage and car flower decoration in ${site.address.city}. Get a free quote from ${site.name} within 24 hours.`,
  keywords: ["wedding flower decoration Singapore", "Indian wedding decoration Singapore", "void deck wedding decoration", "mandap decoration Singapore", "wedding garland Singapore", "kalyana malai", "bridal jada Singapore", "ROM flowers Singapore", "wedding car flower decoration"],
  alternates: { canonical: "/wedding-flower-decoration" },
};

const services = [
  ["💐", "Kalyana malai & varmala", "Thick rose, jasmine, tuberose or orchid garlands sized to the couple, with zari or pearl tassels."],
  ["👰", "Bridal jada & veni", "Full-length jasmine jada, rose veni and hair accessories, fitted to the bride’s braid on the day."],
  ["🛕", "Mandap & stage decor", "Fresh flower mandaps, backdrops, thoranam and entrance arches for temple halls, void decks, community clubs and hotel ballrooms."],
  ["🚗", "Wedding car decoration", "Elegant fresh rose and orchid car decoration for the groom’s arrival and bride’s send-off."],
  ["🪔", "Pooja & homam flowers", "Complete flower requirements for ganapathi homam, vratham, nichayathartham and seemantham."],
  ["💐", "ROM solemnisation", "Bridal posy, buttonholes, garlands and table flowers for your ROM ceremony – at the Registry or your own venue."],
];

const faqs = [
  { q: "How early should we book wedding flowers?", a: "We recommend booking 2–4 weeks before the wedding for decoration, and at least 3 days before for garlands and bridal jada. Peak muhurtham dates fill up fast." },
  { q: "Do you provide a free quotation?", a: "Yes. Share your date, venue and requirements through the form and we will send a detailed quotation, with reference photos, within 24 hours." },
  { q: "Can you match flowers to our wedding colours?", a: "Absolutely – we customise flower types and colours to match your saree, venue theme and traditions." },
];

export default function WeddingPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-maroon-deep text-ivory">
        <div className="kolam-light absolute inset-0" />
        <Toran className="relative" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-20 pt-4 lg:grid-cols-2">
          <div>
            <div className="[&_*]:!text-ivory/70"><Breadcrumbs items={[{ name: "Wedding Flower Decoration", href: "/wedding-flower-decoration" }]} /></div>
            <h1 className="mt-6 font-display text-5xl font-bold leading-none md:text-7xl">
              Wedding flowers, <span className="italic text-marigold">woven with tradition</span>
            </h1>
            <p className="mt-3 font-tamil text-xl text-gold-light" lang="ta">மங்கள மலர் அலங்காரம்</p>
            <p className="mt-6 max-w-xl text-lg text-ivory/80">
              From the kalyana malai you exchange at the muhurtham to the jasmine jada, mandap and car decoration – {site.shortName} crafts every
              wedding flower fresh in {site.neighbourhood}, on the day, for temple, void deck, hotel and ROM weddings across Singapore.
            </p>
            <a href="#enquiry" className="btn btn-gold mt-8">Get a free quote</a>
          </div>
          <div className="relative mx-auto aspect-square w-full max-w-md">
            <div className="arch absolute inset-0 overflow-hidden border-8 border-gold/40">
              <Image src="/images/products/g-wedding-pink.svg" alt="Pink rose and jasmine wedding varmala" fill unoptimized priority className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-24">
        <SectionHeading eyebrow="What we do" title={<>Complete wedding <span className="italic text-kumkum">flower services</span></>} />
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map(([i, t, d]) => (
            <article key={t} className="rounded-3xl border border-maroon/10 bg-white p-8 transition hover:-translate-y-1 hover:shadow-xl">
              <span className="text-4xl">{i}</span>
              <h2 className="mt-4 font-display text-2xl font-bold text-maroon">{t}</h2>
              <p className="mt-2 text-ink/65">{d}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="enquiry" className="kolam scroll-mt-28 py-24">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 lg:grid-cols-2">
          <div>
            <SectionHeading center={false} eyebrow="Free quotation" title={<>Tell us about your <span className="italic text-kumkum">big day</span></>}>
              Share a few details and our wedding florist will call you within 24 hours with ideas, photos and a transparent quote.
            </SectionHeading>
            <div className="mt-10"><Faq items={faqs} /></div>
          </div>
          <EnquiryForm />
        </div>
      </section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: "Wedding flower decoration",
          provider: { "@id": absoluteUrl("/#business") },
          areaServed: site.serviceAreas,
          url: absoluteUrl("/wedding-flower-decoration"),
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "Wedding flower services",
            itemListElement: services.map(([, t, d]) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: t, description: d } })),
          },
        }}
      />
    </>
  );
}

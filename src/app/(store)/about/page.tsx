import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import SectionHeading from "@/components/SectionHeading";
import { site } from "@/lib/site";
import { getDeliverySettings } from "@/lib/api";
import { freeDeliveryText } from "@/lib/delivery";

export const metadata: Metadata = {
  title: "About Us – Traditional Indian Florists in Little India, Singapore",
  description: `The story of ${site.name}: a family of florists in Little India hand-stringing fresh flower garlands, wedding malai and bouquets for Singapore.`,
  alternates: { canonical: "/about" },
};

export default async function AboutPage() {
  const delivery = await getDeliverySettings();
  return (
    <div className="kolam">
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-12 lg:grid-cols-2">
        <div>
          <Breadcrumbs items={[{ name: "Our story", href: "/about" }]} />
          <h1 className="mt-6 font-display text-5xl font-bold leading-none text-maroon md:text-7xl">Rooted in tradition, <span className="italic text-kumkum">blooming every dawn</span></h1>
          <p className="mt-3 font-tamil text-xl text-gold" lang="ta">ஒவ்வொரு மலரிலும் ஒரு பக்தி</p>
          <div className="prose-petal mt-8">
            <p>
              {site.name} began with a simple belief – that flowers offered to God, exchanged at weddings and gifted to loved ones should be as fresh as the
              morning they were picked. What started as a small garland stall in {site.neighbourhood} is today an online flower shop serving families across Singapore.
            </p>
            <p>
              Our malai artisans still string every garland by hand, the traditional way. We source jasmine, roses, marigold, lotus and tuberose fresh at
              dawn, and nothing is made in advance. That’s why our garlands stay full, fragrant and beautiful through the longest ceremonies.
            </p>
            <p>
              Today we combine that craft with the convenience of online ordering, same-day delivery and custom designs – so you can order a wedding
              kalyana malai, a jasmine gajra or a rose bouquet from your phone, and receive it fresh at your door.
            </p>
          </div>
        </div>
        <div className="arch relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden border-8 border-white shadow-2xl">
          <Image src="/images/products/g-marigold.svg" alt="Hand-strung marigold garland" fill unoptimized className="object-cover" />
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-16">
        <SectionHeading eyebrow="What we stand for" title="Our promise" />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {[
            ["Freshness first", "Every order is made on the day of delivery. No refrigerated, pre-made stock."],
            ["Hand-crafted", "Garlands, gajra and jada strung by skilled artisans using traditional techniques."],
            ["Honest pricing", `Clear prices in SGD including GST, ${freeDeliveryText(delivery).toLowerCase()}, simple distance-based delivery beyond that and cash on delivery.`],
          ].map(([t, d]) => (
            <div key={t} className="rounded-3xl bg-white p-8 ring-1 ring-maroon/10">
              <h2 className="font-display text-2xl font-bold text-maroon">{t}</h2>
              <p className="mt-2 text-ink/65">{d}</p>
            </div>
          ))}
        </div>
        <div className="mt-12 text-center"><Link href="/shop" className="btn btn-primary">Shop our flowers</Link></div>
      </section>
    </div>
  );
}

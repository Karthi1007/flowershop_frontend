import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import Link from "next/link";
import { getCategories, getCategory, getDeliverySettings, getProducts } from "@/lib/api";
import { freeDeliveryText } from "@/lib/delivery";
import ProductCard from "@/components/ProductCard";
import Breadcrumbs from "@/components/Breadcrumbs";
import Toran from "@/components/Toran";
import JsonLd from "@/components/JsonLd";
import Faq from "@/components/Faq";
import { absoluteUrl, site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const cats = await getCategories();
  return cats.length ? cats.map((c) => ({ slug: c.slug })) : [{ slug: "wedding-garlands" }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = await getCategory(slug);
  if (!c) return { title: "Collection not found", robots: { index: false } };
  const title = c.metaTitle || `${c.name} Online`;
  const description = c.metaDescription || c.description?.slice(0, 160);
  return {
    title,
    description,
    keywords: c.keywords,
    alternates: { canonical: `/collections/${c.slug}` },
    openGraph: { title: `${title} | ${site.shortName}`, description, url: absoluteUrl(`/collections/${c.slug}`), images: c.image && !c.image.endsWith(".svg") ? [c.image] : undefined },
  };
}

export default function CollectionPage({ params }: Props) {
  return (
    <Suspense fallback={<div className="mx-auto h-[60vh] max-w-7xl animate-pulse px-4 py-16" />}>
      <Collection params={params} />
    </Suspense>
  );
}

async function Collection({ params }: Props) {
  const { slug } = await params;
  const [category, products, delivery] = await Promise.all([getCategory(slug), getProducts({ category: slug, limit: 48 }), getDeliverySettings()]);
  if (!category) notFound();

  const faqs = [
    { q: `How early should I order ${category.name.toLowerCase()}?`, a: `Most ${category.name.toLowerCase()} can be delivered the same day if ordered before ${site.sameDayCutoff}. For weddings, bulk or customised orders please book 2–3 days ahead so we can source the best flowers.` },
    { q: `Do you deliver ${category.name.toLowerCase()} islandwide in Singapore?`, a: `Yes – we deliver to ${site.serviceAreas.join(", ")} and nearby localities. ${freeDeliveryText(delivery)}; further away a small distance-based charge applies – check yours by postal code before you order.` },
    { q: "Can I request a custom design?", a: "Of course. Message us on WhatsApp with a photo or describe the colours, flowers and size you have in mind and our florists will make it for you." },
  ];

  return (
    <>
      <section className="kolam relative overflow-hidden">
        <Toran />
        <div className="mx-auto max-w-7xl px-4 pb-14 pt-4">
          <Breadcrumbs items={[{ name: "Shop", href: "/shop" }, { name: category.name, href: `/collections/${category.slug}` }]} />
          <div className="mt-6 max-w-3xl">
            <p className="eyebrow">{category.tagline}</p>
            <h1 className="mt-3 font-display text-5xl font-bold leading-none text-maroon md:text-7xl">{category.name}</h1>
            <p className="mt-5 text-lg leading-relaxed text-ink/75">{category.description}</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12">
        <p className="text-sm text-ink/60">{products.total} handcrafted designs</p>
        {products.items.length ? (
          <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-3 lg:grid-cols-4">
            {products.items.map((p, i) => <ProductCard key={p._id} product={p} priority={i < 4} />)}
          </div>
        ) : (
          <p className="mt-8 rounded-2xl bg-white p-10 text-center text-ink/60">New designs are being added – <Link className="text-kumkum underline" href="/contact">ask us</Link> for today’s availability.</p>
        )}
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-12 lg:grid-cols-2">
        <div className="prose-petal">
          <h2>Why order {category.name.toLowerCase()} from {site.shortName}?</h2>
          <p>
            Every piece in our {category.name.toLowerCase()} collection is made to order in our {site.neighbourhood} workshop on the morning of delivery. We use hand-picked flowers,
            traditional stringing techniques and breathable packaging, so what reaches you looks and smells just as it did on our florist’s table.
          </p>
          <ul>
            <li>Made fresh the same day – never pre-made or refrigerated stock</li>
            <li>Same-day islandwide delivery in Singapore for orders before {site.sameDayCutoff}</li>
            <li>Custom sizes, colours and flowers on request</li>
            <li>{freeDeliveryText(delivery)} · cash on delivery</li>
          </ul>
          {category.keywords?.length ? <p className="text-sm text-ink/50">Popular searches: {category.keywords.join(" · ")}</p> : null}
        </div>
        <Faq items={faqs} />
      </section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: category.name,
          description: category.description,
          url: absoluteUrl(`/collections/${category.slug}`),
          mainEntity: {
            "@type": "ItemList",
            itemListElement: products.items.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: absoluteUrl(`/products/${p.slug}`), name: p.name })),
          },
        }}
      />
    </>
  );
}

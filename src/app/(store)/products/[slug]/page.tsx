import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import Link from "next/link";
import { getDeliverySettings, getProduct, getProductSlugs } from "@/lib/api";
import DeliveryChecker from "@/components/DeliveryChecker";
import ProductImage from "@/components/ProductImage";
import ProductCard from "@/components/ProductCard";
import AddToCart from "@/components/AddToCart";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import { categoryOf, discount, money } from "@/lib/format";
import { absoluteUrl, site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const slugs = await getProductSlugs();
  return slugs.length ? slugs.map((s) => ({ slug: s.slug })) : [{ slug: "pure-jasmine-malli-garland" }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const data = await getProduct(slug);
  if (!data) return { title: "Product not found", robots: { index: false } };
  const p = data.product;
  const cat = categoryOf(p);
  const title = p.metaTitle || `${p.name} – Buy Online${cat ? ` | ${cat.name}` : ""}`;
  const description = p.metaDescription || `${p.shortDescription ?? ""} Order online at ${money(p.price)} with same-day islandwide delivery in Singapore.`.trim();
  const img = p.images?.[0];
  return {
    title,
    description,
    keywords: [...(p.keywords || []), ...p.flowers.map((f) => `${f.toLowerCase()} online`), ...p.occasions.map((o) => `${o.toLowerCase()} flowers`)],
    alternates: { canonical: `/products/${p.slug}` },
    openGraph: { type: "website", title, description, url: absoluteUrl(`/products/${p.slug}`), images: img && !img.endsWith(".svg") ? [img] : undefined },
  };
}

export default function ProductPage({ params }: Props) {
  return (
    <Suspense fallback={<div className="mx-auto h-[70vh] max-w-7xl animate-pulse px-4 py-16" />}>
      <ProductDetail params={params} />
    </Suspense>
  );
}

async function ProductDetail({ params }: Props) {
  const { slug } = await params;
  const [data, delivery] = await Promise.all([getProduct(slug), getDeliverySettings()]);
  if (!data) notFound();
  const { product: p, related } = data;
  const cat = categoryOf(p);
  const off = discount(p.price, p.mrp);

  return (
    <div className="kolam">
      <div className="mx-auto max-w-7xl px-4 pt-8">
        <Breadcrumbs items={[...(cat ? [{ name: cat.name, href: `/collections/${cat.slug}` }] : [{ name: "Shop", href: "/shop" }]), { name: p.name, href: `/products/${p.slug}` }]} />
      </div>

      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-10 lg:grid-cols-2">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div className="arch relative aspect-[4/5] overflow-hidden border-8 border-white bg-cream shadow-[0_40px_70px_-40px_rgb(74_13_30/.6)]">
            <ProductImage src={p.images[0]} alt={`${p.name} – fresh ${p.flowers.join(", ").toLowerCase()}`} sizes="(max-width:1024px) 100vw, 50vw" priority />
          </div>
          {p.images.length > 1 && (
            <div className="mt-4 grid grid-cols-4 gap-3">
              {p.images.slice(1, 5).map((src, i) => (
                <div key={src} className="relative aspect-square overflow-hidden rounded-2xl bg-cream">
                  <ProductImage src={src} alt={`${p.name} view ${i + 2}`} sizes="25vw" />
                </div>
              ))}
            </div>
          )}
        </div>

        <div>
          {cat && <Link href={`/collections/${cat.slug}`} className="eyebrow hover:text-kumkum">{cat.name}</Link>}
          <h1 className="mt-3 font-display text-4xl font-bold leading-tight text-maroon md:text-5xl">{p.name}</h1>
          {p.rating ? (
            <p className="mt-3 text-sm text-ink/70"><span className="text-marigold">★★★★★</span> {p.rating.toFixed(1)} · {p.reviewCount} happy customers</p>
          ) : null}
          <div className="mt-6 flex items-end gap-3">
            <span className="font-display text-5xl font-bold text-maroon">{money(p.price)}</span>
            {off > 0 && (
              <>
                <span className="pb-1.5 text-xl text-ink/40 line-through">{money(p.mrp!)}</span>
                <span className="mb-2 rounded-full bg-kumkum px-3 py-1 text-xs font-bold text-ivory">Save {off}%</span>
              </>
            )}
          </div>
          <p className="mt-1 text-xs text-ink/50">Price in SGD, inclusive of GST</p>
          {p.shortDescription && <p className="mt-6 text-lg leading-relaxed text-ink/75">{p.shortDescription}</p>}

          <div className="mt-8"><AddToCart product={p} /></div>
          {p.stock > 0 && p.stock <= 5 && <p className="mt-3 text-sm font-medium text-kumkum">Only {p.stock} left for today – order soon!</p>}

          <dl className="mt-8 grid grid-cols-2 gap-4 rounded-3xl bg-white p-6 ring-1 ring-maroon/10">
            {[
              ["Flowers", p.flowers.join(", ")],
              ["Size", p.size],
              ["Colour", p.color],
              ["Perfect for", p.occasions.join(", ")],
            ].filter(([, v]) => v).map(([k, v]) => (
              <div key={k}>
                <dt className="text-xs uppercase tracking-widest text-saffron">{k}</dt>
                <dd className="mt-1 font-medium text-maroon-deep">{v}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-6"><DeliveryChecker settings={delivery} subtotal={p.price} /></div>

          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {[["🌅", "Strung this morning"], ["🛵", "Same-day delivery"], ["💵", "Cash on delivery"]].map(([i, t]) => (
              <div key={t} className="flex items-center gap-2 rounded-2xl bg-cream/70 px-4 py-3 text-sm font-medium text-maroon"><span className="text-xl">{i}</span>{t}</div>
            ))}
          </div>

          <a
            href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(`Hi, I'm interested in "${p.name}" (${absoluteUrl(`/products/${p.slug}`)})`)}`}
            target="_blank" rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-leaf hover:underline"
          >
            💬 Need it customised? Chat with our florist on WhatsApp
          </a>

          {p.description && (
            <div className="prose-petal mt-10 border-t border-maroon/10 pt-8">
              <h2>About this {cat?.name.toLowerCase().replace(/s$/, "") || "design"}</h2>
              {p.description.split(/\n\n+/).map((para, i) => <p key={i}>{para}</p>)}
            </div>
          )}
        </div>
      </section>

      {related.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-16">
          <h2 className="font-display text-4xl font-bold text-maroon">You may also love</h2>
          <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-12 lg:grid-cols-4">
            {related.map((r) => <ProductCard key={r._id} product={r} />)}
          </div>
        </section>
      )}

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: p.name,
          description: p.shortDescription || p.description,
          sku: p._id,
          image: p.images.map((i) => absoluteUrl(i)),
          brand: { "@type": "Brand", name: site.name },
          category: cat?.name,
          color: p.color,
          offers: {
            "@type": "Offer",
            url: absoluteUrl(`/products/${p.slug}`),
            priceCurrency: "SGD",
            price: p.price,
            availability: p.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
            itemCondition: "https://schema.org/NewCondition",
            seller: { "@id": absoluteUrl("/#business") },
            areaServed: { "@type": "Country", name: "Singapore" },
          },
        }}
      />
    </div>
  );
}

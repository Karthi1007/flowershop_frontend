import Link from "next/link";
import Image from "next/image";
import { getCategories, getDeliverySettings, getProducts } from "@/lib/api";
import ProductCard from "@/components/ProductCard";
import SectionHeading from "@/components/SectionHeading";
import Toran from "@/components/Toran";
import PetalRain from "@/components/PetalRain";
import Faq from "@/components/Faq";
import { flowerNames, homeFaqs, occasions } from "@/lib/content";
import { site } from "@/lib/site";

export default async function HomePage() {
  const [categories, featured, bestsellers, delivery] = await Promise.all([
    getCategories(),
    getProducts({ featured: true, limit: 8 }),
    getProducts({ bestseller: true, limit: 4, sort: "rating" }),
    getDeliverySettings(),
  ]);

  return (
    <>
      {/* ───────────── HERO ───────────── */}
      <section className="kolam relative overflow-hidden">
        <Toran className="relative z-10" />
        <PetalRain />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-20 pt-6 lg:grid-cols-[1.1fr_1fr] lg:pt-10">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-marigold/40 bg-white/70 px-4 py-1.5 text-sm font-medium text-saffron backdrop-blur">
              <span className="size-2 animate-pulse rounded-full bg-leaf" /> Strung fresh this morning in {site.neighbourhood}, Singapore
            </p>
            <h1 className="mt-6 font-display text-5xl font-bold leading-[0.95] text-maroon sm:text-6xl xl:text-7xl">
              Singapore’s fresh <span className="italic text-kumkum">garlands</span>
              <br />& bouquets, <span className="relative whitespace-nowrap">
                hand-tied
                <svg viewBox="0 0 220 18" className="absolute -bottom-2 left-0 w-full" aria-hidden><path d="M2 12 Q55 2 110 10 T218 8" stroke="#F29F05" strokeWidth="5" fill="none" strokeLinecap="round" /></svg>
              </span>{" "}
              at dawn.
            </h1>
            <p className="mt-7 font-tamil text-xl text-gold" lang="ta">பூக்களின் உலகம் – உங்கள் வீட்டு வாசலில்</p>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/75">
              From fragrant <strong className="font-semibold text-maroon">jasmine malli garlands</strong> and grand{" "}
              <strong className="font-semibold text-maroon">wedding kalyana malai</strong> to designer rose bouquets and daily pooja flowers –{" "}
              {site.name} brings temple-fresh flowers to your doorstep.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/shop" className="btn btn-primary text-base">Shop fresh flowers →</Link>
              <Link href="/collections/wedding-garlands" className="btn btn-outline text-maroon text-base">Wedding garlands</Link>
            </div>
            <dl className="mt-10 grid max-w-lg grid-cols-3 gap-6">
              {[
                ["5 AM", "Strung daily"],
                ["Islandwide", "Same-day delivery"],
                [`${delivery.freeRadiusKm} km`, "Free delivery radius"],
              ].map(([n, l]) => (
                <div key={l}>
                  <dt className="font-display text-3xl font-bold text-maroon">{n}</dt>
                  <dd className="text-sm text-ink/60">{l}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="absolute -inset-6 rounded-full bg-gradient-to-br from-marigold/30 via-blush/40 to-transparent blur-3xl" />
            <div className="arch relative aspect-[4/5] overflow-hidden border-[10px] border-white bg-cream shadow-[0_50px_80px_-40px_rgb(74_13_30/.6)]">
              <Image src="/images/products/g-wedding-rose.svg" alt="Red rose and jasmine wedding garland – kalyana malai" fill priority unoptimized className="animate-sway origin-top object-cover" />
            </div>
            {/* rotating seal */}
            <div className="absolute -left-2 top-6 size-28 md:-left-6 md:top-10 md:size-36">
              <svg viewBox="0 0 120 120" className="size-full animate-[spin_18s_linear_infinite]" aria-hidden>
                <defs><path id="circ" d="M60 60 m-46 0 a46 46 0 1 1 92 0 a46 46 0 1 1 -92 0" /></defs>
                <circle cx="60" cy="60" r="58" fill="#7A1631" />
                <text fill="#E9CF7A" fontSize="9.5" fontWeight="600" letterSpacing="2.4"><textPath href="#circ">LITTLE INDIA • SINGAPORE • FRESH •</textPath></text>
              </svg>
              <span className="absolute inset-0 grid place-items-center text-3xl">🌺</span>
            </div>
            <div className="animate-float absolute -right-2 bottom-16 rounded-2xl bg-white/95 p-4 shadow-xl backdrop-blur md:-right-8">
              <p className="text-xs uppercase tracking-widest text-saffron">Today’s pick</p>
              <p className="font-display text-lg font-bold text-maroon">Madurai Malli</p>
              <p className="text-sm text-ink/60">Arrived fresh at 4:30 AM ✿</p>
            </div>
            <div className="absolute -bottom-5 left-8 flex items-center gap-3 rounded-full bg-maroon px-5 py-3 text-ivory shadow-xl">
              <span className="text-marigold">✿</span>
              <span className="text-sm">Same-day delivery, islandwide</span>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── MARQUEE ───────────── */}
      <div className="overflow-hidden border-y border-maroon/10 bg-maroon py-4 text-ivory" aria-hidden>
        <div className="flex w-max animate-marquee gap-10 whitespace-nowrap">
          {[...flowerNames, ...flowerNames, ...flowerNames, ...flowerNames].map(([en, ta], i) => (
            <span key={i} className="flex items-center gap-3 font-display text-2xl">
              {en} <span className="font-tamil text-lg text-gold-light">{ta}</span> <span className="text-marigold">✿</span>
            </span>
          ))}
        </div>
      </div>

      {/* ───────────── CATEGORIES ───────────── */}
      <section className="mx-auto max-w-7xl px-4 py-24">
        <SectionHeading eyebrow="Shop by collection" title={<>Every flower, for every <span className="italic text-kumkum">moment</span></>} tamil="ஒவ்வொரு தருணத்திற்கும் ஒரு மலர்">
          Hand-crafted flower garlands, bouquets and pooja flowers – choose a collection to begin.
        </SectionHeading>
        <div className="mt-14 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 lg:grid-cols-5">
          {categories.map((c, i) => (
            <Link key={c._id} href={`/collections/${c.slug}`} className={`group text-center ${i % 2 ? "lg:mt-12" : ""}`}>
              <div className="arch relative mx-auto aspect-[3/4] overflow-hidden bg-cream ring-1 ring-maroon/10 transition duration-500 group-hover:-translate-y-2 group-hover:shadow-[0_30px_50px_-25px_rgb(122_22_49/.6)]">
                <Image src={c.image || "/images/products/g-marigold.svg"} alt={c.name} fill unoptimized={c.image?.endsWith(".svg")} sizes="(max-width:768px) 50vw, 20vw" className="object-cover transition duration-700 group-hover:scale-110" />
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-maroon-deep/70 to-transparent" />
                <span className="absolute inset-x-0 bottom-4 text-sm font-medium text-ivory">{c.productCount} designs →</span>
              </div>
              <h3 className="mt-4 font-display text-xl font-bold text-maroon group-hover:text-kumkum">{c.name}</h3>
              <p className="mt-1 text-sm text-ink/60">{c.tagline}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* ───────────── FEATURED ───────────── */}
      <section className="relative bg-cream/60 py-24">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading center={false} eyebrow="Fresh today" title={<>Florist’s <span className="italic text-kumkum">favourites</span></>} />
            <Link href="/shop" className="btn btn-outline text-maroon">View all flowers</Link>
          </div>
          {featured.items.length ? (
            <div className="mt-12 grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-3 lg:grid-cols-4">
              {featured.items.map((p, i) => <ProductCard key={p._id} product={p} priority={i < 4} />)}
            </div>
          ) : (
            <p className="mt-12 rounded-2xl bg-white p-8 text-center text-ink/60">Products will appear here once the store API is running.</p>
          )}
        </div>
      </section>

      {/* ───────────── PROCESS ───────────── */}
      <section className="mx-auto max-w-7xl px-4 py-24">
        <SectionHeading eyebrow="From bud to doorstep" title={<>Fresh is not a promise.<br /><span className="italic text-kumkum">It’s our morning ritual.</span></>} />
        <ol className="relative mt-16 grid gap-10 md:grid-cols-4">
          <div className="absolute left-0 right-0 top-9 hidden h-0.5 bg-[repeating-linear-gradient(90deg,#F29F05_0_10px,transparent_10px_20px)] md:block" aria-hidden />
          {[
            ["🌅", "4:30 AM", "Dawn arrivals", "Jasmine, roses and marigold arrive fresh at dawn and are hand-sorted in our Little India workshop."],
            ["🧵", "6:00 AM", "Hand-strung", "Our malai artisans string every garland by hand – the traditional way, tight and full."],
            ["🔍", "9:00 AM", "Quality check", "Each piece is checked for freshness, fragrance and finish before it is packed."],
            ["🛵", "Same day", "Islandwide", "From Woodlands to Marina Bay – packed to beat the heat, so flowers arrive dewy and fragrant."],
          ].map(([icon, time, title, text]) => (
            <li key={title} className="relative text-center">
              <div className="relative mx-auto grid size-18 place-items-center rounded-full border-4 border-ivory bg-white text-3xl shadow-lg ring-2 ring-marigold">{icon}</div>
              <p className="mt-4 text-xs font-bold uppercase tracking-widest text-saffron">{time}</p>
              <h3 className="mt-1 font-display text-2xl font-bold text-maroon">{title}</h3>
              <p className="mt-2 text-ink/65">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* ───────────── WEDDING BANNER ───────────── */}
      <section className="relative overflow-hidden bg-maroon-deep">
        <div className="kolam-light absolute inset-0" />
        <PetalRain count={10} />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-24 lg:grid-cols-2">
          <div className="relative order-2 grid grid-cols-2 gap-4 lg:order-1">
            {["g-wedding-pink", "h-bridal-jada", "g-lotus", "g-wedding-rose"].map((img, i) => (
              <div key={img} className={`arch relative aspect-[3/4] overflow-hidden border-4 border-gold/40 ${i % 2 ? "translate-y-10" : ""}`}>
                <Image src={`/images/products/${img}.svg`} alt="" fill unoptimized className="object-cover" />
              </div>
            ))}
          </div>
          <div className="order-1 lg:order-2">
            <SectionHeading light center={false} eyebrow="Weddings & celebrations" title={<>Kalyana malai, bridal jada &amp; <span className="italic text-marigold">mandap decor</span></>} tamil="திருமண மாலை – உங்கள் வாழ்வின் மணம்">
              Custom wedding garlands designed around your muhurtham, colours and traditions – for temple weddings, void deck
              celebrations, hotel receptions and ROM ceremonies across Singapore. Share your date and we will craft a proposal within a day.
            </SectionHeading>
            <ul className="mt-8 grid gap-3 text-ivory/85 sm:grid-cols-2">
              {["Custom rose & jasmine varmala", "Bridal jada & veni", "Temple & void deck wedding decor", "ROM solemnisation bouquets", "Wedding car flower decoration", "Nichayathartham & seemantham flowers"].map((t) => (
                <li key={t} className="flex items-center gap-2"><span className="text-marigold">✿</span>{t}</li>
              ))}
            </ul>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="/wedding-flower-decoration" className="btn btn-gold">Plan my wedding flowers</Link>
              <Link href="/collections/wedding-garlands" className="btn btn-outline text-ivory">Shop wedding garlands</Link>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── OCCASIONS ───────────── */}
      <section className="mx-auto max-w-7xl px-4 pt-24">
        <SectionHeading eyebrow="Shop by occasion" title={<>Flowers that <span className="italic text-kumkum">say it</span> for you</>} />
        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4 xl:grid-cols-8">
          {occasions.map((o) => (
            <Link key={o.name} href={o.href} className="group rounded-3xl border border-maroon/10 bg-white p-6 text-center transition hover:-translate-y-1 hover:border-marigold hover:shadow-xl">
              <span className="text-4xl transition group-hover:scale-125 inline-block">{o.emoji}</span>
              <p className="mt-3 font-display text-xl font-bold text-maroon">{o.name}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* ───────────── BESTSELLERS ───────────── */}
      {bestsellers.items.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-24">
          <SectionHeading eyebrow="Most loved" title={<>Our <span className="italic text-kumkum">bestsellers</span></>} />
          <div className="mt-12 grid grid-cols-2 gap-x-5 gap-y-12 lg:grid-cols-4">
            {bestsellers.items.map((p) => <ProductCard key={p._id} product={p} />)}
          </div>
        </section>
      )}

      {/* ───────────── PROMISES ───────────── */}
      <section className="mx-auto max-w-7xl px-4">
        <div className="grid gap-4 rounded-[2.5rem] bg-gradient-to-br from-marigold/15 via-white to-blush/30 p-8 ring-1 ring-maroon/10 md:grid-cols-4 md:p-12">
          {[
            ["🌸", "100% fresh guarantee", "Not happy with freshness? We replace it, no questions asked."],
            ["⚡", "Same-day delivery", `Order by ${site.sameDayCutoff} for delivery today, anywhere in Singapore.`],
            ["🤲", "Hand-strung by artisans", "Traditional malai craft passed down generations."],
            ["💵", "Cash on delivery", `Pay when your flowers arrive. Free delivery within ${delivery.freeRadiusKm} km of ${delivery.shopLabel}.`],
          ].map(([i, t, d]) => (
            <div key={t} className="p-2">
              <span className="text-3xl">{i}</span>
              <h3 className="mt-3 font-display text-xl font-bold text-maroon">{t}</h3>
              <p className="mt-1 text-sm text-ink/65">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ───────────── SEO STORY ───────────── */}
      <section className="mx-auto max-w-7xl px-4 py-24">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <SectionHeading center={false} eyebrow="Online flower shop" title={<>Buy flower garlands online in {site.address.city}</>} />
          </div>
          <div className="prose-petal columns-1 gap-10 md:columns-2">
            <p>
              <strong>{site.name}</strong> is a {site.neighbourhood} florist specialising in traditional South Indian flower garlands and modern
              bouquets for Singapore. Whether you are searching for a <strong>wedding garland in Singapore</strong>, a fragrant{" "}
              <strong>jasmine garland</strong> for Friday pooja, or <strong>same-day flower delivery</strong> for an anniversary, every order is
              prepared fresh on the day it reaches you.
            </p>
            <p>
              Our <Link href="/collections/wedding-garlands">kalyana malai and varmala</Link> are tied with roses, jasmine, tuberose and lotus for
              temple weddings, void deck celebrations and hotel receptions. For Deepavali, Thaipusam, Pongal and daily worship we offer{" "}
              <Link href="/collections/pooja-flowers">pooja flowers</Link>, thoranam, tulsi mala and lotus, while our{" "}
              <Link href="/collections/hair-flowers">malli poo and gajra</Link> are woven every morning.
            </p>
            <p>
              Looking for a gift? Our <Link href="/collections/flower-bouquets">flower bouquets</Link> – red roses, Vanda Miss Joaquim orchids,
              ROM posies, graduation sunflowers and gerberas – come hand-tied with a free message card and same-day delivery to{" "}
              {site.serviceAreas.slice(0, 8).join(", ")} and the rest of the island.
            </p>
          </div>
        </div>
      </section>

      {/* ───────────── AREAS ───────────── */}
      <section className="mx-auto max-w-5xl px-4 pb-24 text-center">
        <SectionHeading eyebrow="Islandwide delivery" title={<>Fresh flowers, <span className="italic text-kumkum">anywhere in Singapore</span></>}>
          Hand-tied in {site.neighbourhood} and delivered the same day to every neighbourhood – HDB, condos, offices, hospitals and temples.
        </SectionHeading>
        <ul className="mt-10 flex flex-wrap justify-center gap-2.5">
          {site.serviceAreas.map((a) => (
            <li key={a} className="rounded-full border border-maroon/10 bg-white px-4 py-2 text-sm text-ink/75">📍 Flower delivery {a}</li>
          ))}
        </ul>
      </section>

      {/* ───────────── FAQ ───────────── */}
      <section className="mx-auto max-w-4xl px-4 pb-8">
        <SectionHeading eyebrow="Good to know" title={<>Questions, <span className="italic text-kumkum">answered</span></>} />
        <div className="mt-10"><Faq items={homeFaqs(delivery)} /></div>
      </section>
    </>
  );
}

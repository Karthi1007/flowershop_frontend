import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { posts } from "@/lib/blog";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Flower Journal – Garland, Bouquet & Pooja Flower Guides",
  description: "Tips and guides on wedding garlands, jasmine care, pooja flowers and gifting bouquets from the florists at Sri Manikandan Petals World.",
  alternates: { canonical: "/blog" },
};

export default function BlogIndex() {
  return (
    <div className="kolam">
      <div className="mx-auto max-w-7xl px-4 py-12">
        <Breadcrumbs items={[{ name: "Flower Journal", href: "/blog" }]} />
        <h1 className="mt-6 font-display text-5xl font-bold text-maroon md:text-6xl">The Flower Journal</h1>
        <p className="mt-3 max-w-2xl text-lg text-ink/70">Stories, traditions and care tips from our florists.</p>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {posts.map((p) => (
            <article key={p.slug} className="group overflow-hidden rounded-3xl bg-white ring-1 ring-maroon/10 transition hover:-translate-y-1 hover:shadow-xl">
              <Link href={`/blog/${p.slug}`}>
                <div className="relative aspect-[4/3] bg-cream"><Image src={p.image} alt="" fill unoptimized className="object-cover transition duration-700 group-hover:scale-105" /></div>
                <div className="p-6">
                  <p className="text-xs uppercase tracking-widest text-saffron">{new Date(p.date).toLocaleDateString("en-SG", { dateStyle: "medium" })} · {p.readMins} min read</p>
                  <h2 className="mt-2 font-display text-2xl font-bold leading-tight text-maroon group-hover:text-kumkum">{p.title}</h2>
                  <p className="mt-2 text-sm text-ink/65">{p.description}</p>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { getPost, posts } from "@/lib/blog";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import { absoluteUrl, site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    keywords: post.keywords,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: { type: "article", title: post.title, description: post.description, publishedTime: post.date, url: absoluteUrl(`/blog/${post.slug}`) },
  };
}

export default async function PostPage({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  return (
    <article className="kolam">
      <div className="mx-auto max-w-3xl px-4 py-12">
        <Breadcrumbs items={[{ name: "Flower Journal", href: "/blog" }, { name: post.title, href: `/blog/${post.slug}` }]} />
        <p className="mt-8 text-sm uppercase tracking-widest text-saffron">{new Date(post.date).toLocaleDateString("en-IN", { dateStyle: "long" })} · {post.readMins} min read</p>
        <h1 className="mt-3 font-display text-4xl font-bold leading-tight text-maroon md:text-6xl">{post.title}</h1>
        <p className="mt-4 text-lg text-ink/70">{post.description}</p>
        <div className="arch relative mt-10 aspect-[4/3] overflow-hidden bg-cream"><Image src={post.image} alt={post.title} fill unoptimized priority className="object-cover" /></div>
        <div className="prose-petal mt-10">
          {post.sections.map((s) => (
            <section key={s.h}>
              <h2>{s.h}</h2>
              {s.p.map((p, i) => <p key={i}>{p}</p>)}
              {s.list && <ul>{s.list.map((l) => <li key={l}>{l}</li>)}</ul>}
            </section>
          ))}
        </div>
        <div className="mt-12 rounded-3xl bg-maroon p-8 text-center text-ivory">
          <p className="font-display text-3xl font-bold">Fresh flowers, delivered today</p>
          <Link href="/shop" className="btn btn-gold mt-5">Shop now</Link>
        </div>
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.description,
          datePublished: post.date,
          image: absoluteUrl(post.image),
          author: { "@type": "Organization", name: site.name },
          publisher: { "@type": "Organization", name: site.name, logo: { "@type": "ImageObject", url: absoluteUrl("/logo-mark.svg") } },
          mainEntityOfPage: absoluteUrl(`/blog/${post.slug}`),
          keywords: post.keywords.join(", "),
        }}
      />
    </article>
  );
}

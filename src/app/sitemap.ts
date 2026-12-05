import type { MetadataRoute } from "next";
import { getCategories, getProductSlugs } from "@/lib/api";
import { posts } from "@/lib/blog";
import { absoluteUrl } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [categories, products] = await Promise.all([getCategories(), getProductSlugs()]);
  const page = (path: string, priority: number, changeFrequency: "daily" | "weekly" | "monthly" = "weekly") => ({
    url: absoluteUrl(path), changeFrequency, priority,
  });
  return [
    page("/", 1, "daily"),
    page("/shop", 0.9, "daily"),
    page("/wedding-flower-decoration", 0.9),
    ...categories.map((c) => page(`/collections/${c.slug}`, 0.9, "daily")),
    ...products.map((p) => ({ ...page(`/products/${p.slug}`, 0.8), lastModified: new Date(p.updatedAt) })),
    page("/blog", 0.6),
    ...posts.map((p) => ({ ...page(`/blog/${p.slug}`, 0.6, "monthly"), lastModified: new Date(p.date) })),
    page("/about", 0.5, "monthly"),
    page("/contact", 0.5, "monthly"),
    page("/faq", 0.5, "monthly"),
    page("/track-order", 0.3, "monthly"),
  ];
}

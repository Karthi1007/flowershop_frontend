// Server-side data access. Results are cached ('use cache') and tagged "catalog"
// so the dashboard can refresh the storefront instantly after edits.
import { cacheLife, cacheTag } from "next/cache";
import type { Category, Paged, Product } from "./types";
import { DEFAULT_DELIVERY, type DeliverySettings } from "./delivery";

const API = process.env.API_URL || process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

async function get<T>(path: string, fallback: T): Promise<T> {
  try {
    const res = await fetch(`${API}${path}`);
    if (!res.ok) return fallback;
    return (await res.json()) as T;
  } catch (err) {
    console.warn(`[api] ${path} unreachable – is the backend running?`, (err as Error).message);
    return fallback;
  }
}

export async function getCategories(): Promise<Category[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("catalog");
  return get<Category[]>("/categories", []);
}

export async function getCategory(slug: string): Promise<Category | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag("catalog");
  return get<Category | null>(`/categories/${encodeURIComponent(slug)}`, null);
}

export type ProductQuery = {
  category?: string;
  q?: string;
  occasion?: string;
  featured?: boolean;
  bestseller?: boolean;
  sort?: string;
  page?: number;
  limit?: number;
};

export async function getProducts(query: ProductQuery = {}): Promise<Paged<Product>> {
  "use cache";
  cacheLife("minutes");
  cacheTag("catalog");
  const qs = new URLSearchParams();
  for (const [k, v] of Object.entries(query)) if (v !== undefined && v !== "" && v !== false) qs.set(k, String(v));
  return get<Paged<Product>>(`/products?${qs}`, { items: [], total: 0, page: 1, pages: 0 });
}

export async function getProduct(slug: string): Promise<{ product: Product; related: Product[] } | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag("catalog");
  return get<{ product: Product; related: Product[] } | null>(`/products/${encodeURIComponent(slug)}`, null);
}

export async function getProductSlugs(): Promise<{ slug: string; updatedAt: string }[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("catalog");
  return get<{ slug: string; updatedAt: string }[]>("/products/slugs", []);
}

export async function getDeliverySettings(): Promise<DeliverySettings> {
  "use cache";
  cacheLife("minutes");
  cacheTag("catalog");
  return get<DeliverySettings>("/settings/delivery", DEFAULT_DELIVERY);
}

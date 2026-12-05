import Link from "next/link";
import type { Product } from "@/lib/types";
import { categoryOf, discount, money } from "@/lib/format";
import ProductImage from "./ProductImage";
import AddToCart from "./AddToCart";

export default function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const off = discount(product.price, product.mrp);
  const cat = categoryOf(product);
  return (
    <article className="group relative flex flex-col">
      <Link href={`/products/${product.slug}`} className="relative block">
        <div className="arch relative aspect-[4/5] overflow-hidden bg-cream ring-1 ring-maroon/10 transition duration-500 group-hover:-translate-y-1.5 group-hover:shadow-[0_30px_50px_-25px_rgb(122_22_49/.55)]">
          <ProductImage src={product.images?.[0]} alt={product.name} priority={priority} className="transition duration-700 group-hover:scale-105" />
          <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-maroon/10 to-transparent" />
        </div>
        <div className="absolute left-3 top-[30%] flex flex-col gap-1.5">
          {product.isBestSeller && <span className="rounded-full bg-marigold px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-maroon-deep shadow">Bestseller</span>}
          {off > 0 && <span className="rounded-full bg-kumkum px-2.5 py-1 text-[11px] font-bold text-ivory shadow">{off}% off</span>}
        </div>
      </Link>
      <div className="absolute right-3 top-[calc(80%-1.4rem)] md:opacity-0 md:translate-y-2 transition group-hover:opacity-100 group-hover:translate-y-0">
        <AddToCart product={product} compact />
      </div>
      <div className="mt-4 px-1">
        {cat && <p className="text-[11px] uppercase tracking-[.2em] text-saffron font-semibold">{cat.name}</p>}
        <h3 className="mt-1 font-display text-xl font-semibold leading-tight text-maroon-deep">
          <Link href={`/products/${product.slug}`} className="hover:text-kumkum">{product.name}</Link>
        </h3>
        <div className="mt-2 flex items-center gap-2">
          <span className="text-lg font-bold text-maroon">{money(product.price)}</span>
          {off > 0 && <span className="text-sm text-ink/40 line-through">{money(product.mrp!)}</span>}
          {product.rating ? (
            <span className="ml-auto text-xs text-ink/60"><span className="text-marigold">★</span> {product.rating.toFixed(1)}</span>
          ) : null}
        </div>
      </div>
    </article>
  );
}

"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Image from "next/image";
import { useCart } from "@/store/hooks";
import { site } from "@/lib/site";

type NavCat = { name: string; slug: string };

export default function Header({ categories, deliveryNote }: { categories: NavCat[]; deliveryNote: string }) {
  const { count, setOpen } = useCart();
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [q, setQ] = useState("");
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- close the mobile menu on navigation
  useEffect(() => setMenu(false), [pathname]);

  const search = (e: React.FormEvent) => {
    e.preventDefault();
    if (q.trim()) router.push(`/shop?q=${encodeURIComponent(q.trim())}`);
  };

  const links = [
    { href: "/shop", label: "Shop All" },
    ...categories.slice(0, 4).map((c) => ({ href: `/collections/${c.slug}`, label: c.name.replace(" & Temple", "") })),
    { href: "/wedding-flower-decoration", label: "Weddings" },
  ];

  return (
    <>
      <div className="bg-maroon-deep text-ivory/90 text-xs md:text-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2">
          <p className="truncate">
            <span className="text-marigold">✿</span> Hand-strung in {site.neighbourhood} every morning · {deliveryNote} · Cash on delivery
          </p>
          <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="hidden shrink-0 hover:text-marigold sm:block">📞 {site.phone}</a>
        </div>
      </div>
      <header className={`sticky top-0 z-40 transition-all ${scrolled ? "bg-ivory/90 shadow-[0_8px_30px_-12px_rgb(74_13_30/.25)] backdrop-blur-xl" : "bg-ivory"}`}>
        <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3">
          <button className="lg:hidden grid size-10 place-items-center rounded-full border border-maroon/15" onClick={() => setMenu(true)} aria-label="Open menu">
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 7h16M4 12h16M4 17h10" strokeLinecap="round" /></svg>
          </button>
          <Link href="/" aria-label={`${site.name} – Home`} className="shrink-0">
            <Image src="/logo.svg" alt={`${site.name} logo`} width={200} height={52} priority unoptimized className="h-11 w-auto md:h-13" />
          </Link>
          <nav className="ml-4 hidden flex-1 items-center gap-0.5 lg:flex" aria-label="Main">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className={`whitespace-nowrap rounded-full px-3 py-2 text-[14.5px] font-medium transition hover:bg-cream hover:text-kumkum ${pathname === l.href ? "text-kumkum" : "text-ink/80"}`}>
                {l.label}
              </Link>
            ))}
          </nav>
          <form onSubmit={search} className="ml-auto hidden xl:block" role="search">
            <label className="relative block">
              <span className="sr-only">Search flowers</span>
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search jasmine, roses…" className="w-52 rounded-full border border-maroon/15 bg-white py-2 pl-4 pr-9 text-sm outline-none focus:border-marigold" />
              <svg viewBox="0 0 24 24" className="absolute right-3 top-2.5 size-4 text-maroon/60" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
            </label>
          </form>
          <Link href="/account" className="grid size-10 place-items-center rounded-full hover:bg-cream max-xl:ml-auto" aria-label="My account">
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="8" r="4" /><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" strokeLinecap="round" /></svg>
          </Link>
          <button onClick={() => setOpen(true)} className="relative grid size-10 place-items-center rounded-full bg-maroon text-ivory transition hover:bg-kumkum" aria-label={`Open cart, ${count} items`}>
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M5 8h14l-1.2 11.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8L5 8Z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></svg>
            {count > 0 && <span className="absolute -right-1 -top-1 grid min-w-5 place-items-center rounded-full bg-marigold px-1 text-[11px] font-bold text-maroon-deep">{count}</span>}
          </button>
        </div>
      </header>

      {/* Mobile drawer */}
      <div className={`fixed inset-0 z-50 lg:hidden ${menu ? "" : "pointer-events-none"}`} aria-hidden={!menu}>
        <div className={`absolute inset-0 bg-maroon-deep/50 transition ${menu ? "opacity-100" : "opacity-0"}`} onClick={() => setMenu(false)} />
        <aside className={`kolam absolute left-0 top-0 h-full w-80 max-w-[85%] bg-ivory p-6 shadow-2xl transition-transform ${menu ? "translate-x-0" : "-translate-x-full"}`}>
          <div className="flex items-center justify-between">
            <Image src="/logo.svg" alt="" width={170} height={44} unoptimized />
            <button onClick={() => setMenu(false)} className="text-2xl text-maroon" aria-label="Close menu">×</button>
          </div>
          <form onSubmit={search} className="mt-6" role="search">
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search flowers…" className="input" />
          </form>
          <nav className="mt-6 flex flex-col" aria-label="Mobile">
            {[...links, ...categories.slice(4).map((c) => ({ href: `/collections/${c.slug}`, label: c.name })), { href: "/blog", label: "Flower Journal" }, { href: "/track-order", label: "Track Order" }, { href: "/contact", label: "Contact" }].map((l) => (
              <Link key={l.href} href={l.href} className="border-b border-maroon/10 py-3.5 font-display text-xl font-semibold text-maroon">
                {l.label}
              </Link>
            ))}
          </nav>
        </aside>
      </div>
    </>
  );
}

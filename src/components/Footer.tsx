import Link from "next/link";
import Image from "next/image";
import { site } from "@/lib/site";
import type { Category } from "@/lib/types";
import Shophouses from "./Shophouses";

export default function Footer({ categories }: { categories: Category[] }) {
  return (
    <footer className="relative mt-24 text-ivory/80">
      <Shophouses className="h-32 md:h-44 lg:h-56" />
      <div className="kolam-light bg-maroon-deep">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Image src="/logo-dark.svg" alt={`${site.name} logo`} width={230} height={60} unoptimized />
            <p className="mt-5 text-sm leading-relaxed">
              Hand-tied flower garlands, wedding kalyana malai, jasmine strings, pooja flowers and designer bouquets – strung fresh every
              morning in {site.neighbourhood} and delivered with love across Singapore.
            </p>
            <p className="mt-4 font-tamil text-gold-light" lang="ta">மலர்களால் மனங்களை இணைப்போம்</p>
            <p className="mt-3 text-sm text-ivory/60">
              Welcome · <span lang="zh">欢迎</span> · <span lang="ms">Selamat datang</span> · <span lang="ta" className="font-tamil">வணக்கம்</span>
            </p>
          </div>
          <div>
            <h3 className="font-display text-xl font-semibold text-ivory">Shop flowers</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {categories.map((c) => (
                <li key={c.slug}><Link className="hover:text-marigold" href={`/collections/${c.slug}`}>{c.name}</Link></li>
              ))}
              <li><Link className="hover:text-marigold" href="/shop">All products</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-display text-xl font-semibold text-ivory">Help & info</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link className="hover:text-marigold" href="/wedding-flower-decoration">Wedding & event decoration</Link></li>
              <li><Link className="hover:text-marigold" href="/track-order">Track your order</Link></li>
              <li><Link className="hover:text-marigold" href="/blog">Flower journal</Link></li>
              <li><Link className="hover:text-marigold" href="/about">Our story</Link></li>
              <li><Link className="hover:text-marigold" href="/faq">FAQs</Link></li>
              <li><Link className="hover:text-marigold" href="/contact">Contact us</Link></li>
              <li><Link className="hover:text-marigold" href="/privacy-policy">Privacy policy</Link></li>
              <li><Link className="hover:text-marigold" href="/terms">Terms & refunds</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-display text-xl font-semibold text-ivory">Visit the flower shop</h3>
            <address className="mt-4 space-y-2 text-sm not-italic">
              <p>{site.address.street}, Singapore {site.address.postalCode}</p>
              <p><a className="hover:text-marigold" href={`tel:${site.phone.replace(/\s/g, "")}`}>📞 {site.phone}</a></p>
              <p><a className="hover:text-marigold" href={`mailto:${site.email}`}>✉️ {site.email}</a></p>
              <p>🕔 Open daily, 5:00 AM – 10:00 PM</p>
            </address>
            <p className="mt-4 text-xs text-ivory/60">Islandwide delivery: {site.serviceAreas.join(", ")} & every other neighbourhood in Singapore.</p>
          </div>
        </div>
        <div className="border-t border-ivory/10">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-6 text-xs text-ivory/50 md:flex-row">
            <p>© {site.name} · Little India, Singapore 🇸🇬</p>
            <p>Fresh flower garlands · Wedding malai · Bouquets · Pooja flowers · {site.address.city}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

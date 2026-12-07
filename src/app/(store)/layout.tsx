import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import WhatsAppButton from "@/components/WhatsAppButton";
import JsonLd from "@/components/JsonLd";
import { getCategories, getDeliverySettings } from "@/lib/api";
import { freeDeliveryText } from "@/lib/delivery";
import { absoluteUrl, site } from "@/lib/site";

export default async function StoreLayout({ children }: { children: React.ReactNode }) {
  const [categories, delivery] = await Promise.all([getCategories(), getDeliverySettings()]);
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-maroon focus:px-4 focus:py-2 focus:text-ivory">
        Skip to content
      </a>
      <Header categories={categories.map(({ name, slug }) => ({ name, slug }))} deliveryNote={freeDeliveryText(delivery)} />
      <main id="main">{children}</main>
      <Footer categories={categories} />
      <CartDrawer delivery={delivery} />
      <WhatsAppButton />
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Florist",
            "@id": absoluteUrl("/#business"),
            name: site.name,
            description: site.description,
            url: site.url,
            logo: absoluteUrl("/logo-mark.svg"),
            image: absoluteUrl("/opengraph-image"),
            telephone: site.phone,
            email: site.email,
            priceRange: "$$",
            currenciesAccepted: "SGD",
            paymentAccepted: "Cash",
            address: {
              "@type": "PostalAddress",
              streetAddress: site.address.street,
              addressLocality: site.address.city,
              addressRegion: site.address.region,
              postalCode: site.address.postalCode,
              addressCountry: site.address.country,
            },
            geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
            openingHours: site.hours,
            areaServed: site.serviceAreas.map((a) => ({ "@type": "City", name: a })),
            sameAs: Object.values(site.social),
          },
          {
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: site.name,
            url: site.url,
            potentialAction: {
              "@type": "SearchAction",
              target: { "@type": "EntryPoint", urlTemplate: `${site.url}/shop?q={search_term_string}` },
              "query-input": "required name=search_term_string",
            },
          },
        ]}
      />
    </>
  );
}

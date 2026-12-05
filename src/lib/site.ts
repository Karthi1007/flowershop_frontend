// Central place for business details and SEO defaults.
// ⚠️ Update phone, address and social links with the real shop details before going live.
export const site = {
  name: "Sri Manikandan Petals World",
  shortName: "Petals World",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, ""),
  tagline: "Fresh Flower Garlands & Bouquets, Hand-Tied Every Morning",
  description:
    "Sri Manikandan Petals World – order fresh flower garlands, wedding kalyana malai, jasmine malli poo, pooja flowers and designer flower bouquets online with same-day delivery. Hand-tied every morning by expert florists.",
  phone: "+91 98765 43210",
  whatsapp: "919876543210",
  email: "hello@petalsworld.in",
  address: {
    street: "No. 12, Flower Bazaar Street",
    city: "Chennai",
    region: "Tamil Nadu",
    postalCode: "600001",
    country: "IN",
  },
  geo: { lat: 13.0878, lng: 80.2785 },
  hours: "Mo-Su 05:00-22:00",
  serviceAreas: ["Chennai", "Tambaram", "Velachery", "Anna Nagar", "T. Nagar", "Adyar", "Porur", "OMR"],
  social: {
    instagram: "https://instagram.com/",
    facebook: "https://facebook.com/",
    youtube: "https://youtube.com/",
  },
  keywords: [
    "flower garland online",
    "wedding garland",
    "kalyana malai",
    "varmala online",
    "flower bouquet delivery",
    "fresh flowers online",
    "jasmine garland",
    "malli poo online",
    "pooja flowers online",
    "rose bouquet",
    "same day flower delivery",
    "florist near me",
    "marriage garland",
    "temple garland",
    "flower shop Chennai",
    "Sri Manikandan Petals World",
  ],
  freeDeliveryAbove: 999,
  deliveryFee: 79,
};

export const absoluteUrl = (path = "/") => `${site.url}${path.startsWith("/") ? path : `/${path}`}`;

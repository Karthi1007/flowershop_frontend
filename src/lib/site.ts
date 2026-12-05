// Central place for business details and SEO defaults.
// ⚠️ Update phone, address and social links with the real shop details before going live.
export const site = {
  name: "Sri Manikandan Petals World",
  shortName: "Petals World",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, ""),
  tagline: "Fresh Flower Garlands & Bouquets in Singapore, Hand-Tied Every Morning",
  description:
    "Sri Manikandan Petals World – Little India florist for fresh flower garlands, wedding kalyana malai, jasmine malli poo, pooja flowers, orchids and hand-tied bouquets, with same-day islandwide delivery in Singapore.",
  phone: "+65 9123 4567",
  whatsapp: "6591234567",
  email: "hello@petalsworld.sg",
  address: {
    street: "Serangoon Road, Little India",
    city: "Singapore",
    region: "Singapore",
    postalCode: "218000",
    country: "SG",
  },
  neighbourhood: "Little India",
  geo: { lat: 1.3066, lng: 103.8518 },
  hours: "Mo-Su 05:00-22:00",
  timezone: "Asia/Singapore",
  sameDayCutoff: "2 PM",
  serviceAreas: [
    "Little India", "Serangoon", "Toa Payoh", "Ang Mo Kio", "Bishan", "Tampines", "Bedok", "Pasir Ris",
    "Jurong", "Clementi", "Bukit Batok", "Woodlands", "Yishun", "Sengkang", "Punggol", "Hougang",
    "Bukit Timah", "Orchard", "Marina Bay", "CBD",
  ],
  social: {
    instagram: "https://instagram.com/",
    facebook: "https://facebook.com/",
    tiktok: "https://tiktok.com/",
  },
  keywords: [
    "flower garland Singapore",
    "wedding garland Singapore",
    "kalyana malai Singapore",
    "jasmine garland Little India",
    "malli poo Singapore",
    "flower delivery Singapore",
    "same day flower delivery Singapore",
    "florist Little India",
    "pooja flowers Singapore",
    "Indian wedding flowers Singapore",
    "ROM bouquet Singapore",
    "graduation bouquet Singapore",
    "orchid bouquet Singapore",
    "Deepavali flowers Singapore",
    "Thaipusam garland",
    "Sri Manikandan Petals World",
  ],
  freeDeliveryAbove: 80,
  deliveryFee: 12,
};

export const absoluteUrl = (path = "/") => `${site.url}${path.startsWith("/") ? path : `/${path}`}`;

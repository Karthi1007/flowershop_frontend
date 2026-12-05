import type { FaqItem } from "@/components/Faq";
import { site } from "./site";

export const flowerNames = [
  ["Malli", "மல்லிகை"], ["Rose", "ரோஜா"], ["Sevanthi", "சாமந்தி"], ["Thamarai", "தாமரை"],
  ["Kanakambaram", "கனகாம்பரம்"], ["Tulsi", "துளசி"], ["Arali", "அரளி"], ["Sampangi", "சம்பங்கி"], ["Mullai", "முல்லை"],
];

export const occasions = [
  { name: "Wedding", emoji: "💍", href: "/collections/wedding-garlands" },
  { name: "Pooja", emoji: "🪔", href: "/collections/pooja-flowers" },
  { name: "Birthday", emoji: "🎂", href: "/shop?occasion=Birthday" },
  { name: "Anniversary", emoji: "❤️", href: "/shop?occasion=Anniversary" },
  { name: "Housewarming", emoji: "🏡", href: "/shop?occasion=Housewarming" },
  { name: "Festival", emoji: "✨", href: "/shop?occasion=Festival" },
];

export const homeFaqs: FaqItem[] = [
  {
    q: `Do you offer same-day flower delivery in ${site.address.city}?`,
    a: `Yes. Orders placed before 2 PM are hand-tied and delivered the same day across ${site.serviceAreas.slice(0, 5).join(", ")} and nearby areas. Wedding garlands and bridal jada are best booked 2–3 days in advance.`,
  },
  {
    q: "How fresh are your flower garlands?",
    a: "Every garland, malai and gajra is strung on the morning of delivery using flowers bought fresh at dawn. We never use refrigerated, day-old stock for garlands.",
  },
  {
    q: "Can I customise a wedding garland (kalyana malai)?",
    a: "Absolutely. Choose your flowers (rose, jasmine, tuberose, lotus, orchids), colours, length and thickness, and add zari or pearl tassels. Use our wedding enquiry form or WhatsApp us a reference photo.",
  },
  {
    q: "What payment options are available?",
    a: "You can pay by Cash on Delivery or UPI (GPay, PhonePe, Paytm) on delivery. Prices on the website include all taxes.",
  },
  {
    q: "How do I keep jasmine (malli poo) fresh for longer?",
    a: "Wrap the jasmine string in a damp cotton cloth or banana leaf and keep it in a cool place. Avoid sealing it in plastic, which traps heat and turns the buds brown.",
  },
];

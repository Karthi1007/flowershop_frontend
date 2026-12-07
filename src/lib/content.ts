import type { FaqItem } from "@/components/Faq";
import { site } from "./site";
import { chargeTable, type DeliverySettings } from "./delivery";

export const flowerNames = [
  ["Malli", "மல்லிகை"], ["Rose", "ரோஜா"], ["Orchid", "ஆர்க்கிட்"], ["Sevanthi", "சாமந்தி"], ["Thamarai", "தாமரை"],
  ["Kanakambaram", "கனகாம்பரம்"], ["Tulsi", "துளசி"], ["Arali", "அரளி"], ["Sampangi", "சம்பங்கி"], ["Mullai", "முல்லை"],
];

// Singapore's calendar of flower moments
export const occasions = [
  { name: "Wedding", emoji: "💍", href: "/collections/wedding-garlands" },
  { name: "ROM", emoji: "💐", href: "/shop?occasion=ROM" },
  { name: "Graduation", emoji: "🎓", href: "/shop?occasion=Graduation" },
  { name: "Deepavali", emoji: "🪔", href: "/shop?occasion=Deepavali" },
  { name: "Thaipusam", emoji: "🦚", href: "/shop?occasion=Thaipusam" },
  { name: "Pooja", emoji: "🛕", href: "/collections/pooja-flowers" },
  { name: "Birthday", emoji: "🎂", href: "/shop?occasion=Birthday" },
  { name: "Anniversary", emoji: "❤️", href: "/shop?occasion=Anniversary" },
];

export const homeFaqs = (d: DeliverySettings): FaqItem[] => [
  {
    q: "Do you offer same-day flower delivery in Singapore?",
    a: `Yes. Orders placed before ${site.sameDayCutoff} are hand-tied in our ${site.neighbourhood} workshop and delivered the same day, islandwide – from Woodlands to Marina Bay and Jurong to Pasir Ris. Wedding garlands and bridal jada are best booked 2–3 days ahead.`,
  },
  {
    q: "How much is the delivery charge?",
    a: `Delivery is FREE within ${d.freeRadiusKm} km of our ${d.shopLabel} shop. Further away, the charge depends on distance: ${chargeTable(d)
      .slice(1)
      .map((r) => `${r.label}: ${r.fee}`)
      .join(", ")}.${d.freeAboveAmount > 0 ? ` Orders of S$${d.freeAboveAmount} or more are delivered free anywhere in Singapore.` : ""} Enter your postal code on any product page, in the cart or at checkout to see your exact charge before ordering.`,
  },
  {
    q: "How fresh are your flower garlands?",
    a: "Every garland, malai and gajra is strung on the morning of delivery. We never send pre-made or day-old garlands, and we pack them to cope with Singapore’s heat and humidity.",
  },
  {
    q: "Can you deliver to temples, void deck weddings and hotels?",
    a: "Yes. We regularly deliver wedding garlands and pooja flowers to Hindu temples, HDB void deck weddings, community clubs, hotel ballrooms and ROM venues across Singapore. Just add the venue and timing in your delivery notes.",
  },
  {
    q: "Can I customise a wedding garland (kalyana malai)?",
    a: "Absolutely. Choose your flowers (rose, jasmine, tuberose, lotus, orchids), colours, length and thickness, and add zari or pearl tassels. Use our wedding enquiry form or WhatsApp us a reference photo.",
  },
  {
    q: "What payment options are available?",
    a: "We accept cash on delivery only – pay our delivery rider when your flowers arrive. No online payment is needed. All prices are in Singapore dollars (SGD) and include GST.",
  },
  {
    q: "How do I keep jasmine (malli poo) fresh in Singapore’s heat?",
    a: "Wrap the jasmine string loosely in a damp cotton cloth or banana leaf and keep it in an air-conditioned room or a covered bowl in the fridge. Avoid sealed plastic boxes – they trap heat and turn the buds brown.",
  },
];

// SEO articles ("Flower Journal"). Each targets a cluster of search phrases.
export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string;
  readMins: number;
  image: string;
  keywords: string[];
  sections: { h: string; p: string[]; list?: string[] }[];
};

export const posts: Post[] = [
  {
    slug: "how-to-choose-wedding-garland-kalyana-malai",
    title: "How to Choose the Perfect Wedding Garland (Kalyana Malai)",
    description: "A practical guide to choosing wedding garlands – flowers, size, colour and timing – for South Indian weddings, receptions and engagements.",
    date: "2026-11-10",
    readMins: 6,
    image: "/images/products/g-wedding-rose.svg",
    keywords: ["wedding garland", "kalyana malai", "varmala", "how to choose wedding garland", "marriage garland design"],
    sections: [
      {
        h: "Why the wedding garland matters",
        p: [
          "In South Indian weddings the exchange of garlands (maalai maatral) is one of the most joyful rituals. The kalyana malai appears in nearly every photograph, so its colour, fragrance and fullness deserve as much thought as the saree and jewellery.",
        ],
      },
      {
        h: "Pick flowers that suit the ceremony",
        p: ["Different flowers create very different looks. Here are the most loved choices:"],
        list: [
          "Red roses with jasmine – the classic, rich muhurtham look",
          "Tuberose (sampangi) and jasmine – ivory, elegant and intensely fragrant",
          "Pink roses and carnations – soft and modern, perfect for receptions",
          "Lotus with rose – auspicious and graceful for engagements",
          "Orchids – long-lasting and ideal for contemporary themes",
        ],
      },
      {
        h: "Get the length and thickness right",
        p: [
          "Most wedding garlands are 4.5 to 5 feet long. Taller grooms or very heavy silk sarees may need a slightly longer malai so it sits gracefully below the chest. Thick, layered garlands look regal in photos but are heavier – ask your florist to balance fullness with comfort for a long ceremony.",
        ],
      },
      {
        h: "Match colours with your outfits",
        p: [
          "If the bride is wearing a red or maroon silk, an ivory tuberose garland with red accents makes a beautiful contrast. Pastel lehengas pair well with blush roses. Share a photo of your outfits with your florist so they can suggest the right combination.",
        ],
      },
      {
        h: "Order early – but deliver on the day",
        p: [
          "Book your garlands at least three days in advance so the florist can source the best flowers, but always insist they are strung on the wedding morning. At Sri Manikandan Petals World every kalyana malai is hand-tied before dawn and delivered to the mandapam in breathable packing.",
        ],
      },
    ],
  },
  {
    slug: "keep-jasmine-malli-poo-fresh-longer",
    title: "7 Ways to Keep Jasmine (Malli Poo) Fresh and Fragrant for Longer",
    description: "Simple, traditional tips to keep jasmine strings, gajra and jasmine garlands fresh, white and fragrant for longer.",
    date: "2026-10-22",
    readMins: 4,
    image: "/images/products/h-jasmine-string.svg",
    keywords: ["how to keep jasmine fresh", "malli poo", "jasmine gajra", "jasmine garland care", "mullai poo"],
    sections: [
      {
        h: "Jasmine is delicate – treat it gently",
        p: ["Madurai malli is prized for its fragrance, but jasmine buds bruise and brown quickly in heat. These tips, passed down by flower sellers for generations, help your malli poo last through the day and into the next morning."],
      },
      {
        h: "Our florists’ top tips",
        p: [],
        list: [
          "Wrap the string loosely in a damp cotton cloth or a fresh banana leaf",
          "Keep it in the coolest corner of the room, away from sunlight and fans",
          "Never seal jasmine in an airtight plastic box – it traps heat",
          "If refrigerating, place the wrapped string in a covered bowl, not directly on a shelf",
          "Sprinkle a few drops of cool water – don’t soak the buds",
          "Buy tightly closed buds in the morning; they bloom by evening",
          "Remove browned buds so they don’t spread moisture to the rest",
        ],
      },
      {
        h: "Order jasmine fresh, every morning",
        p: ["Our jasmine strings and gajra are woven at dawn and delivered within hours. Browse the hair flowers collection for malli poo, kanakambaram combos and bridal jada."],
      },
    ],
  },
  {
    slug: "best-flowers-for-pooja-at-home",
    title: "Best Flowers for Pooja at Home – A Guide by Deity and Festival",
    description: "Which flowers to offer for daily pooja, Lakshmi pooja, Ganesha, Perumal and festivals – plus tips on buying fresh pooja flowers online.",
    date: "2026-09-30",
    readMins: 5,
    image: "/images/products/p-pooja-basket.svg",
    keywords: ["pooja flowers", "flowers for pooja at home", "lotus for lakshmi pooja", "tulsi mala", "temple flowers online"],
    sections: [
      {
        h: "Offering flowers with devotion",
        p: ["Flowers are among the purest offerings in Hindu worship. Their colour, fragrance and freshness are believed to please the deity – which is why many families insist on flowers bought the same morning."],
      },
      {
        h: "Flowers traditionally offered to each deity",
        p: [],
        list: [
          "Goddess Lakshmi – pink or red lotus, red roses",
          "Lord Ganesha – red hibiscus, arugampul (durva grass), marigold",
          "Lord Vishnu / Perumal – tulsi mala, jasmine, lotus",
          "Lord Shiva – vilvam leaves, arali (oleander), white flowers",
          "Goddess Durga / Amman – red roses, arali, marigold, kanakambaram",
          "Lord Murugan – red and orange flowers, kadamba, marigold",
        ],
      },
      {
        h: "Daily pooja flower packs",
        p: ["For daily worship a small mix of roses, marigold, jasmine and arali is enough. Our Daily Pooja Flower Pack is packed clean and can be delivered early in the morning so it’s ready before your prayers."],
      },
    ],
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

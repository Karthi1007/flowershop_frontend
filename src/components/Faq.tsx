import JsonLd from "./JsonLd";

export type FaqItem = { q: string; a: string };

export default function Faq({ items, schema = true }: { items: FaqItem[]; schema?: boolean }) {
  return (
    <div className="divide-y divide-maroon/10 rounded-3xl border border-maroon/10 bg-white/70 backdrop-blur">
      {items.map((f) => (
        <details key={f.q} className="group px-6 py-5 [&_summary::-webkit-details-marker]:hidden">
          <summary className="flex cursor-pointer items-center justify-between gap-4 font-semibold text-maroon-deep">
            <h3 className="text-base md:text-lg">{f.q}</h3>
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-cream text-kumkum transition group-open:rotate-45">+</span>
          </summary>
          <p className="mt-3 leading-relaxed text-ink/75">{f.a}</p>
        </details>
      ))}
      {schema && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          }}
        />
      )}
    </div>
  );
}

export default function SectionHeading({
  eyebrow, title, tamil, children, center = true, light = false,
}: { eyebrow?: string; title: React.ReactNode; tamil?: string; children?: React.ReactNode; center?: boolean; light?: boolean }) {
  return (
    <div className={`max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className={`mt-3 font-display text-4xl md:text-5xl font-bold leading-[1.05] ${light ? "text-ivory" : "text-maroon"}`}>{title}</h2>
      {tamil && <p className={`mt-2 font-tamil text-lg ${light ? "text-gold-light" : "text-gold"}`} lang="ta">{tamil}</p>}
      <div className={`mt-4 flex items-center gap-2 ${center ? "justify-center" : ""}`} aria-hidden>
        <span className="h-px w-12 bg-marigold" />
        <span className="text-kumkum text-sm">✿</span>
        <span className="h-px w-12 bg-marigold" />
      </div>
      {children && <div className={`mt-4 text-base md:text-lg leading-relaxed ${light ? "text-ivory/80" : "text-ink/70"}`}>{children}</div>}
    </div>
  );
}

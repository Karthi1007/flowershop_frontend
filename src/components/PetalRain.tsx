// Pure-CSS falling petals. Deterministic positions keep server & client markup identical.
const COLORS = ["#F29F05", "#E8789A", "#FFFDF7", "#B3123B", "#FFC83D", "#F6B8C8"];

export default function PetalRain({ count = 18 }: { count?: number }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {Array.from({ length: count }).map((_, i) => {
        const left = (i * 37) % 100;
        const dur = 9 + ((i * 7) % 9);
        const delay = -((i * 13) % 17);
        const drift = ((i % 5) - 2) * 40;
        const scale = 0.6 + ((i * 3) % 5) / 6;
        return (
          <span
            key={i}
            className="petal"
            style={{
              left: `${left}%`,
              background: COLORS[i % COLORS.length],
              animationDuration: `${dur}s`,
              animationDelay: `${delay}s`,
              scale: String(scale),
              ["--drift" as string]: `${drift}px`,
            }}
          />
        );
      })}
    </div>
  );
}

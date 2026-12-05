// Decorative marigold & mango-leaf "thoranam" that hangs across section tops.
export default function Toran({ className = "", count = 26 }: { className?: string; count?: number }) {
  const w = 1200;
  const step = w / count;
  return (
    <svg viewBox={`0 0 ${w} 90`} preserveAspectRatio="none" className={`w-full h-14 md:h-20 ${className}`} aria-hidden>
      <path d={`M0 6 Q${w / 4} 26 ${w / 2} 6 T${w} 6`} stroke="#2F5D3A" strokeWidth="2.5" fill="none" />
      {Array.from({ length: count }).map((_, i) => {
        const x = step / 2 + i * step;
        const t = x / w;
        const y = 6 + 20 * Math.sin(t * Math.PI * 2) ** 2;
        const leaf = i % 2 === 1;
        return leaf ? (
          <path key={i} d={`M${x} ${y} q-9 22 0 46 q9 -24 0 -46Z`} fill="#3F7A45" />
        ) : (
          <g key={i}>
            <line x1={x} y1={y} x2={x} y2={y + 40} stroke="#2F5D3A" strokeWidth="1.2" />
            {[14, 28, 42].map((dy, k) => (
              <circle key={k} cx={x} cy={y + dy} r={k === 2 ? 9 : 7.5} fill={k % 2 ? "#FFC83D" : "#F29F05"} />
            ))}
            <circle cx={x} cy={y + 42} r="3" fill="#E8772E" />
          </g>
        );
      })}
    </svg>
  );
}

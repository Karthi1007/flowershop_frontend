// A row of colourful Little India–style shophouses: pastel facades, louvred windows,
// arched upper windows and the covered "five-foot way" at street level.
const FACADES = [
  ["#F6B8C8", "#B3123B"], ["#FFD27A", "#2F5D3A"], ["#A8D8C8", "#7A1631"], ["#C9B6E4", "#4A0D1E"],
  ["#F7A072", "#2F5D3A"], ["#9CC5E8", "#7A1631"], ["#F3E37C", "#B3123B"], ["#F5C2A5", "#2F5D3A"],
];

export default function Shophouses({ className = "" }: { className?: string }) {
  const w = 150;
  const n = 10;
  return (
    <svg viewBox={`0 0 ${w * n} 230`} preserveAspectRatio="xMidYMax slice" className={`block w-full ${className}`} aria-hidden>
      {Array.from({ length: n }).map((_, i) => {
        const [wall, trim] = FACADES[i % FACADES.length];
        const x = i * w;
        const tall = i % 3 === 1 ? 0 : 14;
        const top = 30 + tall;
        return (
          <g key={i}>
            {/* roof */}
            <path d={`M${x - 2} ${top} L${x + w / 2} ${top - 24} L${x + w + 2} ${top} Z`} fill="#A4492F" />
            <rect x={x} y={top} width={w} height={230 - top} fill={wall} stroke="#4A0D1E" strokeOpacity=".25" />
            {/* pediment */}
            <rect x={x + 8} y={top + 6} width={w - 16} height="12" rx="2" fill={trim} opacity=".85" />
            {/* upper arched windows with louvred shutters */}
            {[0, 1, 2].map((k) => {
              const wx = x + 18 + k * 40;
              const wy = top + 30;
              return (
                <g key={k}>
                  <path d={`M${wx} ${wy + 46} V${wy + 12} a14 12 0 0 1 28 0 V${wy + 46} Z`} fill="#fff" opacity=".9" />
                  <path d={`M${wx + 2} ${wy + 46} V${wy + 14} a12 10 0 0 1 24 0 V${wy + 46} Z`} fill={trim} opacity=".75" />
                  {[0, 1, 2, 3, 4].map((l) => (
                    <line key={l} x1={wx + 3} x2={wx + 25} y1={wy + 20 + l * 6} y2={wy + 20 + l * 6} stroke="#fff" strokeOpacity=".55" strokeWidth="1.5" />
                  ))}
                  <line x1={wx + 14} x2={wx + 14} y1={wy + 4} y2={wy + 46} stroke="#fff" strokeOpacity=".7" />
                </g>
              );
            })}
            {/* balcony ledge */}
            <rect x={x + 4} y={top + 84} width={w - 8} height="7" fill="#fff" opacity=".85" />
            {/* five-foot way: columns & arches */}
            <rect x={x} y={top + 98} width={w} height={230 - top - 98} fill="#4A0D1E" opacity=".18" />
            {[0, 1].map((k) => (
              <path key={k} d={`M${x + 10 + k * 68} 230 V${top + 128} a29 24 0 0 1 58 0 V230`} fill="#4A0D1E" opacity=".35" />
            ))}
            {[0, 1, 2].map((k) => (
              <rect key={k} x={x + k * 68 + 2} y={top + 98} width="8" height={230 - top - 98} fill={wall} />
            ))}
            {/* hanging marigold strand on alternating shops */}
            {i % 2 === 0 &&
              Array.from({ length: 9 }).map((_, k) => (
                <circle key={k} cx={x + 14 + k * 15} cy={top + 104 + Math.sin((k / 8) * Math.PI) * 8} r="4" fill={k % 2 ? "#FFC83D" : "#F29F05"} />
              ))}
          </g>
        );
      })}
    </svg>
  );
}

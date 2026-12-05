"use client";
import { useState } from "react";
import { inr } from "@/lib/format";

type Point = { date: string; revenue: number; orders: number };

/** Single-series bar chart: daily revenue for the last 14 days, with hover tooltip and a table fallback. */
export default function RevenueChart({ data }: { data: Point[] }) {
  const [hover, setHover] = useState<number | null>(null);
  const [table, setTable] = useState(false);
  const W = 700, H = 240, padL = 56, padB = 28, padT = 12;
  const max = Math.max(1, ...data.map((d) => d.revenue));
  const nice = niceMax(max);
  const plotW = W - padL - 8, plotH = H - padB - padT;
  const bw = plotW / data.length;
  const barW = Math.max(6, bw - 6);
  const y = (v: number) => padT + plotH - (v / nice) * plotH;
  const day = (s: string) => new Date(s + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "short" });

  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <h2 className="font-semibold text-maroon-deep">Revenue · last 14 days</h2>
        <button onClick={() => setTable((t) => !t)} className="text-xs text-ink/60 underline">{table ? "Show chart" : "Show table"}</button>
      </div>
      {table ? (
        <div className="max-h-64 overflow-auto text-sm">
          <table className="w-full">
            <thead className="text-left text-ink/50"><tr><th className="py-1">Date</th><th>Orders</th><th className="text-right">Revenue</th></tr></thead>
            <tbody>{data.map((d) => <tr key={d.date} className="border-t border-maroon/5"><td className="py-1">{day(d.date)}</td><td>{d.orders}</td><td className="text-right">{inr(d.revenue)}</td></tr>)}</tbody>
          </table>
        </div>
      ) : (
        <div className="relative">
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="Bar chart of daily revenue for the last 14 days" onMouseLeave={() => setHover(null)}>
            {[0, 0.5, 1].map((t) => (
              <g key={t}>
                <line x1={padL} x2={W - 8} y1={y(nice * t)} y2={y(nice * t)} stroke="#2A1215" strokeOpacity={t === 0 ? 0.25 : 0.08} />
                <text x={padL - 8} y={y(nice * t) + 4} textAnchor="end" fontSize="11" fill="#2A1215" fillOpacity=".55">{short(nice * t)}</text>
              </g>
            ))}
            {data.map((d, i) => {
              const x = padL + i * bw + (bw - barW) / 2;
              const h = Math.max(0, y(0) - y(d.revenue));
              const r = Math.min(4, h / 2, barW / 2);
              return (
                <g key={d.date} onMouseEnter={() => setHover(i)}>
                  <rect x={padL + i * bw} y={padT} width={bw} height={plotH} fill="transparent" />
                  {h > 0 && (
                    <path
                      d={`M${x} ${y(0)} V${y(d.revenue) + r} Q${x} ${y(d.revenue)} ${x + r} ${y(d.revenue)} H${x + barW - r} Q${x + barW} ${y(d.revenue)} ${x + barW} ${y(d.revenue) + r} V${y(0)} Z`}
                      fill="#7A1631"
                      fillOpacity={hover === null || hover === i ? 1 : 0.45}
                    />
                  )}
                  {(i % 2 === 0 || data.length <= 7) && (
                    <text x={padL + i * bw + bw / 2} y={H - 8} textAnchor="middle" fontSize="11" fill="#2A1215" fillOpacity=".55">{day(d.date)}</text>
                  )}
                </g>
              );
            })}
          </svg>
          {hover !== null && (
            <div
              className="pointer-events-none absolute -translate-x-1/2 rounded-xl bg-ink px-3 py-2 text-xs text-white shadow-lg"
              style={{ left: `${((padL + hover * bw + bw / 2) / W) * 100}%`, top: 0 }}
            >
              <p className="font-semibold">{day(data[hover].date)}</p>
              <p>{inr(data[hover].revenue)} · {data[hover].orders} order{data[hover].orders === 1 ? "" : "s"}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function niceMax(v: number) {
  const p = Math.pow(10, Math.floor(Math.log10(v)));
  return [1, 2, 2.5, 5, 10].map((m) => m * p).find((n) => n >= v) || v;
}
const short = (n: number) => (n >= 100000 ? `₹${(n / 100000).toFixed(1)}L` : n >= 1000 ? `₹${(n / 1000).toFixed(n % 1000 ? 1 : 0)}k` : `₹${n}`);

"use client";
import { STATUS_LABEL } from "@/lib/format";

export function PageTitle({ title, subtitle, action }: { title: string; subtitle?: string; action?: React.ReactNode }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="font-display text-4xl font-bold text-maroon">{title}</h1>
        {subtitle && <p className="mt-1 text-ink/60">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

export function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`rounded-2xl bg-white p-5 shadow-[0_1px_0_rgb(122_22_49/.06),0_10px_30px_-20px_rgb(74_13_30/.3)] ring-1 ring-maroon/5 ${className}`}>{children}</div>;
}

const STATUS_STYLE: Record<string, string> = {
  pending: "bg-amber-100 text-amber-900",
  confirmed: "bg-sky-100 text-sky-900",
  preparing: "bg-violet-100 text-violet-900",
  "out-for-delivery": "bg-orange-100 text-orange-900",
  delivered: "bg-emerald-100 text-emerald-900",
  cancelled: "bg-rose-100 text-rose-900",
  new: "bg-amber-100 text-amber-900",
  contacted: "bg-sky-100 text-sky-900",
  closed: "bg-emerald-100 text-emerald-900",
};
const STATUS_ICON: Record<string, string> = {
  pending: "●", confirmed: "✓", preparing: "✿", "out-for-delivery": "➜", delivered: "✔", cancelled: "✕", new: "●", contacted: "✓", closed: "✔",
};

export function StatusPill({ status }: { status: string }) {
  return (
    <span className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ${STATUS_STYLE[status] || "bg-gray-100"}`}>
      <span aria-hidden>{STATUS_ICON[status]}</span>
      {STATUS_LABEL[status] || status[0].toUpperCase() + status.slice(1)}
    </span>
  );
}

export function Empty({ children }: { children: React.ReactNode }) {
  return <div className="rounded-2xl border-2 border-dashed border-maroon/15 p-10 text-center text-ink/50">{children}</div>;
}

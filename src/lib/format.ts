/** Singapore dollars, e.g. S$168 or S$4.50 */
export const money = (n: number) => {
  const v = n || 0;
  const cents = Math.round(v * 100) % 100 !== 0;
  return `S$${v.toLocaleString("en-SG", { minimumFractionDigits: cents ? 2 : 0, maximumFractionDigits: 2 })}`;
};

export const discount = (price: number, mrp?: number) => (mrp && mrp > price ? Math.round(((mrp - price) / mrp) * 100) : 0);

export const categoryOf = (p: { category: unknown }) =>
  typeof p.category === "object" && p.category ? (p.category as { name: string; slug: string }) : null;

/** Normalise a Singapore phone number to its 8 local digits (drops +65 and spaces). */
export const sgPhone = (s: string) => s.replace(/\D/g, "").replace(/^65(?=\d{8}$)/, "").slice(-8);
export const isSgPhone = (s: string) => /^[3689]\d{7}$/.test(sgPhone(s));

export const STATUS_LABEL: Record<string, string> = {
  pending: "Order placed",
  confirmed: "Confirmed",
  preparing: "Being hand-tied",
  "out-for-delivery": "Out for delivery",
  delivered: "Delivered",
  cancelled: "Cancelled",
};

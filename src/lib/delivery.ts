// Distance-based delivery charges. The rules live in the database and are edited from
// the admin dashboard (Dashboard → Delivery charges); the API always recalculates the
// final charge when an order is placed.
import { money } from "./format";

export type DeliveryTier = { upToKm: number; fee: number };

export type DeliverySettings = {
  shopLabel: string;
  shopPostalCode: string;
  shopLat: number;
  shopLng: number;
  freeRadiusKm: number;
  tiers: DeliveryTier[];
  beyondFee: number;
  freeAboveAmount: number; // 0 = off
};

export type DeliveryQuote = {
  postalCode: string;
  found: boolean;
  distanceKm: number | null;
  fee: number;
  free: boolean;
  rule: string;
  freeRadiusKm: number;
  address: { street: string; building: string; area: string } | null;
};

/** Used only if the API can't be reached while rendering. */
export const DEFAULT_DELIVERY: DeliverySettings = {
  shopLabel: "Little India",
  shopPostalCode: "209000",
  shopLat: 1.3132269,
  shopLng: 103.8604258,
  freeRadiusKm: 6,
  tiers: [
    { upToKm: 10, fee: 8 },
    { upToKm: 15, fee: 12 },
    { upToKm: 25, fee: 15 },
  ],
  beyondFee: 20,
  freeAboveAmount: 0,
};

const km = (n: number) => `${Number(n.toFixed(1))} km`;

export const freeDeliveryText = (d: DeliverySettings) => `Free delivery within ${km(d.freeRadiusKm)} of ${d.shopLabel}`;

/** Human-readable charge table, e.g. [{label:"Up to 6 km", fee:"FREE"}, …] */
export function chargeTable(d: DeliverySettings) {
  const tiers = [...d.tiers].sort((a, b) => a.upToKm - b.upToKm);
  const rows = [{ label: `Within ${km(d.freeRadiusKm)}`, fee: "FREE" }];
  let from = d.freeRadiusKm;
  for (const t of tiers) {
    rows.push({ label: `${km(from)} – ${km(t.upToKm)}`, fee: money(t.fee) });
    from = t.upToKm;
  }
  rows.push({ label: `Beyond ${km(from)}`, fee: money(d.beyondFee) });
  return rows;
}

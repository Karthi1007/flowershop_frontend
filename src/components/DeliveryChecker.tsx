"use client";
import { useState } from "react";
import { chargeTable, freeDeliveryText, type DeliverySettings } from "@/lib/delivery";
import { money } from "@/lib/format";
import { useDeliveryQuote, useSavedPostalCode } from "./useDeliveryQuote";

/** "Check delivery charge" box – shown before checkout (product page, cart). */
export default function DeliveryChecker({ settings, subtotal = 0, compact = false }: { settings: DeliverySettings; subtotal?: number; compact?: boolean }) {
  const [postal, setPostal] = useSavedPostalCode();
  const { quote, loading, error } = useDeliveryQuote(postal, subtotal);
  const [showRates, setShowRates] = useState(false);

  return (
    <div className={`rounded-2xl bg-white ring-1 ring-maroon/10 ${compact ? "p-4" : "p-5"}`}>
      <div className="flex items-center justify-between gap-2">
        <p className="text-sm font-semibold text-maroon-deep">🛵 Check delivery charge</p>
        <button type="button" onClick={() => setShowRates((s) => !s)} className="text-xs text-kumkum underline">
          {showRates ? "Hide rates" : "See rates"}
        </button>
      </div>
      <p className="mt-0.5 text-xs text-ink/55">{freeDeliveryText(settings)}</p>
      <label className="mt-3 flex items-center gap-2">
        <span className="sr-only">Singapore postal code</span>
        <input
          value={postal}
          onChange={(e) => setPostal(e.target.value)}
          inputMode="numeric"
          maxLength={6}
          placeholder="Enter postal code, e.g. 310123"
          className="input py-2 text-sm"
          autoComplete="postal-code"
        />
      </label>
      <div className="mt-2 min-h-5 text-sm" aria-live="polite">
        {loading && <span className="text-ink/50">Checking distance…</span>}
        {!loading && error && <span className="text-kumkum">{error}</span>}
        {!loading && quote && (
          quote.found ? (
            <span>
              📍 {quote.address?.area ? `${quote.address.area} · ` : ""}{quote.distanceKm} km from our shop ·{" "}
              {quote.free ? <b className="text-leaf">FREE delivery</b> : <b className="text-maroon">{money(quote.fee)} delivery</b>}
            </span>
          ) : (
            <span className="text-ink/70">We couldn’t pinpoint this postal code – standard delivery {money(quote.fee)} applies.</span>
          )
        )}
      </div>
      {showRates && (
        <table className="mt-3 w-full text-sm">
          <tbody>
            {chargeTable(settings).map((r) => (
              <tr key={r.label} className="border-t border-maroon/5">
                <td className="py-1.5 text-ink/70">{r.label}</td>
                <td className={`py-1.5 text-right font-semibold ${r.fee === "FREE" ? "text-leaf" : "text-maroon"}`}>{r.fee}</td>
              </tr>
            ))}
            {settings.freeAboveAmount > 0 && (
              <tr className="border-t border-maroon/5">
                <td className="py-1.5 text-ink/70">Orders of {money(settings.freeAboveAmount)}+</td>
                <td className="py-1.5 text-right font-semibold text-leaf">FREE anywhere</td>
              </tr>
            )}
          </tbody>
        </table>
      )}
    </div>
  );
}

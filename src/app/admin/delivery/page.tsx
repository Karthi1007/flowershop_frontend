"use client";
import { useState } from "react";
import { errorMessage, useGetDeliverySettingsQuery, useLazyGetDeliveryQuoteQuery, useUpdateDeliverySettingsMutation } from "@/store/api";
import { chargeTable, type DeliveryQuote, type DeliverySettings, type DeliveryTier } from "@/lib/delivery";
import { money } from "@/lib/format";
import { Card, PageTitle } from "@/components/admin/ui";

type Form = Omit<DeliverySettings, "tiers"> & { tiers: { upToKm: string; fee: string }[] };

const toForm = (d: DeliverySettings): Form => ({ ...d, tiers: d.tiers.map((t) => ({ upToKm: String(t.upToKm), fee: String(t.fee) })) });

export default function DeliveryChargesAdmin() {
  const { data, error } = useGetDeliverySettingsQuery();
  if (error) return <p className="text-kumkum">{errorMessage(error)}</p>;
  if (!data) return <p>Loading…</p>;
  return <DeliveryEditor saved={data} />;
}

function DeliveryEditor({ saved }: { saved: DeliverySettings }) {
  const [f, setF] = useState<Form>(() => toForm(saved));
  const [updateSettings, { isLoading: busy }] = useUpdateDeliverySettingsMutation();
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [testPostal, setTestPostal] = useState("");
  const [test, setTest] = useState<DeliveryQuote | null>(null);
  const [testErr, setTestErr] = useState("");
  const [getQuote] = useLazyGetDeliveryQuoteQuery();

  const preview: DeliverySettings = {
    ...f,
    freeRadiusKm: Number(f.freeRadiusKm) || 0,
    beyondFee: Number(f.beyondFee) || 0,
    freeAboveAmount: Number(f.freeAboveAmount) || 0,
    tiers: f.tiers.filter((t) => t.upToKm !== "" && t.fee !== "").map((t): DeliveryTier => ({ upToKm: Number(t.upToKm), fee: Number(t.fee) })),
  };
  const dirty = JSON.stringify(preview) !== JSON.stringify({ ...saved, tiers: saved.tiers });

  const setTier = (i: number, k: "upToKm" | "fee", v: string) => setF({ ...f, tiers: f.tiers.map((t, j) => (j === i ? { ...t, [k]: v } : t)) });
  const addTier = () => {
    const last = Math.max(Number(f.freeRadiusKm) || 0, ...f.tiers.map((t) => Number(t.upToKm) || 0));
    const lastFee = Number(f.tiers.at(-1)?.fee) || 5;
    setF({ ...f, tiers: [...f.tiers, { upToKm: String(last + 5), fee: String(lastFee + 3) }] });
  };

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setMsg(null);
    try {
      const d = await updateSettings({
        shopLabel: f.shopLabel,
        shopPostalCode: f.shopPostalCode,
        freeRadiusKm: preview.freeRadiusKm,
        tiers: preview.tiers,
        beyondFee: preview.beyondFee,
        freeAboveAmount: preview.freeAboveAmount,
      }).unwrap();
      setF(toForm(d));
      setMsg({ ok: true, text: "Saved. Customers now see the new delivery charges." });
      setTest(null);
    } catch (err) {
      setMsg({ ok: false, text: errorMessage(err) });
    }
  }

  async function runTest() {
    setTestErr("");
    setTest(null);
    try {
      setTest(await getQuote({ postalCode: testPostal, subtotal: 0 }).unwrap());
    } catch (err) {
      setTestErr(errorMessage(err));
    }
  }

  return (
    <form onSubmit={save}>
      <PageTitle
        title="Delivery charges"
        subtitle="Free delivery near the shop, distance-based charges further away"
        action={<button disabled={busy || !dirty} className="btn btn-primary disabled:opacity-50">{busy ? "Saving…" : dirty ? "Save changes" : "Saved"}</button>}
      />
      {msg && <p role="status" className={`mb-4 rounded-xl p-3 text-sm ${msg.ok ? "bg-emerald-50 text-emerald-900" : "bg-kumkum/10 text-kumkum"}`}>{msg.ok ? "✓ " : "✕ "}{msg.text}</p>}

      <div className="grid gap-6 xl:grid-cols-[1.3fr_1fr]">
        <div className="space-y-6">
          <Card className="space-y-4">
            <h2 className="font-semibold text-maroon-deep">1. Free delivery radius</h2>
            <p className="text-sm text-ink/60">Orders delivered within this distance of the shop pay nothing for delivery.</p>
            <div className="flex items-center gap-4">
              <input type="range" min={0} max={15} step={0.5} value={f.freeRadiusKm} onChange={(e) => setF({ ...f, freeRadiusKm: Number(e.target.value) })} className="flex-1 accent-maroon" aria-label="Free delivery radius in km" />
              <label className="flex items-center gap-2">
                <input type="number" min={0} step={0.5} value={f.freeRadiusKm} onChange={(e) => setF({ ...f, freeRadiusKm: Number(e.target.value) })} className="input w-24" />
                <span className="text-sm font-medium">km</span>
              </label>
            </div>
          </Card>

          <Card className="space-y-4">
            <h2 className="font-semibold text-maroon-deep">2. Charges beyond the free radius</h2>
            <p className="text-sm text-ink/60">Each band covers the distance from the previous band up to the km you set.</p>
            <table className="w-full text-sm">
              <thead className="text-left text-ink/50">
                <tr><th className="pb-2">From</th><th className="pb-2">Up to (km)</th><th className="pb-2">Charge (S$)</th><th /></tr>
              </thead>
              <tbody>
                {f.tiers.map((t, i) => {
                  const from = i ? f.tiers[i - 1].upToKm || "?" : f.freeRadiusKm;
                  return (
                    <tr key={i} className="border-t border-maroon/5">
                      <td className="py-2 tabular-nums text-ink/60">{from} km</td>
                      <td className="py-2 pr-3"><input type="number" min={0} step={0.5} required value={t.upToKm} onChange={(e) => setTier(i, "upToKm", e.target.value)} className="input py-2" aria-label={`Band ${i + 1} up to km`} /></td>
                      <td className="py-2 pr-3"><input type="number" min={0} step={0.5} required value={t.fee} onChange={(e) => setTier(i, "fee", e.target.value)} className="input py-2" aria-label={`Band ${i + 1} charge`} /></td>
                      <td className="py-2 text-right"><button type="button" onClick={() => setF({ ...f, tiers: f.tiers.filter((_, j) => j !== i) })} className="rounded-lg px-2 py-1 text-kumkum hover:bg-kumkum/10" aria-label={`Remove band ${i + 1}`}>✕</button></td>
                    </tr>
                  );
                })}
                <tr className="border-t border-maroon/5">
                  <td className="py-2 pr-3 text-ink/60">Beyond</td>
                  <td className="py-2 text-ink/50">(all further distances)</td>
                  <td className="py-2 pr-3"><input type="number" min={0} step={0.5} required value={f.beyondFee} onChange={(e) => setF({ ...f, beyondFee: Number(e.target.value) })} className="input py-2" aria-label="Charge beyond last band" /></td>
                  <td />
                </tr>
              </tbody>
            </table>
            <button type="button" onClick={addTier} className="btn btn-outline py-2 text-sm text-maroon">+ Add distance band</button>
            <p className="text-xs text-ink/50">The “beyond” charge is also used if a postal code can’t be located.</p>
          </Card>

          <Card className="space-y-4">
            <h2 className="font-semibold text-maroon-deep">3. Optional extras</h2>
            <label className="block">
              <span className="text-sm font-medium">Free delivery anywhere for orders of (S$)</span>
              <input type="number" min={0} step={1} value={f.freeAboveAmount} onChange={(e) => setF({ ...f, freeAboveAmount: Number(e.target.value) })} className="input mt-1 max-w-48" />
              <span className="mt-1 block text-xs text-ink/50">Set 0 to turn this off.</span>
            </label>
            <div className="grid gap-4 sm:grid-cols-2">
              <label><span className="text-sm font-medium">Shop area name</span><input value={f.shopLabel} onChange={(e) => setF({ ...f, shopLabel: e.target.value })} className="input mt-1" /></label>
              <label>
                <span className="text-sm font-medium">Shop postal code (distance measured from here)</span>
                <input value={f.shopPostalCode} inputMode="numeric" maxLength={6} onChange={(e) => setF({ ...f, shopPostalCode: e.target.value.replace(/\D/g, "") })} className="input mt-1" />
              </label>
            </div>
            <p className="text-xs text-ink/50">Current shop location: {saved?.shopLat.toFixed(5)}, {saved?.shopLng.toFixed(5)}</p>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <h2 className="font-semibold text-maroon-deep">What customers will see</h2>
            <Zones d={preview} />
            <table className="mt-4 w-full text-sm">
              <tbody>
                {chargeTable(preview).map((r) => (
                  <tr key={r.label} className="border-t border-maroon/5">
                    <td className="py-2 text-ink/70">{r.label}</td>
                    <td className={`py-2 text-right font-semibold ${r.fee === "FREE" ? "text-leaf" : "text-maroon"}`}>{r.fee}</td>
                  </tr>
                ))}
                {preview.freeAboveAmount > 0 && (
                  <tr className="border-t border-maroon/5"><td className="py-2 text-ink/70">Orders of {money(preview.freeAboveAmount)}+</td><td className="py-2 text-right font-semibold text-leaf">FREE</td></tr>
                )}
              </tbody>
            </table>
            {dirty && <p className="mt-3 text-xs text-saffron">Preview of unsaved changes – press “Save changes” to apply.</p>}
          </Card>

          <Card className="space-y-3">
            <h2 className="font-semibold text-maroon-deep">Test a postal code</h2>
            <div className="flex gap-2">
              <input value={testPostal} onChange={(e) => setTestPostal(e.target.value.replace(/\D/g, "").slice(0, 6))} inputMode="numeric" placeholder="e.g. 560123" className="input" />
              <button type="button" onClick={runTest} disabled={testPostal.length !== 6} className="btn btn-primary py-2 disabled:opacity-50">Check</button>
            </div>
            {testErr && <p className="text-sm text-kumkum">{testErr}</p>}
            {test && (
              <p className="text-sm">
                {test.found ? <>📍 {test.address?.area || test.postalCode} · <b>{test.distanceKm} km</b> → </> : <>Couldn’t locate this postal code → </>}
                {test.free ? <b className="text-leaf">FREE</b> : <b className="text-maroon">{money(test.fee)}</b>}
                <span className="block text-xs text-ink/50">{test.rule} (uses saved settings)</span>
              </p>
            )}
            <p className="text-xs text-ink/50">
              Distance is measured in a straight line from the shop. Roads are usually 20–40% longer, so you may want to set bands a little generously.
            </p>
          </Card>
        </div>
      </div>
    </form>
  );
}

/** Concentric delivery zones around the shop (free radius + each distance band). */
function Zones({ d }: { d: DeliverySettings }) {
  const tiers = [...d.tiers].sort((a, b) => a.upToKm - b.upToKm);
  const maxKm = Math.max(d.freeRadiusKm, ...tiers.map((t) => t.upToKm), 1) * 1.12;
  const R = 130;
  const r = (km: number) => (km / maxKm) * R;
  const shades = ["#F6D7DF", "#EDB8C6", "#E296AC", "#D57492", "#C5537A", "#B3123B"];
  return (
    <svg viewBox="-150 -150 300 300" className="mx-auto mt-4 w-full max-w-xs" role="img" aria-label={`Delivery zones: free within ${d.freeRadiusKm} km, then ${tiers.length} paid bands`}>
      <circle r={R + 12} fill="#FBF3EA" />
      {[...tiers].reverse().map((t, i) => (
        <circle key={t.upToKm} r={r(t.upToKm)} fill={shades[Math.min(tiers.length - 1 - i, shades.length - 1)]} stroke="#fff" strokeWidth="2" />
      ))}
      <circle r={r(d.freeRadiusKm)} fill="#CFE3C9" stroke="#fff" strokeWidth="2" />
      {tiers.map((t, i) => (
        <text key={t.upToKm} x={0} y={-r(t.upToKm) + 13} textAnchor="middle" fontSize="10" fontWeight="600" fill={i > 2 ? "#fff" : "#4A0D1E"}>
          ≤{t.upToKm} km · {money(t.fee)}
        </text>
      ))}
      <text y={-6} textAnchor="middle" fontSize="11" fontWeight="700" fill="#2F5D3A">FREE</text>
      <text y={8} textAnchor="middle" fontSize="10" fill="#2F5D3A">≤{d.freeRadiusKm} km</text>
      <circle r="4" cy={20} fill="#7A1631" />
      <text y={33} textAnchor="middle" fontSize="9" fill="#2A1215">{d.shopLabel}</text>
    </svg>
  );
}

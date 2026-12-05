"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/client-api";
import type { Enquiry } from "@/lib/types";
import { Card, Empty, PageTitle, StatusPill } from "@/components/admin/ui";

export default function EnquiriesAdmin() {
  const [items, setItems] = useState<Enquiry[] | null>(null);
  const load = () => api<Enquiry[]>("/enquiries").then(setItems);
  useEffect(() => { load(); }, []);

  async function setStatus(e: Enquiry, status: string) {
    await api(`/enquiries/${e._id}`, { method: "PATCH", json: { status } });
    load();
  }
  async function remove(e: Enquiry) {
    if (!confirm("Delete this enquiry?")) return;
    await api(`/enquiries/${e._id}`, { method: "DELETE" });
    load();
  }

  return (
    <>
      <PageTitle title="Enquiries" subtitle="Wedding, event and contact form requests" />
      {!items ? <p>Loading…</p> : !items.length ? <Empty>No enquiries yet.</Empty> : (
        <div className="grid gap-4 lg:grid-cols-2">
          {items.map((e) => (
            <Card key={e._id}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-display text-2xl font-bold text-maroon">{e.name}</p>
                  <p className="text-sm text-ink/60">{e.eventType}{e.eventDate ? ` · ${new Date(e.eventDate).toLocaleDateString("en-SG", { dateStyle: "medium" })}` : ""}</p>
                </div>
                <StatusPill status={e.status} />
              </div>
              <p className="mt-3 whitespace-pre-line text-sm text-ink/80">{e.message}</p>
              <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
                <a href={`tel:${e.phone}`} className="font-medium text-kumkum">📞 {e.phone}</a>
                {e.email && <a href={`mailto:${e.email}`} className="text-ink/60">{e.email}</a>}
                <span className="ml-auto text-xs text-ink/40">{new Date(e.createdAt).toLocaleString("en-SG", { dateStyle: "medium", timeStyle: "short" })}</span>
              </div>
              <div className="mt-4 flex gap-2 border-t border-maroon/5 pt-3">
                <select className="input py-1.5 text-sm" value={e.status} onChange={(ev) => setStatus(e, ev.target.value)}>
                  <option value="new">New</option><option value="contacted">Contacted</option><option value="closed">Closed</option>
                </select>
                <button onClick={() => remove(e)} className="rounded-lg px-3 text-sm text-kumkum hover:bg-kumkum/10">Delete</button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </>
  );
}

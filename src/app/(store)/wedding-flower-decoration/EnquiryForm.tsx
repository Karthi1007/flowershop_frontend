"use client";
import { useState } from "react";
import { errorMessage, useCreateEnquiryMutation } from "@/store/api";

export default function EnquiryForm({ defaultType = "Wedding" }: { defaultType?: string }) {
  const [form, setForm] = useState({ name: "", phone: "", email: "", eventType: defaultType, eventDate: "", message: "" });
  const [state, setState] = useState<"idle" | "busy" | "done">("idle");
  const [error, setError] = useState("");
  const [createEnquiry] = useCreateEnquiryMutation();
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setForm({ ...form, [k]: e.target.value });

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState("busy");
    setError("");
    try {
      await createEnquiry({ ...form, eventDate: form.eventDate || undefined }).unwrap();
      setState("done");
    } catch (err) {
      setError(errorMessage(err));
      setState("idle");
    }
  }

  if (state === "done")
    return (
      <div className="grid place-items-center rounded-3xl bg-white p-12 text-center ring-1 ring-maroon/10">
        <div>
          <p className="text-6xl">💐</p>
          <p className="mt-4 font-display text-3xl font-bold text-maroon">Thank you, {form.name.split(" ")[0]}!</p>
          <p className="mt-2 text-ink/65">Our florist will call you on {form.phone} within 24 hours.</p>
        </div>
      </div>
    );

  return (
    <form onSubmit={submit} className="space-y-4 rounded-3xl bg-white p-6 shadow-xl ring-1 ring-maroon/10 md:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <label><span className="text-sm font-medium">Your name *</span><input required className="input mt-1" value={form.name} onChange={set("name")} /></label>
        <label><span className="text-sm font-medium">Mobile *</span><input required className="input mt-1" inputMode="tel" value={form.phone} onChange={set("phone")} /></label>
        <label><span className="text-sm font-medium">Email</span><input type="email" className="input mt-1" value={form.email} onChange={set("email")} /></label>
        <label><span className="text-sm font-medium">Event date</span><input type="date" className="input mt-1" value={form.eventDate} onChange={set("eventDate")} /></label>
        <label className="sm:col-span-2"><span className="text-sm font-medium">Event type</span>
          <select className="input mt-1" value={form.eventType} onChange={set("eventType")}>
            {["Wedding", "Engagement", "Reception", "Housewarming", "Temple / Pooja", "Corporate event", "Other"].map((t) => <option key={t}>{t}</option>)}
          </select>
        </label>
        <label className="sm:col-span-2"><span className="text-sm font-medium">What do you need? *</span>
          <textarea required rows={4} className="input mt-1" value={form.message} onChange={set("message")} placeholder="e.g. 2 rose-jasmine garlands, bridal jada and mandap decoration for 300 guests" />
        </label>
      </div>
      {error && <p role="alert" className="text-sm text-kumkum">{error}</p>}
      <button disabled={state === "busy"} className="btn btn-primary w-full">{state === "busy" ? "Sending…" : "Request free quote"}</button>
    </form>
  );
}

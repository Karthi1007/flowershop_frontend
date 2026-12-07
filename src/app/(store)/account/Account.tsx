"use client";
import Link from "next/link";
import { useState } from "react";
import { errorMessage, useLoginMutation, useMyOrdersQuery, useRegisterMutation } from "@/store/api";
import { useSession } from "@/store/hooks";
import { STATUS_LABEL, money } from "@/lib/format";

export default function Account() {
  const { user, signIn, signOut } = useSession();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "" });
  const { data: orders = [] } = useMyOrdersQuery(undefined, { skip: !user });
  const [login, loginState] = useLoginMutation();
  const [register, registerState] = useRegisterMutation();
  const busy = loginState.isLoading || registerState.isLoading;
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    try {
      const res = await (mode === "login" ? login({ email: form.email, password: form.password }) : register(form)).unwrap();
      signIn(res.token, res.user);
    } catch (err) {
      setError(errorMessage(err));
    }
  }

  if (user)
    return (
      <div className="kolam min-h-[60vh]">
        <div className="mx-auto max-w-3xl px-4 py-16">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="font-display text-5xl font-bold text-maroon">Vanakkam, {user.name.split(" ")[0]}!</h1>
              <p className="text-ink/60">{user.email}</p>
            </div>
            <div className="flex gap-2">
              {user.role === "admin" && <Link href="/admin" className="btn btn-gold">Open dashboard</Link>}
              <button onClick={signOut} className="btn btn-outline text-maroon">Log out</button>
            </div>
          </div>
          <h2 className="mt-12 font-display text-3xl font-bold text-maroon">My orders</h2>
          {orders.length === 0 ? (
            <p className="mt-4 rounded-2xl bg-white p-8 text-center text-ink/60">No orders yet. <Link href="/shop" className="text-kumkum underline">Start shopping</Link></p>
          ) : (
            <ul className="mt-4 space-y-3">
              {orders.map((o) => (
                <li key={o._id} className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-white p-5 ring-1 ring-maroon/10">
                  <div>
                    <p className="font-semibold text-maroon">{o.orderNumber}</p>
                    <p className="text-sm text-ink/60">{new Date(o.createdAt).toLocaleDateString("en-SG", { dateStyle: "medium" })} · {o.items.length} item(s)</p>
                  </div>
                  <span className="rounded-full bg-cream px-3 py-1 text-sm font-medium text-maroon">{STATUS_LABEL[o.status]}</span>
                  <b>{money(o.total)}</b>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    );

  return (
    <div className="kolam min-h-[60vh]">
      <div className="mx-auto max-w-md px-4 py-16">
        <h1 className="text-center font-display text-5xl font-bold text-maroon">{mode === "login" ? "Welcome back" : "Create account"}</h1>
        <form onSubmit={submit} className="mt-8 space-y-4 rounded-3xl bg-white p-6 ring-1 ring-maroon/10">
          {mode === "register" && (
            <>
              <input required className="input" placeholder="Full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              <input className="input" placeholder="Mobile number" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            </>
          )}
          <input required type="email" className="input" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} autoComplete="email" />
          <input required type="password" minLength={6} className="input" placeholder="Password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} autoComplete={mode === "login" ? "current-password" : "new-password"} />
          {error && <p role="alert" className="text-sm text-kumkum">{error}</p>}
          <button disabled={busy} className="btn btn-primary w-full">{busy ? "Please wait…" : mode === "login" ? "Log in" : "Sign up"}</button>
          <p className="text-center text-sm text-ink/60">
            {mode === "login" ? "New here?" : "Already have an account?"}{" "}
            <button type="button" className="font-semibold text-kumkum underline" onClick={() => setMode(mode === "login" ? "register" : "login")}>
              {mode === "login" ? "Create an account" : "Log in"}
            </button>
          </p>
        </form>
      </div>
    </div>
  );
}

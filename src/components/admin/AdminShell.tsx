"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { errorMessage, useLoginMutation, useMeQuery } from "@/store/api";
import { useAppDispatch, useSession } from "@/store/hooks";
import { setUser } from "@/store/slices/authSlice";
import PasswordInput from "@/components/PasswordInput";

const NAV = [
  { href: "/admin", label: "Overview", icon: "◈" },
  { href: "/admin/orders", label: "Orders", icon: "🧾" },
  { href: "/admin/products", label: "Products", icon: "🌸" },
  { href: "/admin/categories", label: "Categories", icon: "🗂" },
  { href: "/admin/enquiries", label: "Enquiries", icon: "💬" },
  { href: "/admin/delivery", label: "Delivery charges", icon: "🛵" },
];

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const { user, token, hydrated, signOut } = useSession();
  const dispatch = useAppDispatch();
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Re-validate the stored token with the API (a 401 logs out automatically in the RTK base query)
  const me = useMeQuery(undefined, { skip: !token });
  useEffect(() => {
    if (me.data?.user) dispatch(setUser(me.data.user));
  }, [me.data, dispatch]);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- close sidebar on navigation (mobile)
  useEffect(() => setOpen(false), [pathname]);

  if (!hydrated || (token && me.isLoading)) return <div className="grid min-h-screen place-items-center text-maroon">Loading…</div>;
  if (!user || user.role !== "admin") return <AdminLogin notAdmin={!!user} />;

  return (
    <div className="min-h-screen bg-[#FBF6EE] lg:grid lg:grid-cols-[260px_1fr]">
      <aside className={`fixed inset-y-0 left-0 z-40 w-[260px] bg-maroon-deep text-ivory transition-transform lg:static lg:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="kolam-light flex h-full flex-col p-5">
          <Link href="/admin" className="block px-2 py-3"><Image src="/logo-dark.svg" alt="Petals World" width={200} height={52} unoptimized /></Link>
          <nav className="mt-8 flex flex-col gap-1" aria-label="Dashboard">
            {NAV.map((n) => {
              const active = n.href === "/admin" ? pathname === "/admin" : pathname.startsWith(n.href);
              return (
                <Link key={n.href} href={n.href} className={`flex items-center gap-3 rounded-xl px-4 py-3 text-[15px] transition ${active ? "bg-ivory text-maroon font-semibold shadow" : "text-ivory/75 hover:bg-white/10"}`}>
                  <span className="w-5 text-center">{n.icon}</span>{n.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-auto space-y-2 border-t border-white/10 pt-4 text-sm">
            <Link href="/" target="_blank" className="block rounded-lg px-4 py-2 text-ivory/70 hover:bg-white/10">↗ View storefront</Link>
            <div className="px-4 text-ivory/50">{user.email}</div>
            <button onClick={signOut} className="w-full rounded-lg px-4 py-2 text-left text-marigold hover:bg-white/10">Log out</button>
          </div>
        </div>
      </aside>
      {open && <div className="fixed inset-0 z-30 bg-black/40 lg:hidden" onClick={() => setOpen(false)} />}
      <div className="min-w-0">
        <header className="sticky top-0 z-20 flex items-center gap-3 border-b border-maroon/10 bg-[#FBF6EE]/90 px-4 py-3 backdrop-blur lg:hidden">
          <button onClick={() => setOpen(true)} className="rounded-lg border border-maroon/15 px-3 py-1.5" aria-label="Open navigation">☰</button>
          <span className="font-display text-xl font-bold text-maroon">Dashboard</span>
        </header>
        <main className="mx-auto max-w-7xl p-4 md:p-8">{children}</main>
      </div>
    </div>
  );
}

function AdminLogin({ notAdmin }: { notAdmin: boolean }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(notAdmin ? "This account does not have admin access." : "");
  const [login, { isLoading: busy }] = useLoginMutation();
  const { signIn } = useSession();

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    try {
      const r = await login({ email, password }).unwrap();
      if (r.user.role !== "admin") throw new Error("This account does not have admin access.");
      signIn(r.token, r.user);
    } catch (err) {
      setError(errorMessage(err));
    }
  }

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden overflow-hidden bg-maroon-deep lg:block">
        <div className="kolam-light absolute inset-0" />
        <div className="relative flex h-full flex-col justify-between p-12 text-ivory">
          <Image src="/logo-dark.svg" alt="Sri Manikandan Petals World" width={260} height={68} unoptimized />
          <div>
            <p className="font-display text-5xl font-bold leading-tight">Every garland,<br /><span className="italic text-marigold">every order</span>, in one place.</p>
            <p className="mt-4 text-ivory/70">Manage products, orders and wedding enquiries for your flower shop.</p>
          </div>
          <p className="font-tamil text-gold-light" lang="ta">மலர்களால் மனங்களை இணைப்போம்</p>
        </div>
      </div>
      <div className="kolam grid place-items-center p-6">
        <form onSubmit={submit} className="w-full max-w-sm space-y-4 rounded-3xl bg-white p-8 shadow-xl ring-1 ring-maroon/10">
          <Image src="/logo-mark.svg" alt="" width={64} height={64} unoptimized className="mx-auto" />
          <h1 className="text-center font-display text-3xl font-bold text-maroon">Admin sign in</h1>
          <input required type="email" className="input" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="username" />
          <PasswordInput required placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" />
          {error && <p role="alert" className="text-sm text-kumkum">{error}</p>}
          <button disabled={busy} className="btn btn-primary w-full">{busy ? "Signing in…" : "Sign in"}</button>
          <Link href="/" className="block text-center text-sm text-ink/60 hover:text-kumkum">← Back to store</Link>
        </form>
      </div>
    </div>
  );
}

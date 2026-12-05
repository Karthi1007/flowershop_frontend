"use client";
// Browser-side API client (cart checkout, account, admin dashboard).
export const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

const TOKEN_KEY = "pw_token";
const USER_KEY = "pw_user";

export type SessionUser = { id: string; name: string; email: string; phone?: string; role: "admin" | "customer" };

export const session = {
  get token() {
    return typeof window === "undefined" ? null : localStorage.getItem(TOKEN_KEY);
  },
  get user(): SessionUser | null {
    if (typeof window === "undefined") return null;
    try {
      return JSON.parse(localStorage.getItem(USER_KEY) || "null");
    } catch {
      return null;
    }
  },
  set(token: string, user: SessionUser) {
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(USER_KEY, JSON.stringify(user));
    window.dispatchEvent(new Event("pw-session"));
  },
  clear() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    window.dispatchEvent(new Event("pw-session"));
  },
};

export async function api<T = unknown>(path: string, init: RequestInit & { json?: unknown } = {}): Promise<T> {
  const headers = new Headers(init.headers);
  const token = session.token;
  if (token) headers.set("Authorization", `Bearer ${token}`);
  let body = init.body;
  if (init.json !== undefined) {
    headers.set("Content-Type", "application/json");
    body = JSON.stringify(init.json);
  }
  const res = await fetch(`${API_URL}${path}`, { ...init, headers, body });
  const data = await res.json().catch(() => ({}));
  if (res.status === 401 && token) session.clear();
  if (!res.ok) throw new Error((data as { message?: string }).message || `Request failed (${res.status})`);
  return data as T;
}

/** Ask the Next.js server to refresh cached catalogue pages after an admin edit. */
export async function refreshStorefront() {
  try {
    await fetch("/api/revalidate", { method: "POST", headers: { Authorization: `Bearer ${session.token}` } });
  } catch {
    /* non-critical */
  }
}

"use client";
import { useEffect } from "react";
import { Provider } from "react-redux";
import { makeStore, STORAGE, type AppStore } from "./store";
import { hydrateAuth } from "./slices/authSlice";
import { hydrateCart } from "./slices/cartSlice";

const read = <T,>(key: string, fallback: T): T => {
  try {
    const v = localStorage.getItem(key);
    return v ? (JSON.parse(v) as T) : fallback;
  } catch {
    return fallback;
  }
};

// Created once when this module loads (Redux calls Math.random() while building a store, which
// Next.js does not allow during prerendering). In the browser this is one store per tab. On the
// server it is never written to: saved cart/session are restored and every API call runs in
// browser effects or event handlers, so no customer data can leak between requests.
const store: AppStore = makeStore();
// What the server rendered with. Components that hydrate later (inside <Suspense>) read this during
// hydration so their first render matches the HTML, then update to the restored cart/session.
const serverState = store.getState();

export default function StoreProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    store.dispatch(hydrateCart(read(STORAGE.cart, [])));
    store.dispatch(hydrateAuth({ token: localStorage.getItem(STORAGE.token), user: read(STORAGE.user, null) }));
  }, []);

  return <Provider store={store} serverState={serverState}>{children}</Provider>;
}

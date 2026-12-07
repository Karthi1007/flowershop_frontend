"use client";
import { useEffect, useState } from "react";
import { errorMessage, useGetDeliveryQuoteQuery } from "@/store/api";

const KEY = "pw_postal";
const valid = (pc: string) => /^\d{6}$/.test(pc);

/** Remembers the customer's postal code across product page, cart and checkout. */
export function useSavedPostalCode() {
  const [postal, setPostal] = useState("");
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- read saved value once in the browser
    setPostal(localStorage.getItem(KEY) || "");
  }, []);
  const update = (v: string) => {
    const clean = v.replace(/\D/g, "").slice(0, 6);
    setPostal(clean);
    if (clean.length === 6) localStorage.setItem(KEY, clean);
  };
  return [postal, update] as const;
}

/** Delivery charge for a 6-digit postal code, via RTK Query (debounced, cached per postal code). */
export function useDeliveryQuote(postalCode: string, subtotal = 0) {
  const [args, setArgs] = useState<{ postalCode: string; subtotal: number } | null>(null);

  useEffect(() => {
    const t = setTimeout(() => setArgs(valid(postalCode) ? { postalCode, subtotal } : null), 400);
    return () => clearTimeout(t);
  }, [postalCode, subtotal]);

  const { currentData, isFetching, error } = useGetDeliveryQuoteQuery(args!, { skip: !args });
  const settled = !!args && args.postalCode === postalCode && args.subtotal === subtotal;

  if (!valid(postalCode)) return { quote: null, loading: false, error: "" };
  return {
    quote: settled ? currentData ?? null : null,
    loading: !settled || isFetching,
    error: settled && error ? errorMessage(error) : "",
  };
}

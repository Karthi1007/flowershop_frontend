"use client";
import { useCallback, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "./store";
import { addItem, clearCart, removeItem, setCartOpen, setQty, type CartItem } from "./slices/cartSlice";
import { logout, setCredentials, type SessionUser } from "./slices/authSlice";

export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();

/** Cart state & actions (Redux). */
export function useCart() {
  const dispatch = useAppDispatch();
  const { items, open } = useAppSelector((s) => s.cart);
  const add = useCallback((item: Omit<CartItem, "quantity">, qty = 1) => dispatch(addItem({ item, qty })), [dispatch]);
  const update = useCallback((productId: string, qty: number) => dispatch(setQty({ productId, qty })), [dispatch]);
  const remove = useCallback((productId: string) => dispatch(removeItem(productId)), [dispatch]);
  const clear = useCallback(() => dispatch(clearCart()), [dispatch]);
  const setOpen = useCallback((v: boolean) => dispatch(setCartOpen(v)), [dispatch]);
  return useMemo(
    () => ({
      items,
      open,
      count: items.reduce((s, i) => s + i.quantity, 0),
      subtotal: Math.round(items.reduce((s, i) => s + i.quantity * i.price, 0) * 100) / 100,
      add, setQty: update, remove, clear, setOpen,
    }),
    [items, open, add, update, remove, clear, setOpen]
  );
}

/** Logged-in user (Redux). `hydrated` is false until the saved session has been read. */
export function useSession() {
  const dispatch = useAppDispatch();
  const { token, user, hydrated } = useAppSelector((s) => s.auth);
  const signIn = useCallback((t: string, u: SessionUser) => dispatch(setCredentials({ token: t, user: u })), [dispatch]);
  const signOut = useCallback(() => dispatch(logout()), [dispatch]);
  return { token, user, hydrated, signIn, signOut };
}

export type { CartItem, SessionUser };

import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type CartItem = { productId: string; slug: string; name: string; price: number; image?: string; quantity: number };

type CartState = { items: CartItem[]; open: boolean; hydrated: boolean };

const initialState: CartState = { items: [], open: false, hydrated: false };
const MAX = 50;

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    hydrateCart(state, action: PayloadAction<CartItem[]>) {
      state.items = action.payload;
      state.hydrated = true;
    },
    addItem(state, action: PayloadAction<{ item: Omit<CartItem, "quantity">; qty?: number }>) {
      const { item, qty = 1 } = action.payload;
      const found = state.items.find((i) => i.productId === item.productId);
      if (found) found.quantity = Math.min(MAX, found.quantity + qty);
      else state.items.push({ ...item, quantity: Math.min(MAX, qty) });
      state.open = true;
    },
    setQty(state, action: PayloadAction<{ productId: string; qty: number }>) {
      const { productId, qty } = action.payload;
      if (qty <= 0) state.items = state.items.filter((i) => i.productId !== productId);
      else {
        const it = state.items.find((i) => i.productId === productId);
        if (it) it.quantity = Math.min(MAX, qty);
      }
    },
    removeItem(state, action: PayloadAction<string>) {
      state.items = state.items.filter((i) => i.productId !== action.payload);
    },
    clearCart(state) {
      state.items = [];
    },
    setCartOpen(state, action: PayloadAction<boolean>) {
      state.open = action.payload;
    },
  },
});

export const { hydrateCart, addItem, setQty, removeItem, clearCart, setCartOpen } = cartSlice.actions;
export default cartSlice.reducer;

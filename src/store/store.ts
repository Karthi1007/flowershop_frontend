import { configureStore, createListenerMiddleware, isAnyOf } from "@reduxjs/toolkit";
import { setupListeners } from "@reduxjs/toolkit/query";
import authReducer, { logout, setCredentials, setUser } from "./slices/authSlice";
import cartReducer, { addItem, clearCart, removeItem, setQty } from "./slices/cartSlice";
import { api } from "./api";

export const STORAGE = { cart: "pw_cart", token: "pw_token", user: "pw_user" } as const;

// Save cart & session to localStorage whenever they change
const persist = createListenerMiddleware();
persist.startListening({
  matcher: isAnyOf(addItem, setQty, removeItem, clearCart),
  effect: (_a, api) => {
    const s = api.getState() as RootState;
    if (s.cart.hydrated) localStorage.setItem(STORAGE.cart, JSON.stringify(s.cart.items));
  },
});
persist.startListening({
  matcher: isAnyOf(setCredentials, setUser, logout),
  effect: (action, listener) => {
    const { token, user } = (listener.getState() as RootState).auth;
    if (token && user) {
      localStorage.setItem(STORAGE.token, token);
      localStorage.setItem(STORAGE.user, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE.token);
      localStorage.removeItem(STORAGE.user);
    }
    // a different user may log in next – drop their cached data
    if (logout.match(action)) listener.dispatch(api.util.resetApiState());
  },
});

export const makeStore = () => {
  const store = configureStore({
    reducer: { auth: authReducer, cart: cartReducer, [api.reducerPath]: api.reducer },
    middleware: (gDM) => gDM().prepend(persist.middleware).concat(api.middleware),
  });
  setupListeners(store.dispatch); // refetch on window focus / reconnect
  return store;
};

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];

import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type SessionUser = { id: string; name: string; email: string; phone?: string; role: "admin" | "customer" };

type AuthState = { token: string | null; user: SessionUser | null; hydrated: boolean };

const initialState: AuthState = { token: null, user: null, hydrated: false };

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    /** Restore the saved session from localStorage (runs once in the browser). */
    hydrateAuth(state, action: PayloadAction<{ token: string | null; user: SessionUser | null }>) {
      state.token = action.payload.token;
      state.user = action.payload.user;
      state.hydrated = true;
    },
    setCredentials(state, action: PayloadAction<{ token: string; user: SessionUser }>) {
      state.token = action.payload.token;
      state.user = action.payload.user;
    },
    setUser(state, action: PayloadAction<SessionUser>) {
      state.user = action.payload;
    },
    logout(state) {
      state.token = null;
      state.user = null;
    },
  },
});

export const { hydrateAuth, setCredentials, setUser, logout } = authSlice.actions;
export default authSlice.reducer;

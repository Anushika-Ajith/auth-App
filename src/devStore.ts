import { configureStore, createSlice, PayloadAction } from "@reduxjs/toolkit";

interface UserState {
  isAuthenticated: boolean;
  name: string | null;
  email: string | null;
}
const initialState: UserState = { isAuthenticated: false, name: null, email: null };

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    login: (s, a: PayloadAction<{ name: string; email: string }>) => {
      s.isAuthenticated = true; s.name = a.payload.name; s.email = a.payload.email;
    },
    logout: (s) => { s.isAuthenticated = false; s.name = null; s.email = null; }
  }
});

export const { login, logout } = userSlice.actions;

export const store = configureStore({ reducer: { user: userSlice.reducer } });
export type RootState = ReturnType<typeof store.getState>;

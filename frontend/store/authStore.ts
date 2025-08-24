// store/auth.ts
import { create } from "zustand";
import {
  loginUser,
  registerUser,
  logoutUser,
  refreshUser,
} from "../lib/api/auth";

interface User {
  id: string;
  email: string;
}

type AuthState = {
  user: User | null;
  accessToken: string | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  refresh: () => Promise<void>;
  setUser: (user: User | null) => void;
};

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  accessToken: null,
  loading: true, // <-- start loading

  login: async (email, password) => {
    const data = await loginUser(email, password);
    set({ user: data.user, accessToken: data.accessToken, loading: false });
  },

  refresh: async () => {
    try {
      const { data } = await refreshUser();
      set((state) => {
        if (
          state.user !== data.user ||
          state.accessToken !== data.accessToken
        ) {
          return {
            user: data.user,
            accessToken: data.accessToken,
            loading: false,
          };
        }
        return state; // No state change if data is the same
      });
    } catch (err) {
      set({ user: null, accessToken: null, loading: false });
    }
  },
  logout: async () => {
    await logoutUser();
    set({ user: null, accessToken: null, loading: false });
  },

  setUser: (user) => set({ user }),
}));

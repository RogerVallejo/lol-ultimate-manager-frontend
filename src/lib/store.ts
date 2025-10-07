import { create } from "zustand";

interface User {
  id: number;
  email: string;
  username: string;
  budget: number;
}

interface Store {
  user: User | null;
  token: string | null;
  setUser: (user: User, token: string) => void;
  logout: () => void;
}

export const useStore = create<Store>((set) => ({
  user: null,
  token: null,
  setUser: (user, token) => set({ user, token }),
  logout: () => set({ user: null, token: null }),
}));

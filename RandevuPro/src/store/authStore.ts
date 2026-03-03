import { create } from 'zustand';
import type { User } from '../types';
import { authService } from '../services';

type AuthState = {
  user: User | null;
  isLoading: boolean;
  isHydrated: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, firstName?: string, lastName?: string) => Promise<void>;
  logout: () => Promise<void>;
  hydrate: () => Promise<void>;
};

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isLoading: false,
  isHydrated: false,

  login: async (email, password) => {
    set({ isLoading: true });
    try {
      const { user } = await authService.login({ email, password });
      set({ user, isLoading: false });
    } catch (e) {
      set({ isLoading: false });
      throw e;
    }
  },

  register: async (email, password, firstName, lastName) => {
    set({ isLoading: true });
    try {
      const { user } = await authService.register({ email, password, first_name: firstName, last_name: lastName });
      set({ user, isLoading: false });
    } catch (e) {
      set({ isLoading: false });
      throw e;
    }
  },

  logout: async () => {
    set({ isLoading: true });
    await authService.logout();
    set({ user: null, isLoading: false });
  },

  hydrate: async () => {
    try {
      const session = await authService.getSession();
      set({ user: session?.user ?? null, isHydrated: true });
    } catch {
      set({ user: null, isHydrated: true });
    }
  },
}));

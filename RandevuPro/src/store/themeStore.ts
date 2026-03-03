import { create } from 'zustand';
import { mockStorage, MOCK_KEYS } from '../services';

export type ThemeMode = 'light' | 'dark' | 'system';

type ThemeState = {
  mode: ThemeMode;
  setMode: (mode: ThemeMode) => Promise<void>;
  hydrate: () => Promise<void>;
};

export const useThemeStore = create<ThemeState>((set, get) => ({
  mode: 'system',

  setMode: async (mode) => {
    set({ mode });
    await mockStorage.setItem(MOCK_KEYS.THEME, mode);
  },

  hydrate: async () => {
    const saved = await mockStorage.getItem<ThemeMode>(MOCK_KEYS.THEME);
    if (saved) set({ mode: saved });
  },
}));

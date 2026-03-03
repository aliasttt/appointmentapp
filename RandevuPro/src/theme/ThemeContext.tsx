import React, { createContext, useContext, useMemo } from 'react';
import { useColorScheme } from 'react-native';
import { useThemeStore } from '../store';
import { lightTheme, darkTheme, type AppTheme } from '../theme';

type ThemeContextValue = AppTheme;

const ThemeContext = createContext<ThemeContextValue>(lightTheme);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const systemDark = useColorScheme() === 'dark';
  const mode = useThemeStore((s) => s.mode);
  const isDark = mode === 'system' ? systemDark : mode === 'dark';
  const theme = useMemo(() => (isDark ? darkTheme : lightTheme), [isDark]);
  return <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>;
}

export function useAppTheme(): AppTheme {
  const ctx = useContext(ThemeContext);
  return ctx ?? lightTheme;
}

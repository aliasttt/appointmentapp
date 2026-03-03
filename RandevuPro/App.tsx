/**
 * RandevuPro - React Native CLI
 * Connects to Django DRF API (mock services for MVP).
 */

import React, { useEffect } from 'react';
import { StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider, useAppTheme } from './src/theme/ThemeContext';
import { RootNavigator } from './src/navigation';
import { useAuthStore, useThemeStore } from './src/store';
import { seedMockDataIfNeeded } from './src/services';

const queryClient = new QueryClient();

function AppContent() {
  const theme = useAppTheme();
  const hydrateAuth = useAuthStore((s) => s.hydrate);
  const hydrateTheme = useThemeStore((s) => s.hydrate);

  useEffect(() => {
    hydrateAuth();
    hydrateTheme();
  }, [hydrateAuth, hydrateTheme]);

  useEffect(() => {
    seedMockDataIfNeeded();
  }, []);

  return (
    <>
      <StatusBar barStyle={theme.colors.background === '#0f172a' ? 'light-content' : 'dark-content'} backgroundColor={theme.colors.background} />
      <NavigationContainer>
        <RootNavigator />
      </NavigationContainer>
    </>
  );
}

function App(): React.JSX.Element {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <AppContent />
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;

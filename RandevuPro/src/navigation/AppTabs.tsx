import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text } from 'react-native';
import { useAppTheme } from '../theme/ThemeContext';
import { HomeScreen } from '../screens/app/HomeScreen';
import { CalendarScreen } from '../screens/app/CalendarScreen';
import { AppointmentsStack } from './AppointmentsStack';
import { CustomersStack } from './CustomersStack';
import { SettingsScreen } from '../screens/app/SettingsScreen';

export type AppTabsParamList = {
  Home: undefined;
  Calendar: undefined;
  Appointments: undefined;
  Customers: undefined;
  Settings: undefined;
};

const Tab = createBottomTabNavigator<AppTabsParamList>();

function TabLabel({ label, focused }: { label: string; focused: boolean }) {
  const theme = useAppTheme();
  return <Text style={{ color: focused ? theme.colors.primary : theme.colors.textSecondary, fontSize: 12 }}>{label}</Text>;
}

export function AppTabs() {
  const theme = useAppTheme();
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.textSecondary,
        tabBarStyle: { backgroundColor: theme.colors.surface, borderTopColor: theme.colors.border },
      }}
    >
      <Tab.Screen name="Home" component={HomeScreen} options={{ tabBarLabel: 'Ana Sayfa' }} />
      <Tab.Screen name="Calendar" component={CalendarScreen} options={{ tabBarLabel: 'Takvim' }} />
      <Tab.Screen name="Appointments" component={AppointmentsStack} options={{ tabBarLabel: 'Randevular' }} />
      <Tab.Screen name="Customers" component={CustomersStack} options={{ tabBarLabel: 'Müşteriler' }} />
      <Tab.Screen name="Settings" component={SettingsScreen} options={{ tabBarLabel: 'Ayarlar' }} />
    </Tab.Navigator>
  );
}

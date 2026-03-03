import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AppointmentsListScreen, type AppointmentsStackParamList } from '../screens/app/AppointmentsListScreen';
import { AppointmentFormScreen } from '../screens/app/AppointmentFormScreen';

const Stack = createNativeStackNavigator<AppointmentsStackParamList>();

export function AppointmentsStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: true }}>
      <Stack.Screen name="AppointmentsList" component={AppointmentsListScreen} options={{ title: 'Randevular' }} />
      <Stack.Screen name="AppointmentForm" component={AppointmentFormScreen} options={{ title: 'Randevu' }} />
    </Stack.Navigator>
  );
}

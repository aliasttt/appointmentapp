import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { CustomersListScreen, type CustomersStackParamList } from '../screens/app/CustomersListScreen';
import { CustomerDetailScreen } from '../screens/app/CustomerDetailScreen';
import { CustomerFormScreen } from '../screens/app/CustomerFormScreen';

const Stack = createNativeStackNavigator<CustomersStackParamList>();

export function CustomersStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: true }}>
      <Stack.Screen name="CustomersList" component={CustomersListScreen} options={{ title: 'Müşteriler' }} />
      <Stack.Screen name="CustomerDetail" component={CustomerDetailScreen} options={{ title: 'Müşteri' }} />
      <Stack.Screen name="CustomerForm" component={CustomerFormScreen} options={{ title: 'Müşteri formu' }} />
    </Stack.Navigator>
  );
}

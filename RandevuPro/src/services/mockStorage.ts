/**
 * Mock persistence layer using AsyncStorage.
 * Same keys can be used when switching to real API (we only use services, not keys directly).
 */

import AsyncStorage from '@react-native-async-storage/async-storage';

const PREFIX = '@RandevuPro:';

export const mockStorage = {
  async getItem<T>(key: string): Promise<T | null> {
    try {
      const raw = await AsyncStorage.getItem(PREFIX + key);
      return raw ? (JSON.parse(raw) as T) : null;
    } catch {
      return null;
    }
  },

  async setItem<T>(key: string, value: T): Promise<void> {
    await AsyncStorage.setItem(PREFIX + key, JSON.stringify(value));
  },

  async removeItem(key: string): Promise<void> {
    await AsyncStorage.removeItem(PREFIX + key);
  },

  async clear(): Promise<void> {
    const all = await AsyncStorage.getAllKeys();
    const ours = all.filter((k) => k.startsWith(PREFIX));
    for (const key of ours) {
      await AsyncStorage.removeItem(key);
    }
  },
};

export const MOCK_KEYS = {
  USERS: 'users',
  BUSINESSES: 'businesses',
  SERVICES: 'services',
  STAFF: 'staff',
  CUSTOMERS: 'customers',
  APPOINTMENTS: 'appointments',
  AUTH: 'auth',
  THEME: 'theme',
} as const;

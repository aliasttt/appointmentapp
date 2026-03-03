import React from 'react';
import { Text, StyleSheet, Switch, View } from 'react-native';
import { ScreenContainer, Card, Button } from '../../components/ui';
import { useAppTheme } from '../../theme/ThemeContext';
import { useAuthStore, useThemeStore } from '../../store';

const DEMO_BUSINESS = {
  name: 'RandevuPro Demo İşletme',
  address: 'Örnek Mah. No:1',
  phone: '+90 212 000 00 00',
  email: 'info@randevupro.com',
};

export function SettingsScreen() {
  const theme = useAppTheme();
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const mode = useThemeStore((s) => s.mode);
  const setMode = useThemeStore((s) => s.setMode);

  const isDark = mode === 'dark';

  const toggleTheme = (value: boolean) => {
    setMode(value ? 'dark' : 'light');
  };

  return (
    <ScreenContainer>
      <Text style={[styles.title, { color: theme.colors.text }]}>Ayarlar</Text>

      <Text style={[styles.sectionTitle, { color: theme.colors.textSecondary }]}>İşletme (sadece okuma)</Text>
      <Card style={styles.card}>
        <Text style={[styles.businessName, { color: theme.colors.text }]}>{DEMO_BUSINESS.name}</Text>
        <Text style={[styles.meta, { color: theme.colors.textSecondary }]}>{DEMO_BUSINESS.address}</Text>
        <Text style={[styles.meta, { color: theme.colors.textSecondary }]}>{DEMO_BUSINESS.phone}</Text>
        <Text style={[styles.meta, { color: theme.colors.textSecondary }]}>{DEMO_BUSINESS.email}</Text>
      </Card>

      <Text style={[styles.sectionTitle, { color: theme.colors.textSecondary }]}>Tema</Text>
      <Card style={[styles.card, styles.themeRow]}>
        <Text style={[styles.switchLabel, { color: theme.colors.text }]}>Karanlık mod</Text>
        <Switch value={isDark} onValueChange={toggleTheme} trackColor={{ false: theme.colors.border, true: theme.colors.primary }} thumbColor={theme.colors.surface} />
      </Card>

      {user ? (
        <Text style={[styles.userEmail, { color: theme.colors.textSecondary }]}>{user.email}</Text>
      ) : null}

      <Button title="Çıkış yap" variant="outline" onPress={logout} style={styles.logoutBtn} />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 22, fontWeight: '700', marginBottom: 24 },
  sectionTitle: { fontSize: 12, fontWeight: '600', marginBottom: 8, textTransform: 'uppercase' },
  card: { marginBottom: 20 },
  businessName: { fontSize: 16, fontWeight: '600' },
  meta: { fontSize: 14, marginTop: 4 },
  switchLabel: { fontSize: 16 },
  themeRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  userEmail: { fontSize: 13, marginBottom: 16 },
  logoutBtn: { marginTop: 8 },
});

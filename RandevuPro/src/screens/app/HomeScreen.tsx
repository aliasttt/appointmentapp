import React from 'react';
import { Text, StyleSheet } from 'react-native';
import { ScreenContainer, Card } from '../../components/ui';
import { useAppTheme } from '../../theme/ThemeContext';
import { useQuery } from '@tanstack/react-query';
import { useAuthStore } from '../../store';
import { appointmentsService } from '../../services';
import { format } from 'date-fns';
import { tr } from 'date-fns/locale';

export function HomeScreen() {
  const theme = useAppTheme();
  const user = useAuthStore((s) => s.user);
  const businessId = user?.business ?? 'biz-1';

  const { data: appointments = [] } = useQuery({
    queryKey: ['appointments', businessId],
    queryFn: () => appointmentsService.list(businessId),
  });

  const nextAppointments = appointments.filter((a) => a.status === 'scheduled' || a.status === 'confirmed').slice(0, 5);
  const today = new Date().toISOString().split('T')[0];
  const todayCount = appointments.filter((a) => a.start_at.startsWith(today) && a.status !== 'cancelled').length;

  return (
    <ScreenContainer>
      <Text style={[styles.greeting, { color: theme.colors.text }]}>Merhaba{user?.first_name ? `, ${user.first_name}` : ''}</Text>
      <Text style={[styles.subtitle, { color: theme.colors.textSecondary }]}>Bugünkü özet</Text>

      <Card style={styles.card}>
        <Text style={[styles.kpiLabel, { color: theme.colors.textSecondary }]}>Bugünkü randevular</Text>
        <Text style={[styles.kpiValue, { color: theme.colors.primary }]}>{todayCount}</Text>
      </Card>

      <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Yaklaşan randevular</Text>
      {nextAppointments.length === 0 ? (
        <Text style={[styles.empty, { color: theme.colors.textSecondary }]}>Yaklaşan randevu yok</Text>
      ) : (
        nextAppointments.map((apt) => (
          <Card key={apt.id} style={styles.aptCard}>
            <Text style={[styles.aptTime, { color: theme.colors.primary }]}>{format(new Date(apt.start_at), 'd MMM HH:mm', { locale: tr })}</Text>
            <Text style={[styles.aptTitle, { color: theme.colors.text }]}>Randevu #{apt.id.slice(-4)}</Text>
            <Text style={[styles.aptMeta, { color: theme.colors.textSecondary }]}>Müşteri: {apt.customer} · Servis: {apt.service}</Text>
          </Card>
        ))
      )}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  greeting: { fontSize: 24, fontWeight: '700', marginBottom: 4 },
  subtitle: { fontSize: 14, marginBottom: 20 },
  card: { marginBottom: 24 },
  kpiLabel: { fontSize: 12, marginBottom: 4 },
  kpiValue: { fontSize: 28, fontWeight: '700' },
  sectionTitle: { fontSize: 18, fontWeight: '600', marginBottom: 12 },
  empty: { fontSize: 14 },
  aptCard: { marginBottom: 12 },
  aptTime: { fontSize: 12, marginBottom: 4 },
  aptTitle: { fontSize: 16, fontWeight: '600' },
  aptMeta: { fontSize: 12, marginTop: 4 },
});

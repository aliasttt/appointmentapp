import React, { useState } from 'react';
import { Text, StyleSheet, View } from 'react-native';
import { ScreenContainer, Card, Button } from '../../components/ui';
import { useAppTheme } from '../../theme/ThemeContext';
import { useQuery } from '@tanstack/react-query';
import { useAuthStore } from '../../store';
import { appointmentsService } from '../../services';
import { format, startOfWeek, addDays } from 'date-fns';
import { tr } from 'date-fns/locale';

export function CalendarScreen({ navigation }: { navigation: { navigate: (a: string, b?: { screen: string }) => void } }) {
  const theme = useAppTheme();
  const user = useAuthStore((s) => s.user);
  const businessId = user?.business ?? 'biz-1';
  const [weekStart, setWeekStart] = useState(() => startOfWeek(new Date(), { weekStartsOn: 1 }));

  const weekEnd = addDays(weekStart, 6);
  const from = weekStart.toISOString();
  const to = weekEnd.toISOString();

  const { data: appointments = [] } = useQuery({
    queryKey: ['appointments', businessId, from, to],
    queryFn: () => appointmentsService.list(businessId, { from, to }),
  });

  const days = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));

  return (
    <ScreenContainer>
      <Text style={[styles.title, { color: theme.colors.text }]}>Haftalık takvim</Text>
      <Text style={[styles.weekRange, { color: theme.colors.textSecondary }]}>
        {format(weekStart, 'd MMM', { locale: tr })} – {format(weekEnd, 'd MMM yyyy', { locale: tr })}
      </Text>

      <View style={styles.weekRow}>
        {days.map((day) => {
          const dayStr = format(day, 'yyyy-MM-dd');
          const dayApts = appointments.filter((a) => a.start_at.startsWith(dayStr));
          return (
            <Card key={dayStr} style={[styles.dayCard, { borderColor: theme.colors.border }]}>
              <Text style={[styles.dayName, { color: theme.colors.textSecondary }]}>{format(day, 'EEE', { locale: tr })}</Text>
              <Text style={[styles.dayNum, { color: theme.colors.text }]}>{format(day, 'd')}</Text>
              <Text style={[styles.dayCount, { color: theme.colors.primary }]}>{dayApts.length} randevu</Text>
            </Card>
          );
        })}
      </View>

      <Button title="Yeni randevu" onPress={() => navigation.navigate('Appointments', { screen: 'AppointmentForm' })} style={styles.btn} />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 22, fontWeight: '700', marginBottom: 4 },
  weekRange: { fontSize: 14, marginBottom: 16 },
  weekRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 24 },
  dayCard: { flex: 1, minWidth: '30%' },
  dayName: { fontSize: 11 },
  dayNum: { fontSize: 18, fontWeight: '700' },
  dayCount: { fontSize: 11, marginTop: 4 },
  btn: { marginTop: 8 },
});

import React, { useState } from 'react';
import { Text, StyleSheet, TouchableOpacity } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ScreenContainer, Card, Button } from '../../components/ui';
import { useAppTheme } from '../../theme/ThemeContext';
import { useQuery } from '@tanstack/react-query';
import { useAuthStore } from '../../store';
import { appointmentsService } from '../../services';
import { format } from 'date-fns';
import { tr } from 'date-fns/locale';
import type { AppointmentStatus } from '../../types';

export type AppointmentsStackParamList = {
  AppointmentsList: undefined;
  AppointmentForm: { appointmentId?: string };
};

type Props = NativeStackScreenProps<AppointmentsStackParamList, 'AppointmentsList'>;

const STATUS_LABELS: Record<AppointmentStatus, string> = {
  scheduled: 'Planlandı',
  confirmed: 'Onaylandı',
  completed: 'Tamamlandı',
  cancelled: 'İptal',
  no_show: 'Gelmedi',
};

export function AppointmentsListScreen({ navigation }: Props) {
  const theme = useAppTheme();
  const user = useAuthStore((s) => s.user);
  const businessId = user?.business ?? 'biz-1';
  const [statusFilter, setStatusFilter] = useState<AppointmentStatus | ''>('');

  const { data: appointments = [], refetch } = useQuery({
    queryKey: ['appointments', businessId, statusFilter],
    queryFn: () => appointmentsService.list(businessId, statusFilter ? { status: statusFilter as AppointmentStatus } : undefined),
  });

  return (
    <ScreenContainer>
      <Text style={[styles.title, { color: theme.colors.text }]}>Randevular</Text>
      <Text style={[styles.filters, { color: theme.colors.textSecondary }]}>
        Durum: {statusFilter ? STATUS_LABELS[statusFilter as AppointmentStatus] : 'Tümü'}
      </Text>
      <TouchableOpacity onPress={() => setStatusFilter(statusFilter === 'scheduled' ? '' : 'scheduled')} style={styles.filterRow}>
        <Text style={{ color: theme.colors.primary }}>Filtrele: Planlandı / Tümü</Text>
      </TouchableOpacity>

      <Button title="Yeni randevu" onPress={() => navigation.navigate({ name: 'AppointmentForm', params: {} })} style={styles.addBtn} />

      {appointments.length === 0 ? (
        <Text style={[styles.empty, { color: theme.colors.textSecondary }]}>Randevu bulunamadı</Text>
      ) : (
        appointments.map((apt) => (
          <TouchableOpacity key={apt.id} onPress={() => navigation.navigate({ name: 'AppointmentForm', params: { appointmentId: apt.id } })}>
            <Card style={styles.card}>
              <Text style={[styles.aptTime, { color: theme.colors.primary }]}>{format(new Date(apt.start_at), 'd MMM yyyy HH:mm', { locale: tr })}</Text>
              <Text style={[styles.aptStatus, { color: theme.colors.textSecondary }]}>{STATUS_LABELS[apt.status]}</Text>
              <Text style={[styles.aptMeta, { color: theme.colors.text }]}>Müşteri: {apt.customer} · Servis: {apt.service}</Text>
            </Card>
          </TouchableOpacity>
        ))
      )}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 22, fontWeight: '700', marginBottom: 8 },
  filters: { fontSize: 14, marginBottom: 8 },
  filterRow: { marginBottom: 16 },
  addBtn: { marginBottom: 20 },
  card: { marginBottom: 12 },
  aptTime: { fontSize: 14, fontWeight: '600' },
  aptStatus: { fontSize: 12, marginTop: 4 },
  aptMeta: { fontSize: 13, marginTop: 4 },
  empty: { fontSize: 14 },
});

import React from 'react';
import { Text, StyleSheet } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ScreenContainer, Card, Button } from '../../components/ui';
import { useAppTheme } from '../../theme/ThemeContext';
import { useQuery } from '@tanstack/react-query';
import { customersService, appointmentsService } from '../../services';
import { format } from 'date-fns';
import { tr } from 'date-fns/locale';
import type { CustomersStackParamList } from './CustomersListScreen';

type Props = NativeStackScreenProps<CustomersStackParamList, 'CustomerDetail'>;

export function CustomerDetailScreen({ navigation, route }: Props) {
  const theme = useAppTheme();
  const { customerId } = route.params;

  const { data: customer } = useQuery({
    queryKey: ['customer', customerId],
    queryFn: () => customersService.get(customerId),
  });

  const { data: appointments = [] } = useQuery({
    queryKey: ['appointments-by-customer', customerId],
    queryFn: async () => {
      if (!customer) return [];
      return appointmentsService.list(customer.business, undefined).then((list) => list.filter((a) => a.customer === customerId));
    },
    enabled: !!customer,
  });

  if (!customer) return <ScreenContainer><Text style={{ color: theme.colors.text }}>Yükleniyor...</Text></ScreenContainer>;

  return (
    <ScreenContainer>
      <Text style={[styles.title, { color: theme.colors.text }]}>{customer.first_name} {customer.last_name}</Text>
      <Card style={styles.card}>
        {customer.email ? <Text style={[styles.meta, { color: theme.colors.text }]}>E-posta: {customer.email}</Text> : null}
        {customer.phone ? <Text style={[styles.meta, { color: theme.colors.text }]}>Telefon: {customer.phone}</Text> : null}
        {customer.notes ? <Text style={[styles.notes, { color: theme.colors.textSecondary }]}>{customer.notes}</Text> : null}
      </Card>

      <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Randevu geçmişi</Text>
      {appointments.length === 0 ? (
        <Text style={[styles.empty, { color: theme.colors.textSecondary }]}>Randevu yok</Text>
      ) : (
        appointments.slice(0, 10).map((apt) => (
          <Card key={apt.id} style={styles.aptCard}>
            <Text style={[styles.aptTime, { color: theme.colors.primary }]}>{format(new Date(apt.start_at), 'd MMM yyyy HH:mm', { locale: tr })}</Text>
            <Text style={[styles.aptStatus, { color: theme.colors.textSecondary }]}>{apt.status}</Text>
          </Card>
        ))
      )}

      <Button title="Düzenle" onPress={() => navigation.navigate('CustomerForm', { customerId: customer.id })} style={styles.btn} />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 22, fontWeight: '700', marginBottom: 16 },
  card: { marginBottom: 20 },
  meta: { fontSize: 14 },
  notes: { fontSize: 14, marginTop: 8 },
  sectionTitle: { fontSize: 18, fontWeight: '600', marginBottom: 12 },
  empty: { fontSize: 14 },
  aptCard: { marginBottom: 8 },
  aptTime: { fontSize: 13 },
  aptStatus: { fontSize: 12, marginTop: 2 },
  btn: { marginTop: 20 },
});

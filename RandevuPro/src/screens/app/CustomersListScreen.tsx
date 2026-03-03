import React, { useState } from 'react';
import { Text, StyleSheet, TouchableOpacity } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ScreenContainer, Card, Button, Input } from '../../components/ui';
import { useAppTheme } from '../../theme/ThemeContext';
import { useQuery } from '@tanstack/react-query';
import { useAuthStore } from '../../store';
import { customersService } from '../../services';
import type { Customer } from '../../types';

export type CustomersStackParamList = {
  CustomersList: undefined;
  CustomerDetail: { customerId: string };
  CustomerForm: { customerId?: string };
};

type Props = NativeStackScreenProps<CustomersStackParamList, 'CustomersList'>;

export function CustomersListScreen({ navigation }: Props) {
  const theme = useAppTheme();
  const user = useAuthStore((s) => s.user);
  const businessId = user?.business ?? 'biz-1';
  const [search, setSearch] = useState('');

  const { data: customers = [] } = useQuery({
    queryKey: ['customers', businessId, search],
    queryFn: () => customersService.list(businessId, search || undefined),
  });

  return (
    <ScreenContainer>
      <Text style={[styles.title, { color: theme.colors.text }]}>Müşteriler</Text>
      <Input label="Ara" value={search} onChangeText={setSearch} placeholder="Ad, soyad, e-posta veya telefon" containerStyle={styles.search} />
      <Button title="Yeni müşteri" onPress={() => navigation.navigate({ name: 'CustomerForm', params: {} })} style={styles.addBtn} />

      {customers.length === 0 ? (
        <Text style={[styles.empty, { color: theme.colors.textSecondary }]}>Müşteri bulunamadı</Text>
      ) : (
        customers.map((c) => (
          <TouchableOpacity key={c.id} onPress={() => navigation.navigate({ name: 'CustomerDetail', params: { customerId: c.id } })}>
            <Card style={styles.card}>
              <Text style={[styles.name, { color: theme.colors.text }]}>{c.first_name} {c.last_name}</Text>
              {c.email ? <Text style={[styles.meta, { color: theme.colors.textSecondary }]}>{c.email}</Text> : null}
              {c.phone ? <Text style={[styles.meta, { color: theme.colors.textSecondary }]}>{c.phone}</Text> : null}
            </Card>
          </TouchableOpacity>
        ))
      )}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 22, fontWeight: '700', marginBottom: 16 },
  search: { marginBottom: 12 },
  addBtn: { marginBottom: 20 },
  card: { marginBottom: 12 },
  name: { fontSize: 16, fontWeight: '600' },
  meta: { fontSize: 13, marginTop: 4 },
  empty: { fontSize: 14 },
});

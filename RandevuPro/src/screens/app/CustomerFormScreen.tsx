import React, { useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Text, StyleSheet } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ScreenContainer, Button, Input } from '../../components/ui';
import { useAppTheme } from '../../theme/ThemeContext';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useAuthStore } from '../../store';
import { customersService } from '../../services';
import type { CustomersStackParamList } from './CustomersListScreen';

const schema = z.object({
  first_name: z.string().min(1, 'Ad gerekli'),
  last_name: z.string().min(1, 'Soyad gerekli'),
  email: z.union([z.string().email(), z.literal('')]).optional(),
  phone: z.string().optional(),
  notes: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

type Props = NativeStackScreenProps<CustomersStackParamList, 'CustomerForm'>;

export function CustomerFormScreen({ navigation, route }: Props) {
  const theme = useAppTheme();
  const user = useAuthStore((s) => s.user);
  const businessId = user?.business ?? 'biz-1';
  const customerId = route.params?.customerId;
  const queryClient = useQueryClient();

  const { data: customer } = useQuery({
    queryKey: ['customer', customerId],
    queryFn: () => (customerId ? customersService.get(customerId) : null),
    enabled: !!customerId,
  });

  const { control, handleSubmit, formState: { errors }, reset } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      first_name: '',
      last_name: '',
      email: '',
      phone: '',
      notes: '',
    },
  });

  useEffect(() => {
    if (customer) {
      reset({
        first_name: customer.first_name,
        last_name: customer.last_name,
        email: customer.email ?? '',
        phone: customer.phone ?? '',
        notes: customer.notes ?? '',
      });
    }
  }, [customer, reset]);

  const createMutation = useMutation({
    mutationFn: (data: FormData) =>
      customersService.create({
        business: businessId,
        first_name: data.first_name,
        last_name: data.last_name,
        email: data.email || undefined,
        phone: data.phone,
        notes: data.notes,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['customers'] });
      navigation.goBack();
    },
  });

  const updateMutation = useMutation({
    mutationFn: (data: FormData) =>
      customerId
        ? customersService.update(customerId, {
            first_name: data.first_name,
            last_name: data.last_name,
            email: data.email || undefined,
            phone: data.phone,
            notes: data.notes,
          })
        : Promise.resolve(null),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['customers'] });
      navigation.goBack();
    },
  });

  const onSubmit = (data: FormData) => {
    if (customerId) updateMutation.mutate(data);
    else createMutation.mutate(data);
  };

  const isEdit = !!customerId;

  return (
    <ScreenContainer>
      <Text style={[styles.title, { color: theme.colors.text }]}>{isEdit ? 'Müşteri düzenle' : 'Yeni müşteri'}</Text>

      <Controller
        control={control}
        name="first_name"
        render={({ field: { value, onChange, onBlur } }) => (
          <Input label="Ad" value={value} onChangeText={onChange} onBlur={onBlur} error={errors.first_name?.message} />
        )}
      />
      <Controller
        control={control}
        name="last_name"
        render={({ field: { value, onChange, onBlur } }) => (
          <Input label="Soyad" value={value} onChangeText={onChange} onBlur={onBlur} error={errors.last_name?.message} />
        )}
      />
      <Controller
        control={control}
        name="email"
        render={({ field: { value, onChange, onBlur } }) => (
          <Input label="E-posta" value={value} onChangeText={onChange} onBlur={onBlur} keyboardType="email-address" error={errors.email?.message} />
        )}
      />
      <Controller
        control={control}
        name="phone"
        render={({ field: { value, onChange, onBlur } }) => <Input label="Telefon" value={value ?? ''} onChangeText={onChange} onBlur={onBlur} />}
      />
      <Controller
        control={control}
        name="notes"
        render={({ field: { value, onChange, onBlur } }) => <Input label="Not" value={value ?? ''} onChangeText={onChange} onBlur={onBlur} multiline />}
      />

      <Button
        title={isEdit ? 'Kaydet' : 'Oluştur'}
        onPress={handleSubmit(onSubmit)}
        loading={createMutation.isPending || updateMutation.isPending}
        style={styles.btn}
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 22, fontWeight: '700', marginBottom: 20 },
  btn: { marginTop: 12 },
});

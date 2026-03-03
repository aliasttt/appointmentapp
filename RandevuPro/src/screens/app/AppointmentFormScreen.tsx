import React, { useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Text, StyleSheet } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ScreenContainer, Button, Input, Card } from '../../components/ui';
import { useAppTheme } from '../../theme/ThemeContext';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useAuthStore } from '../../store';
import { appointmentsService, customersService, servicesService, staffService } from '../../services';
import type { AppointmentsStackParamList } from './AppointmentsListScreen';

const schema = z.object({
  customerId: z.string().min(1, 'Müşteri seçin'),
  serviceId: z.string().min(1, 'Servis seçin'),
  staffId: z.string().min(1, 'Personel seçin'),
  startAt: z.string().min(1, 'Tarih ve saat girin'),
  notes: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

type Props = NativeStackScreenProps<AppointmentsStackParamList, 'AppointmentForm'>;

export function AppointmentFormScreen({ navigation, route }: Props) {
  const theme = useAppTheme();
  const user = useAuthStore((s) => s.user);
  const businessId = user?.business ?? 'biz-1';
  const appointmentId = route.params?.appointmentId;
  const queryClient = useQueryClient();

  const { data: appointment } = useQuery({
    queryKey: ['appointment', appointmentId],
    queryFn: () => (appointmentId ? appointmentsService.get(appointmentId) : null),
    enabled: !!appointmentId,
  });

  const { data: customers = [] } = useQuery({ queryKey: ['customers', businessId], queryFn: () => customersService.list(businessId) });
  const { data: services = [] } = useQuery({ queryKey: ['services', businessId], queryFn: () => servicesService.list(businessId) });
  const { data: staffList = [] } = useQuery({ queryKey: ['staff', businessId], queryFn: () => staffService.list(businessId) });

  const { control, handleSubmit, formState: { errors }, reset } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      customerId: '',
      serviceId: '',
      staffId: '',
      startAt: '',
      notes: '',
    },
  });

  useEffect(() => {
    if (appointment) {
      reset({
        customerId: appointment.customer,
        serviceId: appointment.service,
        staffId: appointment.staff,
        startAt: new Date(appointment.start_at).toISOString().slice(0, 16),
        notes: appointment.notes ?? '',
      });
    }
  }, [appointment, reset]);

  const updateMutation = useMutation({
    mutationFn: (data: FormData) => {
      if (!appointmentId) throw new Error('No id');
      const start = new Date(data.startAt);
      const end = new Date(start.getTime() + 60 * 60 * 1000);
      return appointmentsService.update(appointmentId, {
        customer: data.customerId,
        service: data.serviceId,
        staff: data.staffId,
        start_at: start.toISOString(),
        end_at: end.toISOString(),
        notes: data.notes,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['appointments'] });
      navigation.goBack();
    },
  });

  const createMutation = useMutation({
    mutationFn: (data: FormData) => {
      const start = new Date(data.startAt);
      const end = new Date(start.getTime() + 60 * 60 * 1000);
      return appointmentsService.create({
        business: businessId,
        customer: data.customerId,
        service: data.serviceId,
        staff: data.staffId,
        start_at: start.toISOString(),
        end_at: end.toISOString(),
        status: 'scheduled',
        notes: data.notes,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['appointments'] });
      navigation.goBack();
    },
  });

  const onSubmit = (data: FormData) => {
    if (appointmentId) updateMutation.mutate(data);
    else createMutation.mutate(data);
  };

  const isEdit = !!appointmentId;

  return (
    <ScreenContainer>
      <Text style={[styles.title, { color: theme.colors.text }]}>{isEdit ? 'Randevu düzenle' : 'Yeni randevu'}</Text>

      <Controller
        control={control}
        name="customerId"
        render={({ field: { value, onChange } }) => (
          <Input
            label="Müşteri ID"
            value={value}
            onChangeText={onChange}
            placeholder="cust-xxx"
            error={errors.customerId?.message}
          />
        )}
      />
      <Controller
        control={control}
        name="serviceId"
        render={({ field: { value, onChange } }) => (
          <Input label="Servis ID" value={value} onChangeText={onChange} placeholder="svc-xxx" error={errors.serviceId?.message} />
        )}
      />
      <Controller
        control={control}
        name="staffId"
        render={({ field: { value, onChange } }) => (
          <Input label="Personel ID" value={value} onChangeText={onChange} placeholder="staff-xxx" error={errors.staffId?.message} />
        )}
      />
      <Controller
        control={control}
        name="startAt"
        render={({ field: { value, onChange } }) => (
          <Input label="Tarih ve saat" value={value} onChangeText={onChange} placeholder="YYYY-MM-DDTHH:mm" error={errors.startAt?.message} />
        )}
      />
      <Controller
        control={control}
        name="notes"
        render={({ field: { value, onChange } }) => <Input label="Not (opsiyonel)" value={value ?? ''} onChangeText={onChange} />}
      />

      <Button
        title={isEdit ? 'Kaydet' : 'Oluştur'}
        onPress={handleSubmit(onSubmit)}
        loading={createMutation.isPending || updateMutation.isPending}
        style={styles.btn}
      />
      {isEdit && (
        <Button
          title="İptal et"
          variant="outline"
          onPress={async () => {
            if (appointmentId) await appointmentsService.cancel(appointmentId);
            queryClient.invalidateQueries({ queryKey: ['appointments'] });
            navigation.goBack();
          }}
          style={styles.btn}
        />
      )}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 22, fontWeight: '700', marginBottom: 20 },
  btn: { marginTop: 12 },
});

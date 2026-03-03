import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Text, StyleSheet } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ScreenContainer, Button, Input } from '../../components/ui';
import { useAuthStore } from '../../store';
import type { AuthStackParamList } from './WelcomeScreen';

const schema = z.object({
  email: z.string().min(1, 'E-posta gerekli').email('Geçerli bir e-posta girin'),
  password: z.string().min(6, 'Şifre en az 6 karakter olmalı'),
  firstName: z.string().optional(),
  lastName: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

type Props = NativeStackScreenProps<AuthStackParamList, 'Register'>;

export function RegisterScreen({ navigation }: Props) {
  const register = useAuthStore((s) => s.register);
  const isLoading = useAuthStore((s) => s.isLoading);
  const { control, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { email: '', password: '', firstName: '', lastName: '' },
  });

  const onSubmit = async (data: FormData) => {
    await register(data.email, data.password, data.firstName, data.lastName);
  };

  return (
    <ScreenContainer>
      <Text style={styles.title}>Kayıt Ol</Text>
      <Controller
        control={control}
        name="email"
        render={({ field: { value, onChange, onBlur } }) => (
          <Input label="E-posta" value={value} onChangeText={onChange} onBlur={onBlur} keyboardType="email-address" autoCapitalize="none" error={errors.email?.message} />
        )}
      />
      <Controller
        control={control}
        name="password"
        render={({ field: { value, onChange, onBlur } }) => (
          <Input label="Şifre" value={value} onChangeText={onChange} onBlur={onBlur} secureTextEntry error={errors.password?.message} />
        )}
      />
      <Controller
        control={control}
        name="firstName"
        render={({ field: { value, onChange, onBlur } }) => (
          <Input label="Ad" value={value ?? ''} onChangeText={onChange} onBlur={onBlur} error={errors.firstName?.message} />
        )}
      />
      <Controller
        control={control}
        name="lastName"
        render={({ field: { value, onChange, onBlur } }) => (
          <Input label="Soyad" value={value ?? ''} onChangeText={onChange} onBlur={onBlur} error={errors.lastName?.message} />
        )}
      />
      <Button title="Kayıt Ol" onPress={handleSubmit(onSubmit)} loading={isLoading} style={styles.btn} />
      <Button title="Giriş Yap" variant="outline" onPress={() => navigation.navigate('Login')} style={styles.btn} />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 24, fontWeight: '600', marginBottom: 24 },
  btn: { marginTop: 12 },
});

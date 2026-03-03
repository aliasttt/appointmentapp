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
  password: z.string().min(1, 'Şifre gerekli'),
});

type FormData = z.infer<typeof schema>;

type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>;

export function LoginScreen({ navigation }: Props) {
  const login = useAuthStore((s) => s.login);
  const isLoading = useAuthStore((s) => s.isLoading);
  const { control, handleSubmit, setError, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { email: '', password: '' },
  });

  const onSubmit = async (data: FormData) => {
    try {
      await login(data.email, data.password);
    } catch (e) {
      setError('root', { message: 'Giriş başarısız. E-posta ve şifrenizi kontrol edin.' });
    }
  };

  return (
    <ScreenContainer>
      <Text style={styles.title}>Giriş Yap</Text>
      {errors.root ? <Text style={styles.rootError}>{errors.root.message}</Text> : null}
      <Controller
        control={control}
        name="email"
        render={({ field: { value, onChange, onBlur } }) => (
          <Input
            label="E-posta"
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            keyboardType="email-address"
            autoCapitalize="none"
            error={errors.email?.message}
          />
        )}
      />
      <Controller
        control={control}
        name="password"
        render={({ field: { value, onChange, onBlur } }) => (
          <Input label="Şifre" value={value} onChangeText={onChange} onBlur={onBlur} secureTextEntry error={errors.password?.message} />
        )}
      />
      <Button title="Giriş Yap" onPress={handleSubmit(onSubmit)} loading={isLoading} style={styles.btn} />
      <Button title="Şifremi Unuttum" variant="ghost" onPress={() => navigation.navigate('ForgotPassword')} style={styles.link} />
      <Button title="Kayıt Ol" variant="outline" onPress={() => navigation.navigate('Register')} style={styles.btn} />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 24, fontWeight: '600', marginBottom: 24 },
  rootError: { color: '#dc2626', marginBottom: 12, fontSize: 14 },
  btn: { marginTop: 8 },
  link: { marginTop: 16 },
});

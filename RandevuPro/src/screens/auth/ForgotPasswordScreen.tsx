import React from 'react';
import { Text, StyleSheet } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ScreenContainer, Button, Input } from '../../components/ui';
import { useAppTheme } from '../../theme/ThemeContext';
import type { AuthStackParamList } from './WelcomeScreen';

type Props = NativeStackScreenProps<AuthStackParamList, 'ForgotPassword'>;

export function ForgotPasswordScreen({ navigation }: Props) {
  const theme = useAppTheme();
  return (
    <ScreenContainer>
      <Text style={[styles.title, { color: theme.colors.text }]}>Şifremi Unuttum</Text>
      <Text style={[styles.hint, { color: theme.colors.textSecondary }]}>
        E-posta adresinizi girin, şifre sıfırlama bağlantısı gönderilecektir.
      </Text>
      <Input label="E-posta" placeholder="ornek@email.com" keyboardType="email-address" autoCapitalize="none" />
      <Button title="Gönder" onPress={() => navigation.goBack()} style={styles.btn} />
      <Button title="Girişe Dön" variant="outline" onPress={() => navigation.navigate('Login')} style={styles.btn} />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 24, fontWeight: '600', marginBottom: 12 },
  hint: { fontSize: 14, marginBottom: 24 },
  btn: { marginTop: 12 },
});

import React from 'react';
import { Text, StyleSheet } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ScreenContainer, Button } from '../../components/ui';
import { useAppTheme } from '../../theme/ThemeContext';

export type AuthStackParamList = {
  Welcome: undefined;
  Login: undefined;
  Register: undefined;
  ForgotPassword: undefined;
};

type Props = NativeStackScreenProps<AuthStackParamList, 'Welcome'>;

export function WelcomeScreen({ navigation }: Props) {
  const theme = useAppTheme();
  return (
    <ScreenContainer>
      <Text style={[styles.title, { color: theme.colors.text }]}>RandevuPro</Text>
      <Text style={[styles.subtitle, { color: theme.colors.textSecondary }]}>
        Randevu ve müşteri yönetiminizi tek uygulamada toplayın.
      </Text>
      <Button title="Giriş Yap" onPress={() => navigation.navigate('Login')} style={styles.btn} />
      <Button title="Kayıt Ol" variant="outline" onPress={() => navigation.navigate('Register')} style={styles.btn} />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 28, fontWeight: '700', marginBottom: 8 },
  subtitle: { fontSize: 16, marginBottom: 32 },
  btn: { marginTop: 12 },
});

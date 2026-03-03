import React from 'react';
import { View, StyleSheet, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAppTheme } from '../../theme/ThemeContext';

type ScreenContainerProps = {
  children: React.ReactNode;
  scroll?: boolean;
  padded?: boolean;
};

export function ScreenContainer({ children, scroll = true, padded = true }: ScreenContainerProps) {
  const insets = useSafeAreaInsets();
  const theme = useAppTheme();
  const content = (
    <View style={[styles.inner, padded && styles.pad, { paddingTop: insets.top + 16, paddingBottom: insets.bottom + 16 }]}>
      {children}
    </View>
  );
  if (scroll) {
    return (
      <KeyboardAvoidingView style={[styles.root, { backgroundColor: theme.colors.background }]} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
          {content}
        </ScrollView>
      </KeyboardAvoidingView>
    );
  }
  return <View style={[styles.root, { backgroundColor: theme.colors.background }]}>{content}</View>;
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  scrollContent: { flexGrow: 1 },
  inner: { flex: 1 },
  pad: { paddingHorizontal: 20 },
});

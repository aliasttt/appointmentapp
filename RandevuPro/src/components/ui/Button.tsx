import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator, ViewStyle, TextStyle } from 'react-native';
import { useAppTheme } from '../../theme/ThemeContext';

type ButtonProps = {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  disabled?: boolean;
  loading?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
};

const variants = {
  primary: { bg: 'primary' as const, text: 'surface' as const, border: false },
  secondary: { bg: 'surface' as const, text: 'primary' as const, border: false },
  outline: { bg: 'transparent' as const, text: 'primary' as const, border: true },
  ghost: { bg: 'transparent' as const, text: 'primary' as const, border: false },
};

export function Button({ title, onPress, variant = 'primary', disabled, loading, style, textStyle }: ButtonProps) {
  const theme = useAppTheme();
  const v = variants[variant];
  const bg = v.bg === 'primary' ? theme.colors.primary : v.bg === 'surface' ? theme.colors.surface : 'transparent';
  const textColor = v.text === 'primary' ? theme.colors.primary : theme.colors.surface;

  return (
    <TouchableOpacity
      style={[
        styles.btn,
        { backgroundColor: bg, borderWidth: v.border ? 1 : 0, borderColor: theme.colors.primary },
        style,
      ]}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
    >
      {loading ? (
        <ActivityIndicator color={textColor} />
      ) : (
        <Text style={[styles.text, { color: textColor }, textStyle]}>{title}</Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  btn: {
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48,
  },
  text: {
    fontSize: 16,
    fontWeight: '600',
  },
});

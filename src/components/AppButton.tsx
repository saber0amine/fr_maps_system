import React from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, ViewStyle } from 'react-native';
import { palette, radius, spacing } from '@/src/theme/colors';

export function AppButton({
  title,
  onPress,
  loading,
  variant = 'primary',
  style,
}: {
  title: string;
  onPress: () => void;
  loading?: boolean;
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  style?: ViewStyle;
}) {
  return (
    <Pressable
      disabled={loading}
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        variantStyles[variant],
        pressed && !loading && styles.pressed,
        style,
      ]}>
      {loading ? <ActivityIndicator color={variant === 'ghost' ? palette.primary : '#fff'} /> : <Text style={[styles.text, textStyles[variant]]}>{title}</Text>}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: 52,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
  },
  text: { fontSize: 16, fontWeight: '800' },
  pressed: { opacity: 0.88 },
});

const variantStyles = StyleSheet.create({
  primary: { backgroundColor: palette.primary },
  secondary: { backgroundColor: palette.secondary },
  danger: { backgroundColor: palette.danger },
  ghost: { backgroundColor: palette.mutedSurface, borderWidth: 1, borderColor: palette.border },
});

const textStyles = StyleSheet.create({
  primary: { color: '#fff' },
  secondary: { color: '#fff' },
  danger: { color: '#fff' },
  ghost: { color: palette.primary },
});

import React from 'react';
import { StyleSheet, View } from 'react-native';
import { AppBody, AppSubtitle } from '@/src/components/AppText';
import { palette, spacing } from '@/src/theme/colors';

export function EmptyState({ title, description }: { title: string; description: string }) {
  return (
    <View style={styles.box}>
      <AppSubtitle>{title}</AppSubtitle>
      <AppBody>{description}</AppBody>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    padding: spacing.xl,
    borderRadius: 24,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: palette.border,
    alignItems: 'center',
    gap: spacing.xs,
    backgroundColor: palette.surface,
  },
});

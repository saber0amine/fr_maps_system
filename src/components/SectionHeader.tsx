import React from 'react';
import { StyleSheet, View } from 'react-native';
import { AppBody, AppSubtitle } from '@/src/components/AppText';

export function SectionHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <View style={styles.wrapper}>
      <AppSubtitle>{title}</AppSubtitle>
      {subtitle ? <AppBody>{subtitle}</AppBody> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { gap: 4 },
});

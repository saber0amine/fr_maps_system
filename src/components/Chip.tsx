import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { palette, radius } from '@/src/theme/colors';

export function Chip({ label }: { label: string }) {
  return (
    <View style={styles.chip}>
      <Text style={styles.text}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: radius.full,
    backgroundColor: palette.mutedSurface,
    borderWidth: 1,
    borderColor: palette.border,
  },
  text: { color: palette.primaryDark, fontWeight: '700', fontSize: 12 },
});

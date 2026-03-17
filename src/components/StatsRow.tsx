import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { AppCard } from '@/src/components/AppCard';
import { palette } from '@/src/theme/colors';

export function StatsRow({ items }: { items: Array<{ label: string; value: string | number }> }) {
  return (
    <View style={styles.row}>
      {items.map((item) => (
        <AppCard key={item.label} style={styles.item}>
          <Text style={styles.value}>{item.value}</Text>
          <Text style={styles.label}>{item.label}</Text>
        </AppCard>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 12 },
  item: { flex: 1, alignItems: 'center' },
  value: { fontSize: 24, fontWeight: '900', color: palette.primaryDark },
  label: { color: palette.textMuted, marginTop: 4, textAlign: 'center' },
});

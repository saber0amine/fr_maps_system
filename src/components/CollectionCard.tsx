import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { AppCard } from '@/src/components/AppCard';
import { AppSubtitle } from '@/src/components/AppText';
import { palette } from '@/src/theme/colors';
import { TagCollection } from '@/src/models/types';

export function CollectionCard({ collection, count, active, onPress }: { collection: TagCollection; count: number; active?: boolean; onPress?: () => void }) {
  return (
    <Pressable onPress={onPress}>
      <AppCard style={[styles.card, active && styles.activeCard]}>
        <View>
          <AppSubtitle>{collection.name}</AppSubtitle>
          <Text style={styles.meta}>Collection</Text>
        </View>
        <View style={[styles.badge, active && styles.activeBadge]}><Text style={[styles.badgeText, active && styles.activeBadgeText]}>{count} lieu{count > 1 ? 'x' : ''}</Text></View>
      </AppCard>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  activeCard: { borderColor: palette.primary, borderWidth: 1.5 },
  meta: { color: palette.textMuted, marginTop: 2 },
  badge: { backgroundColor: palette.mutedSurface, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 999 },
  activeBadge: { backgroundColor: palette.primary },
  badgeText: { color: palette.primaryDark, fontWeight: '800' },
  activeBadgeText: { color: '#fff' },
});

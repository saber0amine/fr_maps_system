import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Place } from '@/src/models/types';
import { AppCard } from '@/src/components/AppCard';
import { AppBody, AppSubtitle } from '@/src/components/AppText';
import { Chip } from '@/src/components/Chip';
import { palette } from '@/src/theme/colors';

export function PlaceCard({ place, onPress }: { place: Place; onPress?: () => void }) {
  const content = (
    <AppCard style={styles.card}>
      <View style={styles.header}>
        <AppSubtitle>{place.title}</AppSubtitle>
        <Text style={styles.coord}>{place.latitude.toFixed(4)}, {place.longitude.toFixed(4)}</Text>
      </View>
      {place.description ? <AppBody numberOfLines={2}>{place.description}</AppBody> : null}
      <View style={styles.tags}>
        {(place.tags || []).slice(0, 4).map((tag) => <Chip key={tag} label={tag} />)}
        {place.sourceName ? <Chip label={place.sourceName} /> : null}
      </View>
    </AppCard>
  );

  if (!onPress) return content;
  return <Pressable onPress={onPress}>{content}</Pressable>;
}

const styles = StyleSheet.create({
  card: { gap: 10 },
  header: { gap: 4 },
  coord: { color: palette.textMuted, fontSize: 13, fontWeight: '600' },
  tags: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
});

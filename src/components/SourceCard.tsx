import React from 'react';
import { Text } from 'react-native';
import { AppCard } from '@/src/components/AppCard';
import { AppBody, AppSubtitle } from '@/src/components/AppText';
import { ExternalSource } from '@/src/models/types';
import { palette } from '@/src/theme/colors';

export function SourceCard({ source }: { source: ExternalSource }) {
  return (
    <AppCard>
      <AppSubtitle>{source.name}</AppSubtitle>
      <AppBody>{source.serverUrl}</AppBody>
      <Text style={{ color: palette.textMuted }}>Token : {source.token}</Text>
    </AppCard>
  );
}

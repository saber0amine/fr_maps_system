import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { AppCard } from '@/src/components/AppCard';
import { AppBody, AppSubtitle } from '@/src/components/AppText';
import { AppButton } from '@/src/components/AppButton';
import { SharedToken } from '@/src/models/types';
import { palette } from '@/src/theme/colors';

export function TokenCard({ token, onRevoke }: { token: SharedToken; onRevoke?: () => void }) {
  return (
    <AppCard>
      <View style={styles.row}>
        <AppSubtitle>{token.description || 'Token sans description'}</AppSubtitle>
        <Text style={styles.state}>{token.revoked ? 'Révoqué' : 'Actif'}</Text>
      </View>
      <AppBody selectable>{token.value}</AppBody>
      {token.serverUrl ? <Text style={styles.meta}>Serveur : {token.serverUrl}</Text> : null}
      {token.expiresAt ? <Text style={styles.meta}>Expire : {token.expiresAt}</Text> : null}
      {onRevoke ? <AppButton title="Révoquer" variant="danger" onPress={onRevoke} /> : null}
    </AppCard>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'space-between', gap: 12 },
  state: { color: palette.success, fontWeight: '700' },
  meta: { color: palette.textMuted },
});

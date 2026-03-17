import React, { useState } from 'react';
import { ActivityIndicator, Alert, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { AuthGate } from '@/src/components/AuthGate';
import { Screen } from '@/src/components/Screen';
import { AppButton } from '@/src/components/AppButton';
import { AppInput } from '@/src/components/AppInput';
import { AppTitle } from '@/src/components/AppText';
import { EmptyState } from '@/src/components/EmptyState';
import { TokenCard } from '@/src/components/TokenCard';
import { useAuth } from '@/src/context/AuthContext';
import { SharedToken } from '@/src/models/types';
import { tokensService } from '@/src/services/tokens';
import { palette } from '@/src/theme/colors';

export default function TokensScreen() {
  const { session, baseUrl } = useAuth();
  const [tokens, setTokens] = useState<SharedToken[]>([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [description, setDescription] = useState('Accès lecture');
  const [expiresAt, setExpiresAt] = useState('2026-12-31T23:59:59');

  const load = async () => {
    if (!session) return;
    try {
      const data = await tokensService.list(baseUrl, session.token);
      setTokens(data);
    } catch (error) {
      Alert.alert('Tokens indisponibles', error instanceof Error ? error.message : 'Erreur inconnue');
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(React.useCallback(() => { setLoading(true); load(); }, [session?.token, baseUrl]));

  const handleCreate = async () => {
    if (!session) return;
    try {
      setCreating(true);
      await tokensService.create(baseUrl, session.token, {
        description,
        expiresAt,
        permissions: [],
      });
      await load();
      Alert.alert('Succès', 'Token créé.');
    } catch (error) {
      Alert.alert('Création impossible', error instanceof Error ? error.message : 'Erreur inconnue');
    } finally {
      setCreating(false);
    }
  };

  const handleRevoke = async (id: string) => {
    if (!session) return;
    try {
      await tokensService.revoke(baseUrl, session.token, id);
      await load();
    } catch (error) {
      Alert.alert('Révocation impossible', error instanceof Error ? error.message : 'Erreur inconnue');
    }
  };

  return (
    <AuthGate>
      <Screen>
        <AppTitle>Tokens</AppTitle>
        <View style={{ gap: 12 }}>
          <AppInput label="Description" value={description} onChangeText={setDescription} />
          <AppInput label="Expiration" value={expiresAt} onChangeText={setExpiresAt} />
          <AppButton title="Créer un token" onPress={handleCreate} loading={creating} />
        </View>
        {loading ? (
          <ActivityIndicator size="large" color={palette.primary} />
        ) : tokens.length ? (
          <View style={{ gap: 12 }}>
            {tokens.map((token) => <TokenCard key={token.id} token={token} onRevoke={() => handleRevoke(token.id)} />)}
          </View>
        ) : (
          <EmptyState title="Aucun token" description="Crée un token pour partager un accès." />
        )}
      </Screen>
    </AuthGate>
  );
}

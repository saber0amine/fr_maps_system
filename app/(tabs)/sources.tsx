import React, { useState } from 'react';
import { Alert, View } from 'react-native';
import { router } from 'expo-router';
import { AuthGate } from '@/src/components/AuthGate';
import { Screen } from '@/src/components/Screen';
import { AppButton } from '@/src/components/AppButton';
import { AppInput } from '@/src/components/AppInput';
import { AppBody, AppTitle } from '@/src/components/AppText';
import { EmptyState } from '@/src/components/EmptyState';
import { PlaceCard } from '@/src/components/PlaceCard';
import { SourceCard } from '@/src/components/SourceCard';
import { useAuth } from '@/src/context/AuthContext';
import { ExternalSource, Place } from '@/src/models/types';
import { sourcesService } from '@/src/services/sources';

export default function SourcesScreen() {
  const { session, baseUrl } = useAuth();
  const [source, setSource] = useState<ExternalSource>({ name: '', serverUrl: '', token: '' });
  const [savedSources, setSavedSources] = useState<ExternalSource[]>([]);
  const [aggregated, setAggregated] = useState<Place[]>([]);
  const [loading, setLoading] = useState(false);

  const handleAdd = async () => {
    if (!session) return;
    try {
      setLoading(true);
      const created = await sourcesService.create(baseUrl, session.token, source);
      setSavedSources((current) => [created, ...current]);
      setSource({ name: '', serverUrl: '', token: '' });
      Alert.alert('Source ajoutée', 'La source externe a été enregistrée.');
    } catch (error) {
      Alert.alert('Ajout impossible', error instanceof Error ? error.message : 'Erreur inconnue');
    } finally {
      setLoading(false);
    }
  };

  const handleAggregate = async () => {
    if (!session) return;
    try {
      setLoading(true);
      const rows = await sourcesService.aggregate(baseUrl, session.token);
      setAggregated(rows);
    } catch (error) {
      Alert.alert('Agrégation impossible', error instanceof Error ? error.message : 'Erreur inconnue');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthGate>
      <Screen>
        <AppTitle>Sources externes</AppTitle>
        <AppBody>Ajoute une source et récupère les lieux partagés.</AppBody>
        <View style={{ gap: 12 }}>
          <AppInput label="Nom" value={source.name} onChangeText={(name) => setSource((current) => ({ ...current, name }))} />
          <AppInput label="Serveur" value={source.serverUrl} onChangeText={(serverUrl) => setSource((current) => ({ ...current, serverUrl }))} autoCapitalize="none" />
          <AppInput label="Token" value={source.token} onChangeText={(token) => setSource((current) => ({ ...current, token }))} autoCapitalize="none" />
          <AppButton title="Enregistrer" onPress={handleAdd} loading={loading} />
          <AppButton title="Synchroniser" variant="secondary" onPress={handleAggregate} loading={loading} />
        </View>
        {savedSources.length ? <View style={{ gap: 12 }}>{savedSources.map((item, index) => <SourceCard key={`${item.serverUrl}-${index}`} source={item} />)}</View> : null}
        {aggregated.length ? <View style={{ gap: 12 }}>{aggregated.map((place) => <PlaceCard key={place.id} place={place} onPress={() => router.push({ pathname: '/place/[id]', params: { id: place.id, payload: JSON.stringify(place) } })} />)}</View> : <EmptyState title="Aucune donnée" description="Enregistre une source puis lance la synchronisation." />}
      </Screen>
    </AuthGate>
  );
}

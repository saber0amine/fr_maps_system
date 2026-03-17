import React, { useMemo, useState } from 'react';
import { ActivityIndicator, Alert, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { useFocusEffect } from '@react-navigation/native';
import { AuthGate } from '@/src/components/AuthGate';
import { Screen } from '@/src/components/Screen';
import { AppTitle } from '@/src/components/AppText';
import { AppButton } from '@/src/components/AppButton';
import { EmptyState } from '@/src/components/EmptyState';
import { PlaceCard } from '@/src/components/PlaceCard';
import { SectionHeader } from '@/src/components/SectionHeader';
import { StatsRow } from '@/src/components/StatsRow';
import { useAuth } from '@/src/context/AuthContext';
import { fetchDashboardData } from '@/src/services/dashboard';
import { palette } from '@/src/theme/colors';
import { Place } from '@/src/models/types';

export default function HomeScreen() {
  const { session, baseUrl } = useAuth();
  const [loading, setLoading] = useState(true);
  const [places, setPlaces] = useState<Place[]>([]);
  const [sharedPlaces, setSharedPlaces] = useState<Place[]>([]);
  const [collectionsCount, setCollectionsCount] = useState(0);
  const [query, setQuery] = useState('');

  const load = async () => {
    if (!session) return;
    try {
      const data = await fetchDashboardData(baseUrl, session.token);
      setPlaces(data.places);
      setSharedPlaces(data.sharedPlaces);
      setCollectionsCount(data.collections.length);
    } catch (error) {
      Alert.alert('Chargement impossible', error instanceof Error ? error.message : 'Erreur inconnue');
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    React.useCallback(() => {
      setLoading(true);
      load();
    }, [session?.token, baseUrl])
  );

  const filtered = useMemo(() => {
    const all = [...places, ...sharedPlaces];
    if (!query.trim()) return all;
    const normalized = query.trim().toLowerCase();
    return all.filter((place) =>
      [place.title, place.description, ...(place.tags || [])].join(' ').toLowerCase().includes(normalized)
    );
  }, [places, sharedPlaces, query]);

  return (
    <AuthGate>
      <Screen>
        <AppTitle>Mes lieux</AppTitle>
        <StatsRow items={[{ label: 'Lieux', value: places.length }, { label: 'Collections', value: collectionsCount }, { label: 'Sources', value: sharedPlaces.length }]} />
        <AppButton title="Ajouter un lieu" onPress={() => router.push('/place/new')} />
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Rechercher un lieu"
          placeholderTextColor={palette.textMuted}
          style={{ backgroundColor: '#fff', borderWidth: 1, borderColor: palette.border, borderRadius: 16, padding: 14, color: palette.text }}
        />
        <SectionHeader title="Résultats" subtitle="Lieux enregistrés et lieux partagés" />
        {loading ? (
          <ActivityIndicator size="large" color={palette.primary} />
        ) : filtered.length ? (
          <View style={{ gap: 12 }}>
            {filtered.map((place) => (
              <PlaceCard key={`${place.sourceName || 'local'}-${place.id}`} place={place} onPress={() => router.push({ pathname: '/place/[id]', params: { id: place.id, payload: JSON.stringify(place) } })} />
            ))}
          </View>
        ) : (
          <EmptyState title="Aucun lieu" description="Ajoute un lieu ou connecte une source externe." />
        )}
      </Screen>
    </AuthGate>
  );
}

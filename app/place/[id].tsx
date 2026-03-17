import React, { useEffect, useState } from 'react';
import { Linking, View } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { Screen } from '@/src/components/Screen';
import { AppButton } from '@/src/components/AppButton';
import { AppCard } from '@/src/components/AppCard';
import { AppBody, AppTitle } from '@/src/components/AppText';
import { Chip } from '@/src/components/Chip';
import { useAuth } from '@/src/context/AuthContext';
import { Place } from '@/src/models/types';
import { placesService } from '@/src/services/places';

export default function PlaceDetailScreen() {
  const { session, baseUrl } = useAuth();
  const params = useLocalSearchParams<{ id: string; payload?: string }>();
  const [place, setPlace] = useState<Place | null>(params.payload ? (JSON.parse(params.payload) as Place) : null);

  useEffect(() => {
    (async () => {
      if (!session || !params.id || params.payload) return;
      try {
        const response = await placesService.getById(baseUrl, session.token, params.id);
        setPlace(response);
      } catch {}
    })();
  }, [session?.token, baseUrl, params.id, params.payload]);

  if (!place) {
    return (
      <Screen>
        <AppTitle>Détail du lieu</AppTitle>
        <AppBody>Lieu introuvable.</AppBody>
        <AppButton title="Retour" onPress={() => router.back()} />
      </Screen>
    );
  }

  const openExternalMap = async () => {
    const url = `https://www.google.com/maps/search/?api=1&query=${place.latitude},${place.longitude}`;
    await Linking.openURL(url);
  };

  return (
    <Screen>
      <AppTitle>{place.title}</AppTitle>
      <AppCard>
        <AppBody>{place.description || 'Aucune description.'}</AppBody>
        <AppBody>Latitude : {place.latitude}</AppBody>
        <AppBody>Longitude : {place.longitude}</AppBody>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          {(place.tags || []).map((tag) => <Chip key={tag} label={tag} />)}
          {place.sourceName ? <Chip label={place.sourceName} /> : null}
        </View>
      </AppCard>
      <AppButton title="Ouvrir dans Maps" onPress={openExternalMap} />
      <AppButton title="Fermer" variant="ghost" onPress={() => router.back()} />
    </Screen>
  );
}

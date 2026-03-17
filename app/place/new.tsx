import React, { useState } from 'react';
import { Alert } from 'react-native';
import { router } from 'expo-router';
import { Screen } from '@/src/components/Screen';
import { AppButton } from '@/src/components/AppButton';
import { AppInput } from '@/src/components/AppInput';
import { AppBody, AppTitle } from '@/src/components/AppText';
import { useAuth } from '@/src/context/AuthContext';
import { getDeviceLocation } from '@/src/services/device-location';
import { placesService } from '@/src/services/places';
import { positionService } from '@/src/services/position';

export default function NewPlaceScreen() {
  const { session, baseUrl } = useAuth();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [latitude, setLatitude] = useState('');
  const [longitude, setLongitude] = useState('');
  const [tags, setTags] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [locating, setLocating] = useState(false);

  const handleLocate = async () => {
    if (!session) return;
    try {
      setLocating(true);
      const position = await getDeviceLocation();
      setLatitude(String(position.latitude));
      setLongitude(String(position.longitude));
      await positionService.update(baseUrl, session.token, position.latitude, position.longitude).catch(() => null);
      Alert.alert('Position récupérée', 'La position actuelle a été ajoutée.');
    } catch (error) {
      Alert.alert('Localisation impossible', error instanceof Error ? error.message : 'Erreur inconnue');
    } finally {
      setLocating(false);
    }
  };

  const handleCreate = async () => {
    if (!session) return;
    try {
      setLoading(true);
      await placesService.create(baseUrl, session.token, {
        title,
        description,
        latitude: Number(latitude),
        longitude: Number(longitude),
        imageUrl,
        tags: tags.split(',').map((item) => item.trim()).filter(Boolean),
      });
      Alert.alert('Lieu créé', 'Le lieu a été enregistré.');
      router.back();
    } catch (error) {
      Alert.alert('Création impossible', error instanceof Error ? error.message : 'Erreur inconnue');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Screen>
      <AppTitle>Nouveau lieu</AppTitle>
      <AppBody>Ajoute un lieu avec ses coordonnées et ses tags.</AppBody>
      <AppInput label="Titre" value={title} onChangeText={setTitle} />
      <AppInput label="Description" value={description} onChangeText={setDescription} multiline />
      <AppInput label="Latitude" value={latitude} onChangeText={setLatitude} keyboardType="decimal-pad" />
      <AppInput label="Longitude" value={longitude} onChangeText={setLongitude} keyboardType="decimal-pad" />
      <AppButton title="Utiliser ma position" variant="secondary" onPress={handleLocate} loading={locating} />
      <AppInput label="Tags" value={tags} onChangeText={setTags} />
      <AppInput label="Image" value={imageUrl} onChangeText={setImageUrl} autoCapitalize="none" />
      <AppButton title="Créer" onPress={handleCreate} loading={loading} />
      <AppButton title="Annuler" variant="ghost" onPress={() => router.back()} />
    </Screen>
  );
}

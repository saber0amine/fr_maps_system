import React, { useState } from 'react';
import { Alert, View } from 'react-native';
import { router } from 'expo-router';
import { AuthGate } from '@/src/components/AuthGate';
import { Screen } from '@/src/components/Screen';
import { AppButton } from '@/src/components/AppButton';
import { AppInput } from '@/src/components/AppInput';
import { AppBody, AppTitle } from '@/src/components/AppText';
import { useAuth } from '@/src/context/AuthContext';

export default function SettingsScreen() {
  const { baseUrl, updateBaseUrl, logout, session } = useAuth();
  const [value, setValue] = useState(baseUrl);
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    try {
      setSaving(true);
      await updateBaseUrl(value);
      Alert.alert('Sauvegardé', 'La connexion au serveur a été mise à jour.');
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    router.replace('/login');
  };

  return (
    <AuthGate>
      <Screen>
        <AppTitle>Réglages</AppTitle>
        <AppBody>{session?.username}</AppBody>
        <AppBody>{session?.email}</AppBody>
        <View style={{ gap: 12 }}>
          <AppInput label="Serveur" value={value} onChangeText={setValue} autoCapitalize="none" />
          <AppButton title="Enregistrer" onPress={handleSave} loading={saving} />
          <AppButton title="Se déconnecter" variant="ghost" onPress={handleLogout} />
        </View>
      </Screen>
    </AuthGate>
  );
}

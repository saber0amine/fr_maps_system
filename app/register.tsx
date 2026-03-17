import React, { useEffect, useState } from 'react';
import { Alert, Pressable, Text } from 'react-native';
import { router } from 'expo-router';
import { Screen } from '@/src/components/Screen';
import { AppTitle } from '@/src/components/AppText';
import { AppInput } from '@/src/components/AppInput';
import { AppButton } from '@/src/components/AppButton';
import { useAuth } from '@/src/context/AuthContext';

export default function RegisterScreen() {
  const { register, session } = useAuth();
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (session) router.replace('/');
  }, [session]);

  const handleRegister = async () => {
    try {
      setLoading(true);
      await register(username, email, password);
      router.replace('/');
    } catch (error) {
      Alert.alert('Inscription impossible', error instanceof Error ? error.message : 'Erreur inconnue');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Screen contentStyle={{ justifyContent: 'center' }}>
      <AppTitle>Créer un compte</AppTitle>
      <AppInput label="Nom d'utilisateur" value={username} onChangeText={setUsername} />
      <AppInput label="Email" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" />
      <AppInput label="Mot de passe" value={password} onChangeText={setPassword} secureTextEntry />
      <AppButton title="Créer" onPress={handleRegister} loading={loading} />
      <Pressable onPress={() => router.replace('/login')}>
        <Text style={{ textAlign: 'center', color: '#2563eb', fontWeight: '700' }}>Déjà un compte</Text>
      </Pressable>
    </Screen>
  );
}

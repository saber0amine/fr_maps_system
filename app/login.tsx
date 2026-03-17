import React, { useEffect, useState } from 'react';
import { Alert, Pressable, Text } from 'react-native';
import { router } from 'expo-router';
import { Screen } from '@/src/components/Screen';
import { AppTitle } from '@/src/components/AppText';
import { AppInput } from '@/src/components/AppInput';
import { AppButton } from '@/src/components/AppButton';
import { useAuth } from '@/src/context/AuthContext';

export default function LoginScreen() {
  const { login, session } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (session) router.replace('/');
  }, [session]);

  const handleLogin = async () => {
    try {
      setLoading(true);
      await login(email, password);
      router.replace('/');
    } catch (error) {
      Alert.alert('Connexion impossible', error instanceof Error ? error.message : 'Erreur inconnue');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Screen contentStyle={{ justifyContent: 'center' }}>
      <AppTitle>FR Maps</AppTitle>
      <AppInput label="Email" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" />
      <AppInput label="Mot de passe" value={password} onChangeText={setPassword} secureTextEntry />
      <AppButton title="Se connecter" onPress={handleLogin} loading={loading} />
      <Pressable onPress={() => router.push('/register')}>
        <Text style={{ textAlign: 'center', color: '#2563eb', fontWeight: '700' }}>Créer un compte</Text>
      </Pressable>
    </Screen>
  );
}

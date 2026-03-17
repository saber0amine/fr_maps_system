import React from 'react';
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { palette } from '@/src/theme/colors';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: palette.primary,
        tabBarInactiveTintColor: '#64748b',
        tabBarStyle: { height: 68, paddingBottom: 8, paddingTop: 8 },
      }}>
      <Tabs.Screen name="index" options={{ title: 'Accueil', tabBarIcon: ({ color, size }) => <Ionicons name="home" color={color} size={size} /> }} />
      <Tabs.Screen name="map" options={{ title: 'Carte', tabBarIcon: ({ color, size }) => <Ionicons name="map" color={color} size={size} /> }} />
      <Tabs.Screen name="collections" options={{ title: 'Collections', tabBarIcon: ({ color, size }) => <Ionicons name="albums" color={color} size={size} /> }} />
      <Tabs.Screen name="tokens" options={{ title: 'Tokens', tabBarIcon: ({ color, size }) => <Ionicons name="key" color={color} size={size} /> }} />
      <Tabs.Screen name="sources" options={{ title: 'Sources', tabBarIcon: ({ color, size }) => <Ionicons name="globe" color={color} size={size} /> }} />
      <Tabs.Screen name="settings" options={{ title: 'Réglages', tabBarIcon: ({ color, size }) => <Ionicons name="settings" color={color} size={size} /> }} />
    </Tabs>
  );
}

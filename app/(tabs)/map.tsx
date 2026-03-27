import { useFocusEffect } from '@react-navigation/native';
import React, { useState } from 'react';
import { ActivityIndicator, Alert, StyleSheet, View } from 'react-native';
import { AuthGate } from '@/src/components/AuthGate';
import { Screen } from '@/src/components/Screen';
import { useAuth } from '@/src/context/AuthContext';
import { Place } from '@/src/models/types';
import { fetchDashboardData } from '@/src/services/dashboard';
import { palette } from '@/src/theme/colors';
import MapContent from '@/src/features/map/MapContent';

export default function MapScreen() {
  const { session, baseUrl } = useAuth();
  const [places, setPlaces] = useState<Place[]>([]);
  const [loading, setLoading] = useState(false);

  useFocusEffect(
    React.useCallback(() => {
      if (!session) return;

      let isActive = true;

      const fetchData = async () => {
        setLoading(true);
        try {
          const data = await fetchDashboardData(baseUrl, session.token);
          if (isActive) {
            setPlaces([...data.places, ...data.sharedPlaces]);
          }
        } catch (error) {
          Alert.alert(
            'Carte indisponible',
            error instanceof Error ? error.message : 'Erreur inconnue'
          );
        } finally {
          if (isActive) setLoading(false);
        }
      };

      fetchData();

      return () => {
        isActive = false;
      };
    }, [session?.token, baseUrl])
  );

  return (
    <View style={{ flex: 1 }}>
      <Screen scroll={false} contentStyle={{ padding: 0 }}>
        {loading ? (
          <View style={styles.center}>
            <ActivityIndicator size="large" color={palette.primary} />
          </View>
        ) : (
          <MapContent places={places} />
        )}
      </Screen>
    </View>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: palette.background,
  },
});

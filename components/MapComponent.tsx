import React, { useCallback, useState } from 'react';
import {
  Button,
  FlatList,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import MapView, { MapPressEvent, Marker, Region, UrlTile } from 'react-native-maps';

type MarkerItem = {
  id: string;
  coordinate: {
    latitude: number;
    longitude: number;
  };
  name: string;
  type: string;
};

type OverpassElement = {
  id: number | string;
  lat?: number;
  lon?: number;
  center?: {
    lat?: number;
    lon?: number;
  };
  tags?: {
    name?: string;
    amenity?: string;
  };
};

export default function MapWithAllPOIs() {
  const [region, setRegion] = useState<Region>({
    latitude: 48.8566,
    longitude: 2.3522,
    latitudeDelta: 0.05,
    longitudeDelta: 0.05,
  });
  const [selectedLocation, setSelectedLocation] = useState<MarkerItem['coordinate'] | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [markers, setMarkers] = useState<MarkerItem[]>([]);

  const fetchPOIs = useCallback(async () => {
    const { latitude, longitude } = region;
    const radius = 50;

    const query = `
      [out:json][timeout:25];
      (
        node["amenity"](around:${radius},${latitude},${longitude});
        way["amenity"](around:${radius},${latitude},${longitude});
        relation["amenity"](around:${radius},${latitude},${longitude});
      );
      out center;
    `;

    const url = `https://overpass-api.de/api/interpreter?data=${encodeURIComponent(query)}`;

    try {
      const response = await fetch(url);
      const data = await response.json();

      const places: MarkerItem[] = Array.isArray(data?.elements)
        ? data.elements
            .map((element: OverpassElement): MarkerItem | null => {
              const lat = element.lat ?? element.center?.lat;
              const lon = element.lon ?? element.center?.lon;

              if (typeof lat !== 'number' || typeof lon !== 'number') {
                return null;
              }

              return {
                id: String(element.id),
                coordinate: {
                  latitude: lat,
                  longitude: lon,
                },
                name: element.tags?.name || 'Unnamed POI',
                type: element.tags?.amenity || 'unknown',
              };
            })
            .filter((item: MarkerItem | null): item is MarkerItem => item !== null)
        : [];

      setMarkers(places);
    } catch {
      setMarkers([]);
    }
  }, [region]);

  const handleMapPress = (event: MapPressEvent) => {
    const { latitude, longitude } = event.nativeEvent.coordinate;

    setSelectedLocation({
      latitude,
      longitude,
    });

    setRegion({
      latitude,
      longitude,
      latitudeDelta: 0.05,
      longitudeDelta: 0.05,
    });
  };

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        region={region}
        onRegionChangeComplete={setRegion}
        onPress={handleMapPress}
      >
        <UrlTile
          urlTemplate="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          zIndex={-1}
        />

        {selectedLocation ? (
          <Marker
            coordinate={selectedLocation}
            pinColor="blue"
            title="Selected location"
          />
        ) : null}
      </MapView>

      <View style={styles.latLongContainer}>
        <Text style={styles.regionText}>
          Latitude: {region.latitude.toFixed(4)}, Longitude: {region.longitude.toFixed(4)}
        </Text>
      </View>

      <View style={styles.buttonContainer}>
        <Button
          title="Fetch POIs"
          onPress={() => {
            fetchPOIs();
            setModalVisible(true);
          }}
        />
      </View>

      <Modal visible={modalVisible} animationType="slide" transparent>
        <View style={styles.modalView}>
          <Text style={styles.modalTitle}>Nearby Points of Interest</Text>

          <FlatList
            data={markers}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <TouchableOpacity style={styles.poiItem}>
                <Text style={styles.poiName}>{item.name}</Text>
                <Text style={styles.poiType}>{item.type}</Text>
              </TouchableOpacity>
            )}
          />

          <Button title="Close" onPress={() => setModalVisible(false)} />
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  map: { flex: 1 },
  latLongContainer: {
    position: 'absolute',
    bottom: 70,
    left: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    padding: 10,
    borderRadius: 5,
  },
  regionText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  buttonContainer: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
  },
  modalView: {
    margin: 20,
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
    elevation: 5,
    maxHeight: '80%',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  poiItem: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
    width: '100%',
  },
  poiName: {
    fontWeight: 'bold',
  },
  poiType: {
    color: '#666',
  },
});

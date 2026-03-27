import React, { useState, useEffect, useCallback } from "react";
import { View, Text, StyleSheet, Button, Modal, FlatList, TouchableOpacity } from "react-native";
import {
  MapView,
  Camera,
  RasterSource,
  RasterLayer,
  PointAnnotation,
} from "@maplibre/maplibre-react-native";
import type { Place } from "@/src/models/types";

type Props = {
  places: Place[];
};

export default function MapScreenContent({ places }: Props) {
  const [region, setRegion] = useState({
    latitude: 48.8566,
    longitude: 2.3522,
    latitudeDelta: 0.05,
    longitudeDelta: 0.05,
  });

  const [selectedLocation, setSelectedLocation] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [markers, setMarkers] = useState([]);

  const fetchPOIs = useCallback(async () => {
    const { latitude, longitude } = region;
    const radius = 50; // Search radius in meters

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

      const places = data.elements
        .map((element) => {
          let lat = element.lat;
          let lon = element.lon;

          if (!lat && element.center) {
            lat = element.center.lat;
            lon = element.center.lon;
          }

          if (!lat || !lon) return null;

          return {
            id: element.id,
            coordinate: {
              latitude: lat,
              longitude: lon,
            },
            name: element.tags?.name || "Unnamed POI",
            type: element.tags?.amenity || "unknown",
          };
        })
        .filter(Boolean);

      setMarkers(places);
    } catch (error) {
      console.error("Error fetching POIs:", error);
    }
  }, [region]);

  const handleMapPress = (event) => {
    const coords = event.geometry.coordinates;

    const longitude = coords[0];
    const latitude = coords[1];

    setSelectedLocation({
      latitude,
      longitude,
    });

    setRegion((prev) => ({
      ...prev,
      latitude,
      longitude,
    }));
  };

  return (
    <View style={styles.container}>
      <MapView style={styles.map} onPress={handleMapPress}>
        <Camera
          zoomLevel={14}
          centerCoordinate={[region.longitude, region.latitude]}
        />

        <RasterSource
          id="osmSource"
          tileUrlTemplates={["https://a.tile.openstreetmap.org/{z}/{x}/{y}.png"]}
          tileSize={256}
        >
          <RasterLayer id="osmLayer" sourceID="osmSource" />
        </RasterSource>

        {selectedLocation && (
          <PointAnnotation
            id="selected"
            coordinate={[
              selectedLocation.longitude,
              selectedLocation.latitude,
            ]}
          />
        )}
      </MapView>

      <View style={styles.latLongContainer}>
        <Text style={styles.regionText}>
          Latitude: {region.latitude.toFixed(4)}, Longitude: {region.longitude.toFixed(4)}
        </Text>
      </View>

      {/* Button to fetch POIs */}
      <View style={styles.buttonContainer}>
        <Button title="Fetch POIs" onPress={() => { fetchPOIs(); setModalVisible(true); }} />
      </View>

      {/* Modal to display POIs */}
      <Modal visible={modalVisible} animationType="slide" transparent>
        <View style={styles.modalView}>
          <Text style={styles.modalTitle}>Nearby Points of Interest</Text>

          <FlatList
            data={markers}
            keyExtractor={(item) => item.id.toString()}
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
    position: "absolute",
    bottom: 70,
    left: 20,
    backgroundColor: "rgba(0, 0, 0, 0.6)",
    padding: 10,
    borderRadius: 5,
  },

  regionText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },

  buttonContainer: {
    position: "absolute",
    bottom: 20,
    left: 20,
    right: 20,
  },

  modalView: {
    margin: 20,
    backgroundColor: "white",
    borderRadius: 20,
    padding: 20,
    alignItems: "center",
    elevation: 5,
    maxHeight: "80%",
  },

  modalTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 15,
  },

  poiItem: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#ccc",
    width: "100%",
  },

  poiName: {
    fontWeight: "bold",
  },

  poiType: {
    color: "#666",
  },
});
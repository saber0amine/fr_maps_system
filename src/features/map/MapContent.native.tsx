import { Place } from "@/src/models/types";
import { palette } from "@/src/theme/colors";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import MapView, { Marker, PROVIDER_DEFAULT, UrlTile } from "react-native-maps";

export default function MapScreenContent({ places }: { places: Place[] }) {
  return (
    <>
      <MapView
        provider={PROVIDER_DEFAULT}
        style={styles.map}
        initialRegion={{
          latitude: places[0]?.latitude || 48.8566,
          longitude: places[0]?.longitude || 2.3522,
          latitudeDelta: 0.12,
          longitudeDelta: 0.12,
        }}
      >
        <UrlTile
          urlTemplate="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          maximumZ={19}
          flipY={false}
        />
        {places.map((place) => (
          <Marker
            key={`${place.id}-${place.sourceName || "local"}`}
            coordinate={{
              latitude: place.latitude,
              longitude: place.longitude,
            }}
            title={place.title}
            description={
              place.description || place.sourceName || "Lieu enregistré"
            }
          />
        ))}
      </MapView>

      <View style={styles.overlay}>
        <Text style={styles.overlayTitle}>OpenStreetMap</Text>
        <Text style={styles.overlayText}>
          {places.length} marqueur{places.length > 1 ? "s" : ""} affiché
          {places.length > 1 ? "s" : ""}
        </Text>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  map: { flex: 1 },
  overlay: {
    position: "absolute",
    top: 18,
    left: 18,
    right: 18,
    backgroundColor: "rgba(255,255,255,0.94)",
    borderRadius: 18,
    padding: 14,
    borderWidth: 1,
    borderColor: palette.border,
  },
  overlayTitle: { fontSize: 16, fontWeight: "800", color: palette.text },
  overlayText: { color: palette.textSoft, marginTop: 2 },
});

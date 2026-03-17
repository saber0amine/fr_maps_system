import { Place } from "@/src/models/types";
import { palette } from "@/src/theme/colors";
import React from "react";
import { Linking, Pressable, StyleSheet, Text, View } from "react-native";

type Props = {
  places: Place[];
};

export default function MapContent({ places }: Props) {
  const centerLat = places[0]?.latitude || 48.8566;
  const centerLon = places[0]?.longitude || 2.3522;

  const mapUrl = `https://www.openstreetmap.org/?mlat=${centerLat}&mlon=${centerLon}#map=13/${centerLat}/${centerLon}`;

  return (
    <View style={styles.wrapper}>
      <View style={styles.card}>
        <Text style={styles.title}>Carte indisponible sur le web</Text>
        <Text style={styles.text}>
          La bibliothèque react-native-maps fonctionne sur Android et iOS, mais
          pas dans ton lancement web actuel.
        </Text>
        <Text style={styles.text}>Lieux chargés : {places.length}</Text>

        <Pressable
          style={styles.button}
          onPress={() => Linking.openURL(mapUrl)}
        >
          <Text style={styles.buttonText}>Ouvrir dans OpenStreetMap</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: palette.background,
    padding: 20,
    justifyContent: "center",
  },
  card: {
    backgroundColor: palette.surface,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: palette.border,
    padding: 20,
    gap: 10,
  },
  title: {
    fontSize: 20,
    fontWeight: "800",
    color: palette.text,
  },
  text: {
    fontSize: 15,
    color: palette.textSoft,
    lineHeight: 22,
  },
  button: {
    backgroundColor: palette.primary,
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: "center",
    marginTop: 6,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "700",
  },
});

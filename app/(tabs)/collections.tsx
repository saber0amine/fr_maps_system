import { AppBody, AppTitle } from "@/src/components/AppText";
import { AuthGate } from "@/src/components/AuthGate";
import { CollectionCard } from "@/src/components/CollectionCard";
import { EmptyState } from "@/src/components/EmptyState";
import { PlaceCard } from "@/src/components/PlaceCard";
import { Screen } from "@/src/components/Screen";
import { useAuth } from "@/src/context/AuthContext";
import { Place, TagCollection } from "@/src/models/types";
import { collectionsService } from "@/src/services/collections";
import { placesService } from "@/src/services/places";
import { palette } from "@/src/theme/colors";
import { useFocusEffect } from "@react-navigation/native";
import { router } from "expo-router";
import React, { useState } from "react";
import { ActivityIndicator, Alert, View } from "react-native";

export default function CollectionsScreen() {
  const { session, baseUrl } = useAuth();
  const [loading, setLoading] = useState(true);
  const [collections, setCollections] = useState<TagCollection[]>([]);
  const [places, setPlaces] = useState<Place[]>([]);
  const [selected, setSelected] = useState<TagCollection | null>(null);

  useFocusEffect(
    React.useCallback(() => {
      (async () => {
        if (!session) return;
        try {
          const data = await collectionsService.list(baseUrl, session.token);
          setCollections(data);
          const first = data[0] || null;
          setSelected((current) => current ?? first);
          if (first) {
            const rows = await placesService.listByTag(
              baseUrl,
              session.token,
              first.id,
            );
            setPlaces(rows);
          } else {
            setPlaces([]);
          }
        } catch (error) {
          Alert.alert(
            "Chargement impossible",
            error instanceof Error ? error.message : "Erreur inconnue",
          );
        } finally {
          setLoading(false);
        }
      })();
    }, [session?.token, baseUrl]),
  );

  const handleSelect = async (collection: TagCollection) => {
    if (!session) return;
    try {
      setLoading(true);
      setSelected(collection);
      const rows = await placesService.listByTag(
        baseUrl,
        session.token,
        collection.id,
      );
      setPlaces(
        rows.map((place) => ({
          ...place,
          tags: place.tags.length ? place.tags : [collection.name],
        })),
      );
    } catch (error) {
      Alert.alert(
        "Chargement impossible",
        error instanceof Error ? error.message : "Erreur inconnue",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthGate>
      <Screen>
        <AppTitle>Collections</AppTitle>
        {loading && !collections.length ? (
          <ActivityIndicator size="large" color={palette.primary} />
        ) : !collections.length ? (
          <EmptyState
            title="Aucune collection"
            description="Ajoute des lieux avec des tags pour afficher les collections."
          />
        ) : (
          <>
            <View style={{ gap: 12 }}>
              {collections.map((collection) => (
                <CollectionCard
                  key={collection.id}
                  collection={collection}
                  count={selected?.id === collection.id ? places.length : 0}
                  active={selected?.id === collection.id}
                  onPress={() => handleSelect(collection)}
                />
              ))}
            </View>
            <AppBody>{selected ? `Collection : ${selected.name}` : ""}</AppBody>
            {loading ? (
              <ActivityIndicator size="large" color={palette.primary} />
            ) : places.length ? (
              <View style={{ gap: 12 }}>
                {places.map((place) => (
                  <PlaceCard
                    key={place.id}
                    place={place}
                    onPress={() =>
                      router.push({
                        pathname: "/place/[id]",
                        params: {
                          id: place.id,
                          payload: JSON.stringify(place),
                        },
                      })
                    }
                  />
                ))}
              </View>
            ) : (
              <EmptyState
                title="Aucun lieu"
                description="Cette collection ne contient pas encore de lieu."
              />
            )}
          </>
        )}
      </Screen>
    </AuthGate>
  );
}

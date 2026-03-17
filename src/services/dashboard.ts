import { Place, TagCollection } from '@/src/models/types';
import { collectionsService } from '@/src/services/collections';
import { placesService } from '@/src/services/places';
import { sourcesService } from '@/src/services/sources';

export type DashboardData = {
  collections: TagCollection[];
  places: Place[];
  sharedPlaces: Place[];
};

export async function fetchDashboardData(baseUrl: string, token: string): Promise<DashboardData> {
  const [collections, places, sharedPlaces] = await Promise.all([
    collectionsService.list(baseUrl, token).catch(() => []),
    placesService.list(baseUrl, token),
    sourcesService.aggregate(baseUrl, token).catch(() => []),
  ]);

  return {
    collections,
    places,
    sharedPlaces,
  };
}

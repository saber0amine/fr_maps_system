import { Place } from '@/src/models/types';
import { request } from '@/src/services/api';
import { mapServerPlace } from '@/src/services/place-mapper';

type PageResponse<T> = {
  content?: T[];
};

const mapPlaces = (rows: any[] = []) => rows.map(mapServerPlace).filter((place) => Number.isFinite(place.latitude) && Number.isFinite(place.longitude));

export const placesService = {
  list: async (baseUrl: string, token: string): Promise<Place[]> => {
    const response = await request<PageResponse<any>>(baseUrl, '/api/places?page=0&size=100', { token });
    return mapPlaces(response.content || []);
  },

  listByTag: async (baseUrl: string, token: string, tagId: string): Promise<Place[]> => {
    const response = await request<any[]>(baseUrl, `/api/collections/places?tagId=${encodeURIComponent(tagId)}`, { token });
    return mapPlaces(response);
  },

  getById: async (baseUrl: string, token: string, id: string): Promise<Place> => {
    const response = await request<any>(baseUrl, `/api/places/${encodeURIComponent(id)}`, { token });
    return mapServerPlace(response);
  },

  create: (baseUrl: string, token: string, payload: {
    title: string;
    description?: string;
    latitude: number;
    longitude: number;
    imageUrl?: string;
    tags: string[];
  }) =>
    request<any>(baseUrl, '/api/places', {
      method: 'POST',
      token,
      body: JSON.stringify(payload),
    }),
};

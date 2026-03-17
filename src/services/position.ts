import { Place } from '@/src/models/types';
import { request } from '@/src/services/api';
import { mapServerPlace } from '@/src/services/place-mapper';

export const positionService = {
  get: async (baseUrl: string, token: string): Promise<Place> => {
    const response = await request<any>(baseUrl, '/api/places/position', { token });
    return mapServerPlace(response);
  },

  update: async (baseUrl: string, token: string, latitude: number, longitude: number): Promise<Place> => {
    const response = await request<any>(
      baseUrl,
      `/api/places/position?lat=${encodeURIComponent(String(latitude))}&lng=${encodeURIComponent(String(longitude))}`,
      { method: 'PUT', token }
    );
    return mapServerPlace(response);
  },
};

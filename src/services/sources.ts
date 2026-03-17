import { ExternalSource, Place } from '@/src/models/types';
import { request } from '@/src/services/api';
import { mapAggregatePlace } from '@/src/services/place-mapper';

export const sourcesService = {
  create: (baseUrl: string, token: string, payload: ExternalSource) =>
    request<ExternalSource>(baseUrl, '/api/external-sources', {
      method: 'POST',
      token,
      body: JSON.stringify(payload),
    }),

  aggregate: async (baseUrl: string, token: string): Promise<Place[]> => {
    const response = await request<any[]>(baseUrl, '/api/external-sources/aggregate', { token });
    return response.map(mapAggregatePlace).filter((item): item is Place => Boolean(item));
  },
};

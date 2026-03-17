import { TagCollection } from '@/src/models/types';
import { request } from '@/src/services/api';

const mapCollection = (item: any): TagCollection => ({
  id: String(item?.id ?? ''),
  name: String(item?.name ?? ''),
});

export const collectionsService = {
  async getAll(baseUrl: string, token: string): Promise<TagCollection[]> {
    const data = await request<any>(baseUrl, '/api/collections', {
      method: 'GET',
      token,
    });

    if (Array.isArray(data)) {
      return data.map(mapCollection).filter((item) => item.id && item.name);
    }

    if (Array.isArray(data?.content)) {
      return data.content.map(mapCollection).filter((item: TagCollection) => item.id && item.name);
    }

    return [];
  },

  list(baseUrl: string, token: string) {
    return this.getAll(baseUrl, token);
  },

  getPlacesByCollection(baseUrl: string, token: string, tagId: string) {
    return request<any[]>(baseUrl, `/api/collections/places?tagId=${encodeURIComponent(tagId)}`, {
      method: 'GET',
      token,
    });
  },
};

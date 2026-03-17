import { AggregatePlace, Place } from '@/src/models/types';

export function mapServerPlace(input: any): Place {
  const tags = Array.isArray(input?.tags)
    ? input.tags.map((tag: any) => (typeof tag === 'string' ? tag : tag?.name)).filter(Boolean)
    : [];

  return {
    id: String(input?.id ?? input?.placeId ?? Math.random().toString(36).slice(2)),
    title: input?.title ?? input?.name ?? 'Lieu sans titre',
    description: input?.description ?? '',
    latitude: Number(input?.latitude ?? input?.lat ?? input?.coordinate?.latitude ?? 0),
    longitude: Number(input?.longitude ?? input?.lon ?? input?.lng ?? input?.coordinate?.longitude ?? 0),
    imageUrl: input?.imageUrl ?? input?.thumbnailUrl ?? undefined,
    tags,
    isCurrentPosition: Boolean(input?.isCurrentPosition ?? input?.currentPosition),
    sourceName: input?.sourceName ?? input?.source ?? undefined,
  };
}

export function mapAggregatePlace(input: AggregatePlace): Place | null {
  const latitude = Number(input.latitude ?? input.lat ?? 0);
  const longitude = Number(input.longitude ?? input.lon ?? input.lng ?? 0);

  if (!Number.isFinite(latitude) || !Number.isFinite(longitude) || (latitude === 0 && longitude === 0)) {
    return null;
  }

  return {
    id: String(input.id ?? `${latitude}-${longitude}`),
    title: String(input.title ?? input.name ?? 'Lieu partagé'),
    description: input.description ? String(input.description) : '',
    latitude,
    longitude,
    tags: [],
    sourceName: typeof input.sourceName === 'string' ? input.sourceName : 'Source externe',
  };
}

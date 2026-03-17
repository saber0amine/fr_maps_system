export type AuthResponse = {
  userId: string;
  username: string;
  email: string;
  token: string;
};

export type UserSession = AuthResponse & {
  baseUrl: string;
};

export type TagCollection = {
  id: string;
  name: string;
};

export type Place = {
  id: string;
  title: string;
  description?: string;
  latitude: number;
  longitude: number;
  imageUrl?: string;
  tags: string[];
  isCurrentPosition?: boolean;
  sourceName?: string;
};

export type TokenPermission = {
  resourceType: 'PLACE' | 'COLLECTION' | 'TAG';
  resourceId: string;
  accessType: 'READ' | 'WRITE' | 'ADMIN';
};

export type SharedToken = {
  id: string;
  value: string;
  description?: string;
  createdAt?: string;
  expiresAt?: string;
  revoked?: boolean;
  serverUrl?: string;
};

export type ExternalSource = {
  id?: string;
  name: string;
  serverUrl: string;
  token: string;
};

export type AggregatePlace = Record<string, unknown> & {
  id?: string;
  title?: string;
  name?: string;
  description?: string;
  latitude?: number;
  longitude?: number;
  lat?: number;
  lng?: number;
  lon?: number;
  sourceName?: string;
};

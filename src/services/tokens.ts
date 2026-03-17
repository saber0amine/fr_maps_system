import { SharedToken, TokenPermission } from '@/src/models/types';
import { request } from '@/src/services/api';

export const tokensService = {
  list: (baseUrl: string, token: string) =>
    request<SharedToken[]>(baseUrl, '/api/tokens', { token }),

  create: (
    baseUrl: string,
    token: string,
    payload: { description: string; expiresAt?: string; permissions?: TokenPermission[] }
  ) =>
    request<SharedToken>(baseUrl, '/api/tokens', {
      method: 'POST',
      token,
      body: JSON.stringify(payload),
    }),

  revoke: (baseUrl: string, token: string, id: string) =>
    request<void>(baseUrl, `/api/tokens/${id}`, { method: 'DELETE', token }),
};

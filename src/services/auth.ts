import { AuthResponse } from '@/src/models/types';
import { request } from '@/src/services/api';

export const authService = {
  login: (baseUrl: string, email: string, password: string) =>
    request<AuthResponse>(baseUrl, '/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),

  register: (baseUrl: string, username: string, email: string, password: string) =>
    request<AuthResponse>(baseUrl, '/api/auth/register', {
      method: 'POST',
      body: JSON.stringify({ username, email, password }),
    }),
};

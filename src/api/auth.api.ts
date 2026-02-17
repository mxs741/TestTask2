import { api } from './axios';
import type { LoginRequest, AuthResponse, User } from '@/types/auth.types';

export const authApi = {
  login(credentials: LoginRequest) {
    return api.post<AuthResponse>('/auth/login', credentials);
  },

  getMe() {
    return api.get<User>('/auth/me');
  },

  refresh(refreshToken: string) {
    return api.post<AuthResponse>('/auth/refresh', {
      refreshToken,
      expiresInMins: 30,
    });
  },
};

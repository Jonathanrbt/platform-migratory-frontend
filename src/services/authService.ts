import { api } from './api';
import type { AuthResponse, LoginCredentials, User } from '../types/auth';
import { storage, STORAGE_KEYS } from '../utils/storage';

export const authService = {
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    const data = await api.post<{ user: User; token: string }>('/auth/login', credentials) as unknown as { user: User; token: string };
    if (data && data.token) {
      storage.set(STORAGE_KEYS.TOKEN, data.token);
      storage.set(STORAGE_KEYS.USER, data.user);
    }
    return { status: 'success', data } as AuthResponse;
  },

  register: async (userData: Partial<User & { password: string }>): Promise<AuthResponse> => {
    const data = await api.post<{ user: User; token: string }>('/auth/register', userData) as unknown as { user: User; token: string };
    if (data && data.token) {
      storage.set(STORAGE_KEYS.TOKEN, data.token);
      storage.set(STORAGE_KEYS.USER, data.user);
    }
    return { status: 'success', data } as AuthResponse;
  },

  loginWithGoogle: async (idToken: string): Promise<AuthResponse> => {
    const data = await api.post<{ user: User; token: string }>('/auth/google', { idToken }) as unknown as { user: User; token: string };
    if (data && data.token) {
      storage.set(STORAGE_KEYS.TOKEN, data.token);
      storage.set(STORAGE_KEYS.USER, data.user);
    }
    return { status: 'success', data } as AuthResponse;
  },

  logout: () => {
    storage.remove(STORAGE_KEYS.TOKEN);
    storage.remove(STORAGE_KEYS.USER);
  }
};

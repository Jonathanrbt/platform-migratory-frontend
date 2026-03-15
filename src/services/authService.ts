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

  getGoogleAuthUrl: async (): Promise<{ url: string }> => {
    // Aseguramos withCredentials para enviar/recibir la cookie oauth_state
    const response = await api.get<{ status: string; data: { url: string } }>('/auth/google/url', {
      withCredentials: true
    });
    // El interceptor en api.ts ya devuelve response.data.data si el status es 'success'
    // por lo tanto, `response` ya es el objeto { url: '...' }
    return response as unknown as { url: string };
  },

  getMe: async (): Promise<AuthResponse> => {
    const response = await api.get<{ status: string; data: { user: User } }>('/auth/me') as unknown as { user: User }; // fallback format
    
    // Some interceptors might unwrap .data, so we handle both possibilities safely:
    const user = (response as unknown as { data?: { user: User } }).data?.user || response.user;
    
    if (user) {
      storage.set(STORAGE_KEYS.USER, user);
    }
    
    return { 
      status: 'success', 
      data: { 
        user: user, 
        token: storage.get<string>(STORAGE_KEYS.TOKEN) || '' 
      } 
    } as AuthResponse;
  },

  completeProfile: async (profileData: { documentType: string; documentNumber: string }): Promise<AuthResponse> => {
    const response = await api.patch<{ user: User }>('/auth/complete-profile', profileData) as unknown as { user: User };
    
    // Actualizar el usuario almacenado manteniendo los datos existentes
    const currentUser = storage.get<User>(STORAGE_KEYS.USER);
    if (currentUser) {
      const updatedUser = { ...currentUser, ...response.user };
      storage.set(STORAGE_KEYS.USER, updatedUser);
    }
    
    return { 
      status: 'success', 
      data: { 
        user: response.user, 
        token: storage.get<string>(STORAGE_KEYS.TOKEN) || '' 
      } 
    } as AuthResponse;
  },

  logout: () => {
    storage.remove(STORAGE_KEYS.TOKEN);
    storage.remove(STORAGE_KEYS.USER);
  }
};

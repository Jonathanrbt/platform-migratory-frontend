import axios from 'axios';
import { storage, STORAGE_KEYS } from '../utils/storage';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api/v1';

export const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para añadir el token de autenticación
api.interceptors.request.use((config) => {
  const token = storage.get<string>(STORAGE_KEYS.TOKEN);
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Manejo centralizado de respuestas y errores según el formato del backend
api.interceptors.response.use(
  (response) => {
    // Si la respuesta tiene el formato { status: 'success', data: ... }, devolvemos solo la data interna si existe
    if (response.data && response.data.status === 'success') {
      return response.data.data !== undefined ? response.data.data : response.data;
    }
    // De lo contrario, devolvemos la data de la respuesta de Axios (no el objeto response completo)
    return response.data;
  },
  (error) => {
    const status = error.response?.status;
    const message = error.response?.data?.message || 'Ha ocurrido un error inesperado';
    
    if (status === 401) {
      // Token expirado o inválido
      storage.remove(STORAGE_KEYS.TOKEN);
      storage.remove(STORAGE_KEYS.USER);
      // Forzar recarga para limpiar el estado de la aplicación si es necesario,
      // pero solo si no estamos ya en la página de login para evitar bucles o borrar errores.
      if (typeof window !== 'undefined' && !window.location.pathname.includes('/auth/login')) {
        window.location.href = '/auth/login';
      }
    }

    console.error(`[API Error ${status || 'Unknown'}]:`, message);
    return Promise.reject(error);
  }
);

import { z } from 'zod';
import { api } from './api';
import type { Client, Note, Sexo, EstadoCivil, EntryWay, YesNo } from '../types/client';
import { storage, STORAGE_KEYS } from '../utils/storage';
import type { User } from '../types/auth';

const clientUpdateSchema = z.object({
  // Paso 1: Datos Personales y Contacto
  firstName: z.string().min(2, "El nombre debe tener al menos 2 caracteres").optional(),
  lastName: z.string().min(2, "El apellido debe tener al menos 2 caracteres").optional(),
  documentType: z.string().optional(),
  documentNumber: z.string().optional(),
  fechaNacimiento: z.string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "La fecha debe tener el formato AAAA-MM-DD")
    .optional(),
  nacionalidad: z.string().min(2, "La nacionalidad es requerida").optional(),
  countryOfBirth: z.string().min(2, "El país de nacimiento es requerido").optional(),
  sexo: z.enum(['Masculino', 'Femenino', 'Otro'] as [Sexo, ...Sexo[]]).optional(),
  estadoCivil: z.enum(['Soltero/a', 'Casado/a', 'Divorciado/a', 'Viudo/a', 'Pareja de hecho'] as [EstadoCivil, ...EstadoCivil[]]).optional(),
  phone: z.string().min(7, "El teléfono debe tener al menos 7 caracteres").optional(),
  direccion: z.string().min(5, "La dirección debe tener al menos 5 caracteres").optional(),
  province: z.string().min(2, "La provincia es requerida").optional(),
  municipality: z.string().min(2, "El municipio es requerido").optional(),

  // Paso 2: Situación en España
  entryDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Formato AAAA-MM-DD").optional(),
  entryWay: z.enum(['Aérea', 'Terrestre', 'Marítima'] as [EntryWay, ...EntryWay[]]).optional(),
  stayDuration: z.string().optional(),
  isRegisteredInTownHall: z.enum(['Sí', 'No'] as [YesNo, ...YesNo[]]).optional(),
  townHallRegistrationDate: z.string().optional(),

  // Paso 3: Antecedentes
  hasCriminalRecord: z.enum(['Sí', 'No'] as [YesNo, ...YesNo[]]).optional(),
  criminalRecordCountry: z.string().optional(),
  criminalRecordDate: z.string().optional(),
}).refine((data) => {
  if (data.hasCriminalRecord === 'Sí' && !data.criminalRecordCountry) return false;
  return true;
}, {
  message: "El país de los antecedentes es requerido si seleccionó 'Sí'",
  path: ["criminalRecordCountry"]
});

export interface ClientsResponse {
  clients: Client[];
  total: number;
  page: number;
}

export const clientService = {
  getClients: async (page = 1, limit = 20, search = '', status?: string, type?: string): Promise<ClientsResponse> => {
    const params: Record<string, string | number> = { page, limit };
    if (search) params.search = search;
    if (status) params.status = status;
    if (type) params.type = type;

    // Aceptamos variables adicionales para no perder datos dependiendo del formato del backend
    const data = await api.get<unknown, { clients: Client[], total?: number, results?: number, count?: number }>('/clients', {
      params
    });
    return {
      clients: data.clients || [],
      total: data.total ?? data.results ?? data.count ?? (data.clients?.length || 0),
      page
    };
  },

  getClientById: async (id: string): Promise<Client> => {
    const data = await api.get<unknown, Client & { client?: Client | null; documents?: NonNullable<Client['documents']> }>(`/clients/${id}`);
    const clientData = data.client !== undefined ? data.client : data;
    
    // Si los documentos vienen fuera del objeto client, los fusionamos
    if (clientData && data.documents && (!clientData.documents || clientData.documents.length === 0)) {
      clientData.documents = data.documents;
    }
    
    return clientData as Client;
  },

  getProfile: async (): Promise<Client | null> => {
    const data = await api.get<unknown, Client & { client?: Client | null }>('/clients/profile');
    return data.client !== undefined ? data.client : data;
  },

  createClient: async (clientData: Partial<Client>): Promise<Client> => {
    const data = await api.post<unknown, { client: Client }>('/clients', clientData);
    return data.client;
  },

  updateClient: async (id: string, clientData: Partial<Client>): Promise<Client> => {
    // 1. Validar datos con Zod
    const validation = clientUpdateSchema.safeParse(clientData);
    if (!validation.success) {
      const errorMsg = validation.error.issues.map((e) => e.message).join(", ");
      throw new Error(`Datos inválidos: ${errorMsg}`);
    }

    // 2. Verificar permisos y estado (Reglas de Negocio)
    const currentUser = storage.get<User>(STORAGE_KEYS.USER);
    
    if (currentUser?.role === 'Cliente') {
      if (id !== currentUser.clientId && id !== currentUser.id) {
        throw new Error("No tienes permiso para editar este perfil.");
      }
    }

    try {
      const data = await api.patch<unknown, { client: Client }>(`/clients/${id}`, validation.data);
      return data.client;
    } catch (error: unknown) {
      if (error && typeof error === 'object' && 'response' in error) {
        const axiosError = error as { response?: { status?: number } };
        if (axiosError.response?.status === 403) {
          if (currentUser?.role === 'Cliente') {
            throw new Error("No puedes editar tu perfil ya que se encuentra en revisión o ha sido procesado.");
          }
          throw new Error("No tienes permisos para realizar esta acción.");
        }
      }
      throw error;
    }
  },

  archiveClient: async (id: string): Promise<void> => {
    await api.delete(`/clients/${id}`);
  },

  getNotes: async (clientId: string): Promise<Note[]> => {
    const response = await api.get<unknown, unknown>(`/clients/${clientId}/notes`);
    if (Array.isArray(response)) {
      return response as Note[];
    } else if (typeof response === 'object' && response !== null) {
      if ('data' in response && Array.isArray(response.data)) {
        return response.data as Note[];
      } else if ('notes' in response && Array.isArray(response.notes)) {
        return response.notes as Note[];
      }
    }
    return [];
  },

  createClientNote: async (
    clientId: string,
    payload: {
      note: string;
      category?: 'Revisión' | 'Entrevista' | 'Alerta' | 'General';
      priority?: 'High' | 'Medium' | 'Low';
      status?: 'Pending' | 'Resolved';
    }
  ): Promise<Note> => {
    const { note, category, priority, status } = payload;
    // Send only the allowed properties in the strict body
    return await api.post<unknown, Note>(`/clients/${clientId}/notes`, { note, category, priority, status });
  },

  getClientProgress: async (id: string): Promise<{ formProgress: number; docsProgress: number; totalProgress: number }> => {
    const data = await api.get<unknown, { formProgress: number; docsProgress: number; totalProgress: number }>(`/clients/${id}/progress`);
    return data;
  },

  submitApplication: async (id: string): Promise<{ status: string; message: string }> => {
    const data = await api.post<unknown, { status: string; message: string }>(`/clients/${id}/submit`);
    return data;
  },

  updateNoteStatus: async (
    clientId: string,
    noteId: string,
    status: 'Pending' | 'Resolved'
  ): Promise<{ status: string; message: string }> => {
    const data = await api.patch<unknown, { status: string; message: string }>(`/clients/${clientId}/notes/${noteId}/status`, { status });
    return data;
  }
};

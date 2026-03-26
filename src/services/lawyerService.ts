import { api } from './api';
import { storage, STORAGE_KEYS } from '../utils/storage';
import type { DashboardData } from '../types/dashboard';
import type { FamilyResponse, ReviewStatus, DocumentSummary } from '../types/lawyer';

export const lawyerService = {
  getDashboard: async (): Promise<DashboardData> => {
    // The api interceptor returns response.data.data if status is success,
    // or response.data otherwise. Our openapi indicates it returns { success: true, data: { ... } }
    // So if the interceptor extracts data.data, it will return DashboardData directly.
    const response = await api.get<unknown, DashboardData | { success: boolean; data: DashboardData }>('/lawyer/dashboard');

    // Handle both intercepted and raw formats defensively
    if (response && typeof response === 'object' && 'success' in response && 'data' in response) {
      return (response as { data: DashboardData }).data;
    }
    return response as DashboardData;
  },

  getDocumentStream: async (documentId: string): Promise<Blob> => {
    const token = storage.get<string>(STORAGE_KEYS.TOKEN);
    const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api/v1';
    
    const response = await fetch(`${API_URL}/lawyer/clients/documents/${documentId}/view`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Error loading document: ${response.status} ${errorText}`);
    }

    return await response.blob();
  },

  getFamilyMembers: async (clientId: string): Promise<FamilyResponse> => {
    const response = await api.get<unknown, FamilyResponse>(`/lawyer/clients/${clientId}/family`);
    return response;
  },

  getClientDocuments: async (clientId: string): Promise<{ status: string; results: number; data: { documents: DocumentSummary[] } }> => {
    const response = await api.get<unknown, { status: string; results: number; data: { documents: DocumentSummary[] } }>(`/lawyer/clients/${clientId}/documents`);
    return response;
  },

  updateReviewStatus: async (clientId: string, status: ReviewStatus, note?: string): Promise<{ status: string; message: string }> => {
    const response = await api.patch<unknown, { status: string; message: string }>(`/lawyer/clients/${clientId}/review`, { status, note });
    return response;
  },

  updateAlertStatus: async (alertId: string, status: 'PENDIENTE' | 'REALIZADO'): Promise<{ success: boolean }> => {
    const response = await api.patch<unknown, { success: boolean }>(`/lawyer/dashboard/alerts/${alertId}/status`, { status });
    return response;
  }
};
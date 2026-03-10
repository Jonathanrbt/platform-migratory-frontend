import { api } from './api';
import type { DashboardData } from '../types/dashboard';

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
  }
};
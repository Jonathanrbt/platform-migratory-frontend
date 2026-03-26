export interface DashboardMetrics {
  totalPendingReview: number;
  inProcess: number;
  requiresCorrection: number;
}

export interface RecentClient {
  id: string;
  name: string;
  status: string;
  lastModified: string;
}

export interface DashboardAlert {
  id: string;
  clientId: string;
  name: string;
  message: string;
  date: string;
  type: 'NUEVA_SOLICITUD' | 'SUBSANACION';
}

export interface DashboardData {
  metrics: DashboardMetrics;
  quickActions: {
    recentClients: RecentClient[];
  };
  alerts: DashboardAlert[];
}

export interface DashboardResponse {
  success: boolean;
  data: DashboardData;
}
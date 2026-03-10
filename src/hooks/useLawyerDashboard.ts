import { useQuery } from '@tanstack/react-query';
import { lawyerService } from '../services/lawyerService';
import type { DashboardData } from '../types/dashboard';

export const useLawyerDashboard = () => {
  return useQuery<DashboardData, Error>({
    queryKey: ['lawyerDashboard'],
    queryFn: lawyerService.getDashboard,
    refetchInterval: 60000, // Refetch every minute for alerts
  });
};
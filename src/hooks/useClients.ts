import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { clientService } from '../services/clientService';
import type { Client } from '../types/client';

export const useClients = (page = 1, limit = 20, search = '') => {
  return useQuery({
    queryKey: ['clients', { page, limit, search }],
    queryFn: () => clientService.getClients(page, limit, search),
  });
};

export const useClient = (id: string) => {
  return useQuery({
    queryKey: ['client', id],
    queryFn: () => clientService.getClientById(id),
    enabled: !!id,
    retry: false, // Don't retry on 404
  });
};

export const useClientProfile = () => {
  return useQuery({
    queryKey: ['client', 'profile'],
    queryFn: () => clientService.getProfile(),
  });
};

export const useCreateClient = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (clientData: Partial<Client>) => clientService.createClient(clientData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['clients'] });
    },
  });
};

export const useUpdateClient = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<Client> }) => 
      clientService.updateClient(id, data),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['clients'] });
      queryClient.invalidateQueries({ queryKey: ['client', data.id] });
      queryClient.invalidateQueries({ queryKey: ['client', 'profile'] });
      queryClient.invalidateQueries({ queryKey: ['client', data.id, 'progress'] });
    },
  });
};

export const useClientProgress = (id?: string) => {
  return useQuery({
    queryKey: ['client', id, 'progress'],
    queryFn: () => clientService.getClientProgress(id!),
    enabled: !!id,
  });
};

export const useSubmitApplication = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => clientService.submitApplication(id),
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: ['client', id] });
      queryClient.invalidateQueries({ queryKey: ['client', 'profile'] });
      queryClient.invalidateQueries({ queryKey: ['client', id, 'progress'] });
    },
  });
};

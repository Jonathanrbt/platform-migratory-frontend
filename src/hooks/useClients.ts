import { useQuery, useMutation, useQueryClient, useQueries } from '@tanstack/react-query';
import { clientService } from '../services/clientService';
import { documentService, type DocumentType } from '../services/documentService';
import type { Client } from '../types/client';

export const useClients = (page = 1, limit = 20, search = '', status?: string, type?: string) => {
  return useQuery({
    queryKey: ['clients', { page, limit, search, status, type }],
    queryFn: () => clientService.getClients(page, limit, search, status, type),
  });
};

export const useClientStats = (search = '', type = '') => {
  const getStat = (status?: string) => ({
    queryKey: ['clients-stat', status || 'all', search, type],
    queryFn: () => clientService.getClients(1, 1, search, status, type),
    staleTime: 1000 * 60 * 5, // 5 minutes cache
  });

  const results = useQueries({
    queries: [
      getStat(), // Todos
      getStat('En proceso'),
      getStat('Requiere subsanación'),
      getStat('Aprobado')
    ]
  });

  return {
    total: results[0].data?.total || 0,
    enProceso: results[1].data?.total || 0,
    requiereSubsanacion: results[2].data?.total || 0,
    aprobados: results[3].data?.total || 0,
    isLoading: results.some(r => r.isLoading)
  };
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
    queryFn: async () => {
      const progress = await clientService.getClientProgress(id!);
      try {
        const docStatuses = await documentService.getDocumentStatus();
        
        const mandatoryDocs: DocumentType[] = [
          'PASAPORTE',
          'ANTECEDENTES_PENALES',
          'CERTIFICADO_EMPADRONAMIENTO',
          'PRUEBA_RESIDENCIA',
        ];
        
        let validDocsCount = 0;
        mandatoryDocs.forEach(doc => {
          if (docStatuses[doc] && docStatuses[doc] !== 'REJECTED' && docStatuses[doc] !== 'MISSING') {
            validDocsCount++;
          }
        });
        
        // Cada documento obligatorio representa el 12.5% del total (para llegar al 50%)
        const calculatedDocsProgress = (validDocsCount / mandatoryDocs.length) * 50;
        
        return {
          ...progress,
          docsProgress: calculatedDocsProgress,
          totalProgress: progress.formProgress + calculatedDocsProgress,
        };
      } catch (error) {
        console.error('Error fetching document status for progress calculation', error);
        return progress;
      }
    },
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

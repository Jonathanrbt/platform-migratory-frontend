import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { clientService } from '../services/clientService';

export const useClientNotes = (clientId?: string) => {
  return useQuery({
    queryKey: ['clientNotes', clientId],
    queryFn: () => clientService.getNotes(clientId!),
    enabled: !!clientId,
    refetchInterval: 60000, // Refetch every minute for new notes
  });
};

export const useUpdateClientNoteStatus = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ clientId, noteId, status }: { clientId: string; noteId: string; status: 'Pending' | 'Resolved' }) =>
      clientService.updateNoteStatus(clientId, noteId, status),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['clientNotes', variables.clientId] });
      queryClient.invalidateQueries({ queryKey: ['client', 'profile'] });
    },
  });
};

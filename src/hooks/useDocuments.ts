import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { documentService } from '../services/documentService';
import type { DocumentType, UploadDocumentResponse } from '../services/documentService';
import { isAxiosError } from 'axios';

export const useDocumentStatus = () => {
  return useQuery({
    queryKey: ['documents-status'],
    queryFn: documentService.getDocumentStatus,
    staleTime: 1000 * 60 * 5, // 5 minutos
  });
};

interface UseUploadDocumentProps {
  onSuccess?: (data: UploadDocumentResponse) => void;
  onPartialSuccess?: (message: string) => void;
  onError?: (error: string) => void;
}

const getHumanReadableErrorMessage = (status: number, backendMessage?: string): string => {
  if (backendMessage) return backendMessage;
  
  switch (status) {
    case 400:
      return 'El formato del documento no es válido o el archivo está dañado. Asegúrate de subir un archivo PDF válido y legible.';
    case 422:
      return 'El documento requiere revisión manual por posibles anomalías de seguridad o calidad.';
    case 429:
      return 'Nuestros servidores están saturados en este momento. Por favor, espera un minuto y vuelve a intentar.';
    case 500:
      return 'Error interno del servicio de IA. Por favor, contacta a soporte técnico.';
    case 502:
      return 'Hubo un problema procesando los datos de tu documento. Por favor, vuelve a subir el archivo PDF.';
    case 503:
      return 'El servicio de validación está temporalmente fuera de servicio. Inténtalo más tarde.';
    default:
      return 'Ha ocurrido un error al procesar el documento.';
  }
};

export const useUploadDocument = ({ onSuccess, onPartialSuccess, onError }: UseUploadDocumentProps = {}) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ file, documentType }: { file: File; documentType: DocumentType }) =>
      documentService.uploadDocument(file, documentType),
    onSuccess: (data) => {
      // Invalidate the GET query here
      queryClient.invalidateQueries({ queryKey: ['documents-status'] });
      queryClient.invalidateQueries({ queryKey: ['client'] });
      
      const responseData = data as unknown as { status?: string; error?: { message?: string } };
      if (responseData?.status === 'error' || responseData?.status === 'fail') {
        if (onPartialSuccess) {
          onPartialSuccess(responseData?.error?.message || 'Advertencia en la validación del documento.');
        }
      } else {
        if (onSuccess) onSuccess(data);
      }
    },
    onError: (error) => {
      let isWarning = false;
      let errorMessage = 'Ha ocurrido un error al subir el documento.';
      
      if (isAxiosError(error) && error.response) {
        const status = error.response.status;
        const backendMessage = error.response.data?.error?.message;
        
        errorMessage = getHumanReadableErrorMessage(status, backendMessage);
        
        if (status === 422) {
          isWarning = true;
        }
      }
      
      if (isWarning && onPartialSuccess) {
        onPartialSuccess(errorMessage);
      } else if (onError) {
        onError(errorMessage);
      }
    },
  });
};

interface UseUpdateDocumentProps {
  onSuccess?: (data: UploadDocumentResponse) => void;
  onPartialSuccess?: (message: string) => void;
  onError?: (error: string) => void;
}

export const useUpdateDocument = ({ onSuccess, onPartialSuccess, onError }: UseUpdateDocumentProps = {}) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ file, documentType }: { file: File; documentType: DocumentType }) =>
      documentService.updateDocument(file, documentType),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['documents-status'] });
      queryClient.invalidateQueries({ queryKey: ['client'] });

      const responseData = data as unknown as { status?: string; error?: { message?: string } };
      if (responseData?.status === 'error' || responseData?.status === 'fail') {
        if (onPartialSuccess) {
          onPartialSuccess(responseData?.error?.message || 'Advertencia en la validación del documento.');
        }
      } else {
        if (onSuccess) onSuccess(data);
      }
    },
    onError: (error) => {
      let isWarning = false;
      let errorMessage = 'Ha ocurrido un error al actualizar el documento.';
      
      if (isAxiosError(error) && error.response) {
        const status = error.response.status;
        const backendMessage = error.response.data?.error?.message;
        
        errorMessage = getHumanReadableErrorMessage(status, backendMessage);
        
        if (status === 422) {
          isWarning = true;
        }
      }
      
      if (isWarning && onPartialSuccess) {
        onPartialSuccess(errorMessage);
      } else if (onError) {
        onError(errorMessage);
      }
    },
  });
};

interface UseDeleteDocumentProps {
  onSuccess?: () => void;
  onError?: (error: string) => void;
}

export const useDeleteDocument = ({ onSuccess, onError }: UseDeleteDocumentProps = {}) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (documentType: DocumentType) => documentService.deleteDocument(documentType),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['documents-status'] });
      queryClient.invalidateQueries({ queryKey: ['client'] });
      if (onSuccess) onSuccess();
    },
    onError: (error) => {
      let errorMessage = 'Ha ocurrido un error al eliminar el documento. Inténtalo de nuevo.';
      if (isAxiosError(error) && error.response) {
        errorMessage = error.response.data?.error?.message || errorMessage;
      }
      if (onError) onError(errorMessage);
    },
  });
};

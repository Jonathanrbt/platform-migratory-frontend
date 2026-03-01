import { api } from './api';

export type DocumentType = 
  | 'PASAPORTE'
  | 'ANTECEDENTES_PENALES'
  | 'CERTIFICADO_EMPADRONAMIENTO'
  | 'PRUEBA_RESIDENCIA'
  | 'OTROS';

export interface UploadDocumentResponse {
  id: string;
  userId: string;
  type: DocumentType;
  driveFileId: string;
  status: 'VERIFIED' | 'MANUAL_REVIEW' | 'REJECTED';
  confidence: number;
  issues?: string;
}

export type DocumentValidationStatus = 'VERIFIED' | 'MANUAL_REVIEW' | 'REJECTED' | 'MISSING';

export type DocumentStatusDictionary = Record<DocumentType, DocumentValidationStatus>;

export const documentService = {
  getDocumentStatus: async (): Promise<DocumentStatusDictionary> => {
    // The api interceptor extracts the `data` payload if `{ status: 'success', data: ... }`
    return await api.get<unknown, DocumentStatusDictionary>('/documents/status');
  },

  uploadDocument: async (file: File, documentType: DocumentType): Promise<UploadDocumentResponse> => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('documentType', documentType);

    // Assuming api.ts interceptor extracts the `data` from `{ status: 'success', data: ... }`
    const response = await api.post<UploadDocumentResponse>('/documents/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    
    return response as unknown as UploadDocumentResponse;
  },

  updateDocument: async (file: File, documentType: DocumentType): Promise<UploadDocumentResponse> => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('documentType', documentType);

    const response = await api.put<UploadDocumentResponse>('/documents/update', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    
    return response as unknown as UploadDocumentResponse;
  },

  deleteDocument: async (documentType: DocumentType): Promise<void> => {
    await api.delete(`/documents/${documentType}`);
  }
};

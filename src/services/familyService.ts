import { api } from './api';
import type { User } from '../types/auth';

export interface FamilyNucleus {
  id: string;
  name: string;
  adminId: string;
  driveFolderId: string;
  createdAt: string;
  updatedAt: string;
}

export interface UserSearchResponse {
  id: string;
  fullName: string;
  email: string;
  document: {
    type: string;
    number: string;
  };
}

export interface CreateFamilyPayload {
  name: string;
  adminId: string;
  members: string[];
}

export interface FamilyMemberStatus {
  id: string;
  fullName: string;
  email: string;
  documentNumber: string;
  role: 'ADMIN' | 'MEMBER';
  status: {
    formRegistered: boolean;
    documentsUploaded: boolean;
    documentProgress?: {
      uploadedCount: number;
      totalRequired: number;
      message: string;
      isComplete: boolean;
    };
    clientStatus: string;
  };
}

export interface FamilyDetailsData {
  hasFamily: boolean;
  family: {
    familyId: string;
    familyName: string;
    isAdmin: boolean;
    createdAt: string;
    members: FamilyMemberStatus[];
  } | null;
}

export const familyService = {
  createFamily: async (payload: CreateFamilyPayload): Promise<FamilyNucleus> => {
    return await api.post('/families', payload);
  },

  addMember: async (documentNumber: string): Promise<User> => {
    return (await api.post<User>('/families/members', { documentNumber })) as unknown as User;
  },

  removeMember: async (memberId: string): Promise<void> => {
    await api.delete(`/families/members/${memberId}`);
  },

  getFamilyDetails: async (): Promise<FamilyDetailsData> => {
    return (await api.get<FamilyDetailsData>('/families/me')) as unknown as FamilyDetailsData;
  },

  searchUserByDocument: async (documentNumber: string): Promise<UserSearchResponse> => {
    return (await api.get<UserSearchResponse>(`/families/candidates/${documentNumber}`)) as unknown as UserSearchResponse;
  }
};

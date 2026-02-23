export type UserRole = 'Cliente' | 'Abogado' | 'admin';

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  clientId?: string; // ID of the associated client record if applicable
  avatar?: string;
  documentType?: string;
  documentNumber?: string;
  familyId?: string | null;
  documentsUploaded?: boolean;
}

export interface AuthResponse {
  status: 'success' | 'fail';
  data: {
    user: User;
    token: string;
  };
}

export interface LoginCredentials {
  email: string;
  password?: string;
}

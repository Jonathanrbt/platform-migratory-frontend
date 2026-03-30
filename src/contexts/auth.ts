import { createContext } from 'react';
import type { User, LoginCredentials } from '../types/auth';

export interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (credentials: LoginCredentials) => Promise<User>;
  loginWithToken: (token: string) => Promise<User>;
  registerUser: (userData: Partial<User & { password: string }>) => Promise<User>;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

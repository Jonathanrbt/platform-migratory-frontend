import React, { createContext, useState, useEffect, useCallback } from 'react';
import type { User, LoginCredentials } from '../types/auth';
import { authService } from '../services/authService';
import { storage, STORAGE_KEYS } from '../utils/storage';

export interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (credentials: LoginCredentials) => Promise<User>;
  loginWithGoogle: (idToken: string) => Promise<User>;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const logout = useCallback(() => {
    authService.logout();
    setUser(null);
  }, []);

  useEffect(() => {
    const initAuth = () => {
      const storedUser = storage.get<User>(STORAGE_KEYS.USER);
      const token = storage.get<string>(STORAGE_KEYS.TOKEN);

      if (storedUser && token) {
        setUser(storedUser);
      } else if (token || storedUser) {
        // Inconsistent state, clean up
        logout();
      }
      setIsLoading(false);
    };

    initAuth();
  }, [logout]);

  const login = async (credentials: LoginCredentials): Promise<User> => {
    setIsLoading(true);
    try {
      const response = await authService.login(credentials);
      setUser(response.data.user);
      return response.data.user;
    } catch (error) {
      console.error('Login failed', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const loginWithGoogle = async (idToken: string): Promise<User> => {
    setIsLoading(true);
    try {
      const response = await authService.loginWithGoogle(idToken);
      setUser(response.data.user);
      return response.data.user;
    } catch (error) {
      console.error('Google login failed', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        loginWithGoogle,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

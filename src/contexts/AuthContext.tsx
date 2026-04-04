import React, { useState, useEffect, useCallback } from 'react';
import type { User, LoginCredentials } from '../types/auth';
import { authService } from '../services/authService';
import { storage, STORAGE_KEYS } from '../utils/storage';
import { AuthContext } from './auth';

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const logout = useCallback(() => {
    authService.logout();
    setUser(null);
  }, []);

  useEffect(() => {
    const initAuth = async () => {
      const storedUser = storage.get<User>(STORAGE_KEYS.USER);
      const token = storage.get<string>(STORAGE_KEYS.TOKEN);

      if (token) {
        if (storedUser) {
          setUser(storedUser);
        }
        try {
          const response = await authService.getMe();
          setUser(response.data.user);
        } catch (error) {
          console.error('Session expired or invalid token', error);
          logout();
        }
      } else if (storedUser) {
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

  const loginWithToken = async (token: string): Promise<User> => {
    setIsLoading(true);
    try {
      storage.set(STORAGE_KEYS.TOKEN, token);
      const response = await authService.getMe();
      setUser(response.data.user);
      return response.data.user;
    } catch (error) {
      storage.remove(STORAGE_KEYS.TOKEN);
      console.error('Login with token failed', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const registerUser = async (userData: Partial<User & { password: string }>): Promise<User> => {
    setIsLoading(true);
    try {
      const response = await authService.register(userData);
      // Registration now requires email verification, so we don't set the user/session yet.
      // The RegisterPage will redirect to /verify-email.
      return response.data.user;
    } catch (error) {
      console.error('Registration failed', error);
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
        loginWithToken,
        registerUser,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

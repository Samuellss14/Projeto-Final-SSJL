// src/hooks/useAuth.tsx
'use client';

import { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import { Usuario, LoginDTO, RegisterDTO } from '@/types';
import { authService } from '@/services/authService';

interface AuthContextData {
  user: Usuario | null;
  isAuthenticated: boolean;
  login: (dados: LoginDTO) => Promise<void>;
  register: (dados: RegisterDTO) => Promise<void>;
  logout: () => Promise<void>;
  isLoading: boolean;
  error: string | null;
}

const AuthContext = createContext<AuthContextData>({} as AuthContextData);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<Usuario | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Carregar usuário do localStorage ao iniciar
  useEffect(() => {
    const storedUser = localStorage.getItem('ssjl_user');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (e) {
        console.error('Erro ao carregar usuário salvo', e);
        localStorage.removeItem('ssjl_user');
      }
    }
  }, []);

  const saveUser = (userData: Usuario) => {
    setUser(userData);
    localStorage.setItem('ssjl_user', JSON.stringify(userData));
    setError(null);
  };

  const login = useCallback(async (dados: LoginDTO) => {
    setIsLoading(true);
    setError(null);
    try {
      const userData = await authService.login(dados);
      saveUser(userData);
    } catch (err: any) {
      const errorMessage = err.message || 'Erro ao fazer login';
      setError(errorMessage);
      console.error("Erro no login:", err);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const register = useCallback(async (dados: RegisterDTO) => {
    setIsLoading(true);
    setError(null);
    try {
      const userData = await authService.register(dados);
      saveUser(userData);
    } catch (err: any) {
      const errorMessage = err.message || 'Erro ao fazer cadastro';
      setError(errorMessage);
      console.error("Erro no cadastro:", err);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const logout = useCallback(async () => {
    setIsLoading(true);
    try {
      await authService.logout();
      setUser(null);
      localStorage.removeItem('ssjl_user');
      setError(null);
    } catch (err) {
      console.error("Erro ao fazer logout:", err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, register, logout, isLoading, error }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
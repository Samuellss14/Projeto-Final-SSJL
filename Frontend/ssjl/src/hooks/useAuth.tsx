// src/hooks/useAuth.tsx
'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Usuario, LoginDTO, RegisterDTO } from '@/types';
import { authService } from '@/services/api';

interface AuthContextData {
  user: Usuario | null;
  isAuthenticated: boolean;
  login: (dados: LoginDTO) => Promise<void>;
  register: (dados: RegisterDTO) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextData>({} as AuthContextData);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<Usuario | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Carregar usuário do localStorage ao iniciar
  useEffect(() => {
    const storedUser = localStorage.getItem('ssjl_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const saveUser = (userData: Usuario) => {
    setUser(userData);
    localStorage.setItem('ssjl_user', JSON.stringify(userData));
  };

  const login = async (dados: LoginDTO) => {
    setIsLoading(true);
    try {
      const userData = await authService.login(dados);
      saveUser(userData);
    } catch (error) {
      console.error("Erro no login:", error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (dados: RegisterDTO) => {
    setIsLoading(true);
    try {
      // O backend deve retornar o usuário criado. Já logamos ele direto.
      const userData = await authService.register(dados);
      saveUser(userData);
    } catch (error) {
      console.error("Erro no cadastro:", error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('ssjl_user');
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, register, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { LoginCredentials, RegisterData, User } from '@/types/auth';
import { authService } from '@/services/authService';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (credentials: LoginCredentials) => Promise<void>;
  register: (data: RegisterData) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Recuperar usuário ao carregar a página
  useEffect(() => {
    const storedUser = localStorage.getItem('user_session');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const login = async (credentials: LoginCredentials) => {
    setIsLoading(true);
    try {
      const data = await authService.login(credentials);
      // ATENÇÃO: Verifique como o backend retorna o usuário. 
      // Estou assumindo que 'data' é o objeto do usuário ou contém ele.
      const userToStore = data; 
      
      setUser(userToStore);
      localStorage.setItem('user_session', JSON.stringify(userToStore));
    } catch (error) {
      console.error("Erro no login", error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (data: RegisterData) => {
    setIsLoading(true);
    try {
      await authService.register(data);
      // Opcional: Já logar o usuário após cadastro ou pedir login
      await login({ email: data.email, senha: data.senha });
    } catch (error) {
      console.error("Erro no cadastro", error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user_session');
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      isAuthenticated: !!user, 
      login, 
      register, 
      logout,
      isLoading 
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
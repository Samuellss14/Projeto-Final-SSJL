import { api } from '@/lib/api';
import { LoginCredentials, RegisterData } from '@/types/auth';

export const authService = {
  login: async (credentials: LoginCredentials) => {
    try {
      const response = await api.post('/usuario/auth', credentials);
      // Armazenar token se o backend retornar
      if (response.data.token) {
        localStorage.setItem('ssjl_token', response.data.token);
      }
      return response.data.user || response.data;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Erro ao fazer login');
    }
  },

  register: async (data: RegisterData) => {
    try {
      const response = await api.post('/usuario/register', data);
      // Armazenar token se o backend retornar após registro
      if (response.data.token) {
        localStorage.setItem('ssjl_token', response.data.token);
      }
      return response.data.user || response.data;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Erro ao fazer cadastro');
    }
  },

  logout: async () => {
    try {
      // Notificar o backend do logout se necessário
      await api.post('/usuario/logout', {});
    } catch (error) {
      console.error('Erro ao fazer logout no servidor', error);
    } finally {
      localStorage.removeItem('ssjl_token');
    }
  },

  getCurrentUser: async () => {
    try {
      const response = await api.get('/usuario/me');
      return response.data;
    } catch (error) {
      throw new Error('Erro ao buscar usuário atual');
    }
  }
};
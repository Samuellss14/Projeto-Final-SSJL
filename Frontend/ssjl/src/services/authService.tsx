import { api } from '@/lib/api';
import { LoginCredentials, RegisterData } from '@/types/auth';

export const authService = {
  login: async (credentials: LoginCredentials) => {
    // O endpoint é /usuario/auth/
    const response = await api.post('/usuario/auth/', credentials);
    return response.data;
  },

  register: async (data: RegisterData) => {
    // O endpoint é /usuario/register/
    const response = await api.post('/usuario/register/', data);
    return response.data;
  }
};
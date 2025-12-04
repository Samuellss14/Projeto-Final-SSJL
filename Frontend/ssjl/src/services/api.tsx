// src/services/api.ts
import axios from 'axios';
import { LoginDTO, RegisterDTO, Usuario } from '@/types';

const api = axios.create({
  baseURL: 'http://localhost:8080',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const authService = {
  // Login: Envia credenciais e recebe o usuário
  login: async (dados: LoginDTO): Promise<Usuario> => {
    const response = await api.post('/usuario/auth/', dados);
    return response.data;
  },

  // Cadastro: Envia dados e recebe o usuário criado (para auto-login)
  register: async (dados: RegisterDTO): Promise<Usuario> => {
    const response = await api.post('/usuario/register/', dados);
    return response.data;
  }
};
export interface LoginCredentials {
  email: string;
  senha: string;
}

export interface RegisterData {
  nome: string;
  dataNascimento: string; // Formato YYYY-MM-DD
  telefone: string;
  email: string;
  senha: string;
}

export interface User {
  id?: number;
  nome: string;
  email: string;
  // Adicione outros campos que o backend retorna no login
}

export interface AuthResponse {
  user: User;
  token?: string; // Caso seu backend retorne token
}
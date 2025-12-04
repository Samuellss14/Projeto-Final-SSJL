// src/types/index.ts

export interface Usuario {
  id?: number;
  nome: string;
  email: string;
  // Adicione outros campos se o backend retornar
}

export interface LoginDTO {
  email: string;
  senha: string;
}

export interface RegisterDTO {
  nome: string;
  dataNascimento: string; // YYYY-MM-DD
  telefone: string;
  email: string;
  senha: string;
}
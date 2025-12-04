// src/components/AuthModal.tsx
'use client';

import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { X, User, Mail, Lock, Phone, Calendar } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AuthModal({ isOpen, onClose }: AuthModalProps) {
  const { login, register, isLoading } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    senha: '',
    telefone: '',
    dataNascimento: ''
  });

  if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    try {
      if (isLogin) {
        await login({ email: formData.email, senha: formData.senha });
      } else {
        await register(formData);
      }
      onClose(); // Fecha o modal se deu tudo certo
    } catch (err) {
      setErrorMsg('Falha na operação. Verifique seus dados ou a conexão com o servidor.');
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center p-4 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl overflow-hidden animate-scaleIn relative">
        
        {/* Header com gradiente */}
        <div className="bg-gradient-to-r from-[#3a5a52] to-[#5c8d82] p-6 text-center text-white relative">
          <button onClick={onClose} className="absolute top-4 right-4 hover:bg-white/20 p-1 rounded-full transition">
            <X size={20} />
          </button>
          <h2 className="text-2xl font-bold mb-1">{isLogin ? 'Bem-vindo de volta!' : 'Criar Conta'}</h2>
          <p className="text-white/80 text-sm">{isLogin ? 'Acesse para salvar o planeta' : 'Junte-se à nossa missão'}</p>
        </div>

        <div className="p-8">
          {errorMsg && (
            <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg mb-4 border border-red-100">
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Campos exclusivos de Cadastro */}
            {!isLogin && (
              <>
                <div className="relative">
                  <User className="absolute left-3 top-3 text-gray-400" size={18} />
                  <input
                    name="nome"
                    placeholder="Nome Completo"
                    required
                    className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#3a5a52] focus:border-transparent outline-none transition"
                    onChange={handleChange}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="relative">
                    <Calendar className="absolute left-3 top-3 text-gray-400" size={18} />
                    <input
                      name="dataNascimento"
                      type="date"
                      required
                      className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#3a5a52] outline-none"
                      onChange={handleChange}
                    />
                  </div>
                  <div className="relative">
                    <Phone className="absolute left-3 top-3 text-gray-400" size={18} />
                    <input
                      name="telefone"
                      placeholder="Telefone"
                      required
                      className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#3a5a52] outline-none"
                      onChange={handleChange}
                    />
                  </div>
                </div>
              </>
            )}

            {/* Campos Comuns */}
            <div className="relative">
              <Mail className="absolute left-3 top-3 text-gray-400" size={18} />
              <input
                name="email"
                type="email"
                placeholder="seu@email.com"
                required
                className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#3a5a52] outline-none transition"
                onChange={handleChange}
              />
            </div>
            
            <div className="relative">
              <Lock className="absolute left-3 top-3 text-gray-400" size={18} />
              <input
                name="senha"
                type="password"
                placeholder="Sua senha"
                required
                className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#3a5a52] outline-none transition"
                onChange={handleChange}
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-[#3a5a52] hover:bg-[#2d4540] text-white font-bold py-3 rounded-lg transition-all transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed shadow-lg"
            >
              {isLoading ? 'Processando...' : (isLogin ? 'Entrar' : 'Cadastrar')}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-gray-600 text-sm">
              {isLogin ? 'Não tem conta?' : 'Já possui conta?'}
              <button
                onClick={() => { setIsLogin(!isLogin); setErrorMsg(''); }}
                className="ml-2 text-[#3a5a52] font-bold hover:underline"
              >
                {isLogin ? 'Crie agora' : 'Faça login'}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
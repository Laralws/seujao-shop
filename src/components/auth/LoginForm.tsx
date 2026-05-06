'use client';

import React, { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/common/Button';
import { Input } from '@/components/common/Input';
import { Mail, Lock } from 'lucide-react';
import Link from 'next/link';

export const LoginForm: React.FC = () => {
  const [email, setEmail] = useState('user@example.com');
  const [password, setPassword] = useState('user123');
  const [error, setError] = useState('');
  const { login, isLoading } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    try {
      await login(email, password);
      router.push('/dashboard');
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Erro ao fazer login'
      );
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <h2 className="text-3xl font-bold text-white mb-8">Bem-vindo de volta</h2>

      {error && (
        <div className="p-4 bg-red-500 bg-opacity-20 border border-red-500 rounded-lg text-red-400 text-sm">
          {error}
        </div>
      )}

      <Input
        label="Email"
        type="email"
        placeholder="seu@email.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        icon={<Mail size={18} className="text-elite-gold" />}
        required
      />

      <Input
        label="Senha"
        type="password"
        placeholder="••••••••"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        icon={<Lock size={18} className="text-elite-gold" />}
        required
      />

      <Button
        type="submit"
        variant="primary"
        size="lg"
        loading={isLoading}
        className="w-full"
      >
        Entrar
      </Button>

      <p className="text-center text-sm text-gray-400">
        Não tem conta?{' '}
        <Link href="/registro" className="text-elite-gold hover:underline">
          Tornar-se membro
        </Link>
      </p>

      <div className="pt-4 border-t border-elite-gold border-opacity-20 text-xs text-gray-500 text-center">
        <p className="mb-2">Demo: user@example.com / user123</p>
        <p>Demo Admin: admin@elitemental.com / admin123</p>
      </div>
    </form>
  );
};

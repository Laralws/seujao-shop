'use client';

import { create } from 'zustand';
import { User } from '@/types';
import { mockCurrentUser, mockAdminUser } from '@/data/mockData';

interface AuthState {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  setUser: (user: User | null) => void;
  initializeAuth: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isLoading: false,

  login: async (email: string, password: string) => {
    set({ isLoading: true });
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));

      if (email === 'admin@elitemental.com' && password === 'admin123') {
        set({ user: mockAdminUser, isLoading: false });
        localStorage.setItem('user', JSON.stringify(mockAdminUser));
      } else if (email === 'user@example.com' && password === 'user123') {
        set({ user: mockCurrentUser, isLoading: false });
        localStorage.setItem('user', JSON.stringify(mockCurrentUser));
      } else {
        throw new Error('Email ou senha inválidos');
      }
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },

  register: async (name: string, email: string, password: string) => {
    set({ isLoading: true });
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));

      const newUser: User = {
        id: Date.now().toString(),
        name,
        email,
        role: 'user',
        coursesCompleted: 0,
        totalProgress: 0,
        joinedAt: new Date().toISOString().split('T')[0],
      };

      set({ user: newUser, isLoading: false });
      localStorage.setItem('user', JSON.stringify(newUser));
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },

  logout: () => {
    set({ user: null });
    localStorage.removeItem('user');
  },

  setUser: (user: User | null) => {
    set({ user });
    if (user) {
      localStorage.setItem('user', JSON.stringify(user));
    } else {
      localStorage.removeItem('user');
    }
  },

  initializeAuth: () => {
    if (typeof window !== 'undefined') {
      const storedUser = localStorage.getItem('user');
      if (storedUser) {
        try {
          set({ user: JSON.parse(storedUser) });
        } catch {
          localStorage.removeItem('user');
        }
      }
    }
  },
}));

'use client';

import React from 'react';
import { useAuth } from '@/hooks/useAuth';
import { Bell, Settings } from 'lucide-react';
import { motion } from 'framer-motion';

export const TopBar: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="bg-gradient-dark border-b border-elite-gold border-opacity-30 px-6 py-4 flex items-center justify-between sticky top-0 z-20">
      <div>
        <h2 className="text-xl font-semibold text-white">Bem-vindo de volta!</h2>
        <p className="text-sm text-elite-gold text-opacity-60">
          {new Date().toLocaleDateString('pt-BR', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })}
        </p>
      </div>

      <div className="flex items-center gap-4">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="p-2 text-elite-gold hover:bg-elite-gray-light rounded-lg transition-colors"
        >
          <Bell size={20} />
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="p-2 text-elite-gold hover:bg-elite-gray-light rounded-lg transition-colors"
        >
          <Settings size={20} />
        </motion.button>
        {user?.avatar && (
          <img
            src={user.avatar}
            alt={user.name}
            className="w-10 h-10 rounded-full border-2 border-elite-gold"
          />
        )}
      </div>
    </div>
  );
};

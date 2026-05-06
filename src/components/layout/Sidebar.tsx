'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  Home,
  BookOpen,
  FileText,
  User,
  HelpCircle,
  LogOut,
  BarChart3,
  Users,
  Upload,
  Menu,
  X,
} from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { useState } from 'react';

interface NavItem {
  label: string;
  href: string;
  icon: React.ReactNode;
  adminOnly?: boolean;
}

export const Sidebar: React.FC = () => {
  const { user, logout, isAdmin } = useAuth();
  const pathname = usePathname();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const navItems: NavItem[] = [
    { label: 'Início', href: '/dashboard', icon: <Home size={20} /> },
    { label: 'Meus Cursos', href: '/dashboard/cursos', icon: <BookOpen size={20} /> },
    { label: 'Materiais', href: '/dashboard/materiais', icon: <FileText size={20} /> },
    { label: 'Minha Conta', href: '/dashboard/conta', icon: <User size={20} /> },
    { label: 'Suporte', href: '/dashboard/suporte', icon: <HelpCircle size={20} /> },
    ...(isAdmin
      ? [
          {
            label: 'Dashboard Admin',
            href: '/dashboard/admin/dashboard',
            icon: <BarChart3 size={20} />,
            adminOnly: true,
          },
          {
            label: 'Membros',
            href: '/dashboard/admin/membros',
            icon: <Users size={20} />,
            adminOnly: true,
          },
          {
            label: 'Aulas',
            href: '/dashboard/admin/aulas',
            icon: <Upload size={20} />,
            adminOnly: true,
          },
        ]
      : []),
  ];

  const handleLogout = () => {
    logout();
    window.location.href = '/login';
  };

  const sidebarContent = (
    <div className="flex flex-col h-screen bg-gradient-dark border-r border-elite-gold border-opacity-30 fixed left-0 top-0 w-64 z-30 md:relative md:z-auto">
      <div className="p-6 border-b border-elite-gold border-opacity-30">
        <h1 className="text-2xl font-bold bg-gold-gradient bg-clip-text text-transparent">
          ELITE
        </h1>
        <p className="text-xs text-elite-gold text-opacity-60 mt-1">
          Mental Platform
        </p>
      </div>

      <nav className="flex-1 overflow-y-auto p-4 space-y-2">
        {navItems.map((item, index) => {
          const isActive = pathname === item.href;
          return (
            <motion.div
              key={item.href}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Link href={item.href}>
                <div
                  className={`
                    flex items-center gap-3 px-4 py-3 rounded-lg
                    transition-all duration-300 cursor-pointer
                    ${
                      isActive
                        ? 'bg-gold-gradient text-elite-dark font-semibold'
                        : 'text-elite-gold hover:bg-elite-gray-light'
                    }
                  `}
                >
                  {item.icon}
                  <span className="text-sm">{item.label}</span>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </nav>

      <div className="p-4 border-t border-elite-gold border-opacity-30 space-y-3">
        {user && (
          <>
            <div className="text-center">
              <p className="text-sm font-semibold text-white">{user.name}</p>
              <p className="text-xs text-elite-gold text-opacity-60">
                {isAdmin ? 'Administrador' : 'Membro'}
              </p>
            </div>
            <button
              onClick={handleLogout}
              className="w-full flex items-center justify-center gap-2 px-4 py-2
                bg-elite-gray-light text-elite-gold border border-elite-gold
                rounded-lg hover:bg-elite-gray-lighter transition-colors"
            >
              <LogOut size={18} />
              <span className="text-sm">Sair</span>
            </button>
          </>
        )}
      </div>
    </div>
  );

  return (
    <>
      <div className="hidden md:block">{sidebarContent}</div>

      <button
        onClick={() => setIsMobileOpen(!isMobileOpen)}
        className="md:hidden fixed top-4 left-4 z-40 p-2 bg-elite-gray-light border border-elite-gold rounded-lg text-elite-gold"
      >
        {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {isMobileOpen && (
        <div className="md:hidden fixed inset-0 z-20 bg-black bg-opacity-50">
          <div className="w-64">{sidebarContent}</div>
        </div>
      )}
    </>
  );
};

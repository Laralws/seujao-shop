import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom';

// Páginas Públicas
import Home from './pages/Home';
import Categoria from './pages/Categoria';
import Busca from './pages/Busca';
import Login from './pages/Login';
import Checkout from './pages/Checkout'; // <--- 1. Importe a nova página de Checkout

// Páginas Admin
import AdminLayout from './pages/admin/AdminLayout';
import Estoque from './pages/admin/Estoque';
import Vendas from './pages/admin/Vendas';
import Pagamentos from './pages/admin/Pagamentos';
import CadastrarProduto from './pages/admin/CadastrarProduto'; // <--- Certifique-se de importar o cadastro

// Componentes Globais
import Navbar from './components/Navbar';
import CartDrawer from './components/CartDrawer';
import Footer from './components/Footer';

export default function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <BrowserRouter>
      <Routes>
        
        {/* --- GRUPO 1: CLIENTE (COM NAVBAR E FOOTER) --- */}
        <Route element={
          <div className="min-h-screen bg-slate-50 flex flex-col font-sans antialiased">
            <Navbar onOpenCart={() => setIsCartOpen(true)} />
            <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
            <main className="flex-1">
              <Outlet />
            </main>
            <Footer />
          </div>
        }>
          <Route path="/" element={<Home />} />
          <Route path="/busca" element={<Busca />} />
          <Route path="/login" element={<Login />} />
          <Route path="/categoria/:nome" element={<Categoria />} />
          
          {/* 2. ROTA DE CHECKOUT: Onde o cliente preenche os dados de entrega */}
          <Route path="/checkout" element={<Checkout />} />
        </Route>

        {/* --- GRUPO 2: ADMIN (ESTRUTURA DE PAINEL LATERAL) --- */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={
            <div className="space-y-6">
              <div>
                <h1 className="text-3xl font-black text-blue-900 uppercase italic">
                  Dashboard <span className="text-orange-500">Seu Jão</span>
                </h1>
                <p className="text-slate-500 mt-1 font-bold uppercase tracking-widest text-xs">
                  Visão geral do sistema de gestão
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
                  <span className="text-slate-400 font-black text-[10px] uppercase tracking-[0.2em]">Vendas Hoje</span>
                  <p className="text-3xl font-black text-blue-900 mt-2">R$ 1.250,00</p>
                </div>
                <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
                  <span className="text-slate-400 font-black text-[10px] uppercase tracking-[0.2em]">Itens no Estoque</span>
                  <p className="text-3xl font-black text-blue-900 mt-2">1,240</p>
                </div>
                <div className="bg-white p-8 rounded-3xl border border-orange-100 shadow-sm bg-orange-50/30">
                  <span className="text-orange-600 font-black text-[10px] uppercase tracking-[0.2em]">Novos Pedidos</span>
                  <p className="text-3xl font-black text-orange-500 mt-2">12</p>
                </div>
              </div>
            </div>
          } />
          
          <Route path="cadastrar" element={<CadastrarProduto />} />
          <Route path="estoque" element={<Estoque />} />
          <Route path="vendas" element={<Vendas />} />
          <Route path="pagamentos" element={<Pagamentos />} />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}
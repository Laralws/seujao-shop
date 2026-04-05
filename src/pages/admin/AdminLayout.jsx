import React from 'react';
import { Link, useNavigate, Outlet, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Package, 
  TrendingUp, 
  CreditCard, 
  LogOut, 
  Home as HomeIcon
} from 'lucide-react';
import { useStore } from '../../store/useStore';

export default function AdminLayout() {
  const logout = useStore((state) => state.logout);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const menuItems = [
    { label: 'Visão Geral', icon: <LayoutDashboard size={20} />, path: '/admin' },
    { label: 'Estoque (Entrada/Saída)', icon: <Package size={20} />, path: '/admin/estoque' },
    { label: 'Vendas Totais', icon: <TrendingUp size={20} />, path: '/admin/vendas' },
    { label: 'Fluxo Financeiro', icon: <CreditCard size={20} />, path: '/admin/pagamentos' },
  ];

  return (
    <div className="flex min-h-screen bg-slate-100 font-sans antialiased">
      
      {/* SIDEBAR LATERAL FIXA */}
      <aside className="w-72 bg-blue-900 text-white flex flex-col sticky top-0 h-screen shadow-2xl z-50">
        <div className="p-8 border-b border-white/5">
          <Link to="/" className="group">
            <h1 className="text-2xl font-black italic tracking-tighter uppercase leading-none">
              SEU JÃO<span className="text-orange-500">.</span>
            </h1>
            <span className="text-[10px] font-black tracking-[0.3em] text-blue-300 uppercase mt-1 block">
              Painel de Controle
            </span>
          </Link>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-2">
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-4 p-4 rounded-2xl transition-all font-bold text-sm group ${
                location.pathname === item.path 
                ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/20' 
                : 'hover:bg-white/10 text-blue-100/70 hover:text-white'
              }`}
            >
              <span className={`${location.pathname === item.path ? 'text-white' : 'text-orange-500 group-hover:scale-110 transition-transform'}`}>
                {item.icon}
              </span>
              {item.label}
            </Link>
          ))}
        </nav>

        {/* RODAPÉ DA SIDEBAR */}
        <div className="p-4 space-y-2 border-t border-white/5">
          <Link 
            to="/" 
            className="flex items-center gap-4 p-4 rounded-2xl text-blue-300 hover:text-white hover:bg-white/5 transition-all font-bold text-sm"
          >
            <HomeIcon size={20} />
            Voltar para a Loja
          </Link>
          
          <button 
            onClick={handleLogout}
            className="flex items-center gap-4 w-full p-4 rounded-2xl text-red-400 hover:bg-red-500/10 transition-all font-bold text-sm"
          >
            <LogOut size={20} />
            Encerrar Sessão
          </button>
        </div>
      </aside>

      {/* CONTEÚDO PRINCIPAL (ONDE O ESTOQUE VAI APARECER) */}
      <main className="flex-1 p-10 bg-slate-50">
        <div className="max-w-6xl mx-auto">
            <Outlet /> {/* CRUCIAL: Aqui é onde o estoque e as outras telas de admin entram! */}
        </div>
      </main>
    </div>
  );
}
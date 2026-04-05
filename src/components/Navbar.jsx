import React, { useState, useRef, useEffect } from 'react';
import { Search, ShoppingBag, User, MapPin, Heart, ChevronDown, X, Loader2, LogOut } from 'lucide-react';
import { useStore } from '../store/useStore';
import { Link, useNavigate } from 'react-router-dom';

export default function Navbar({ onOpenCart }) {
  // --- DADOS DA STORE ---
  const carrinho = useStore((state) => state.carrinho);
  const user = useStore((state) => state.user); 
  const logout = useStore((state) => state.logout); 
  
  const totalItens = carrinho.reduce((acc, item) => acc + item.quantidade, 0);
  const navigate = useNavigate();

  // --- ESTADOS LOCAIS ---
  const [termoBusca, setTermoBusca] = useState('');
  const [isEditingCep, setIsEditingCep] = useState(false);
  const [cepDigitado, setCepDigitado] = useState('');
  const [localizacao, setLocalizacao] = useState('Parnamirim, RN');
  const [loading, setLoading] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isEditingCep && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isEditingCep]);

  const aoBuscar = (e) => {
    e.preventDefault();
    if (termoBusca.trim()) {
      navigate(`/busca?q=${termoBusca}`);
    }
  };

  const buscarCep = async (valor) => {
    const cepLimpo = valor.replace(/\D/g, "");
    if (cepLimpo.length !== 8) return;
    setLoading(true);
    try {
      const response = await fetch(`https://viacep.com.br/ws/${cepLimpo}/json/`);
      const data = await response.json();
      if (data.erro) {
        alert("CEP não encontrado!");
        setCepDigitado('');
      } else {
        setLocalizacao(`${data.localidade}, ${data.uf}`);
        setIsEditingCep(false);
      }
    } catch (error) {
      alert("Erro ao buscar CEP.");
    } finally {
      setLoading(false);
    }
  };

  const handleCepChange = (e) => {
    let value = e.target.value.replace(/\D/g, "");
    if (value.length <= 8) {
      const formatted = value.replace(/^(\d{5})(\d)/, "$1-$2");
      setCepDigitado(formatted);
      if (value.length === 8) buscarCep(value);
    }
  };

  const categorias = [
    { label: "Utilidades", path: "Utilidades & Casa" },
    { label: "Ferramentas", path: "Ferramentas & Construção" },
    { label: "Tecnologia", path: "Papelaria & Tech" },
    { label: "Móveis", path: "Móveis" },
  ];

  return (
    <header className="w-full bg-blue-900 text-white sticky top-0 z-[100] font-sans shadow-xl">
      <div className="max-w-7xl mx-auto px-4">
        <div className="h-24 flex items-center gap-8">
          
          {/* LOGO */}
          <Link to="/" className="flex items-center gap-1 shrink-0 group">
            <span className="text-3xl font-black tracking-tighter uppercase italic">
              SEU JÃO<span className="text-orange-500">.</span>
            </span>
          </Link>

          {/* CEP INLINE */}
          <div className="hidden lg:flex items-center gap-2 min-w-[200px] h-12 px-3 rounded-xl hover:bg-white/5 transition-all">
            <MapPin size={22} className={`${loading ? 'text-orange-500 animate-pulse' : 'text-blue-200'} shrink-0`} />
            <div className="flex flex-col leading-tight w-full">
              <span className="text-[11px] font-bold opacity-70 uppercase tracking-tighter">Enviar para</span>
              {isEditingCep ? (
                <div className="flex items-center gap-2 animate-in slide-in-from-left-1 duration-200">
                  <input
                    ref={inputRef}
                    type="text"
                    value={cepDigitado}
                    onChange={handleCepChange}
                    placeholder="00000-000"
                    className="bg-transparent border-b-2 border-orange-500 text-sm font-black italic outline-none w-24 text-white placeholder:text-blue-300/50"
                  />
                  {loading && <Loader2 size={16} className="animate-spin text-orange-500" />}
                </div>
              ) : (
                <button onClick={() => setIsEditingCep(true)} className="flex items-center gap-1 text-sm font-black italic hover:text-orange-400 transition-colors text-left group">
                  <span className="truncate">{localizacao}</span>
                  <ChevronDown size={14} className="opacity-50 group-hover:translate-y-0.5 transition-transform" />
                </button>
              )}
            </div>
          </div>

          {/* BARRA DE BUSCA */}
          <form onSubmit={aoBuscar} className="flex-1 flex items-center bg-white rounded-full overflow-hidden h-12 border-2 border-transparent focus-within:border-orange-500 transition-all">
            <input 
              type="text" 
              value={termoBusca}
              onChange={(e) => setTermoBusca(e.target.value)}
              placeholder="O que você procura hoje?" 
              className="flex-1 px-6 text-slate-700 text-sm outline-none font-medium"
            />
            <button type="submit" className="pr-5 text-blue-900 hover:text-orange-500 transition-colors">
              <Search size={22} strokeWidth={2.5} />
            </button>
          </form>

          {/* USUÁRIO / LOGIN (ÁREA CORRIGIDA) */}
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-3">
              <Link 
                to={user ? (user.role === 'admin' ? "/admin/estoque" : "/") : "/login"} 
                className="flex items-center gap-3 group cursor-pointer hover:opacity-80 transition-opacity"
              >
                <div className="bg-white/10 p-2.5 rounded-full group-hover:bg-orange-500 transition-all duration-300">
                  <User size={24} />
                </div>
                <div className="flex flex-col leading-tight text-left">
                  <span className="text-[11px] opacity-70">
                    {user ? `Olá, ${user.nome.split(' ')[0]}` : 'Boas vindas :)'}
                  </span>
                  <span className="text-xs font-black uppercase tracking-wider">
                    {user?.role === 'admin' ? 'Gerenciar Loja' : user ? 'Minha Conta' : 'Entre ou Cadastre-se'}
                  </span>
                </div>
              </Link>
              
              {user && (
                <button 
                  onClick={() => { logout(); navigate('/'); }}
                  className="ml-2 p-2 text-blue-300 hover:text-orange-500 transition-colors"
                  title="Sair"
                >
                  <LogOut size={18} />
                </button>
              )}
            </div>

            {/* FAVORITOS E CARRINHO */}
            <div className="flex items-center gap-5 border-l border-white/10 pl-8">
              <button className="hover:text-orange-500 transition-colors">
                <Heart size={28} strokeWidth={1.5} />
              </button>
              <button onClick={onOpenCart} className="relative hover:text-orange-500 transition-colors">
                <ShoppingBag size={28} strokeWidth={1.5} />
                {totalItens > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 bg-orange-500 text-white w-5 h-5 rounded-full text-[10px] font-black flex items-center justify-center border-2 border-blue-900">
                    {totalItens}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* MENU DE CATEGORIAS */}
        <div className="h-12 border-t border-white/5 flex items-center justify-center">
          <nav className="flex items-center justify-center gap-10 text-[10px] font-black uppercase tracking-[0.15em] text-blue-100/70">
            {categorias.map((cat) => (
              <Link key={cat.label} to={`/categoria/${cat.path}`} className="hover:text-white transition-colors">
                {cat.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
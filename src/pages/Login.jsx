import React, { useState } from 'react';
import { useStore } from '../store/useStore';
import { useNavigate } from 'react-router-dom';
import { Lock, Mail, Eye, EyeOff } from 'lucide-react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [showPass, setShowPass] = useState(false);
  const login = useStore((state) => state.login);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    const sucesso = login(email, senha);
    if (sucesso) {
      navigate('/'); // Volta para a home logado
    } else {
      alert('E-mail ou senha incorretos!');
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-[#f7f7f7] px-6">
      <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl p-10 border border-slate-100">
        <div className="text-center mb-10">

          <p className="text-slate-400 text-xs font-bold uppercase mt-2 tracking-widest">
            Acesse sua conta no Seu Jão
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-black uppercase text-slate-500 ml-1">E-mail</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={20} />
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full h-14 bg-slate-50 border-2 border-slate-100 rounded-2xl pl-12 pr-4 outline-none focus:border-orange-500 focus:bg-white transition-all font-bold text-slate-700"
                placeholder="seu@email.com"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-black uppercase text-slate-500 ml-1">Senha</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={20} />
              <input 
                type={showPass ? "text" : "password"} 
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                className="w-full h-14 bg-slate-50 border-2 border-slate-100 rounded-2xl pl-12 pr-12 outline-none focus:border-orange-500 focus:bg-white transition-all font-bold text-slate-700"
                placeholder="••••••••"
                required
              />
              <button 
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-300 hover:text-orange-500"
              >
                {showPass ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          <button 
            type="submit"
            className="w-full bg-blue-900 text-white h-14 rounded-2xl font-black uppercase tracking-widest hover:bg-orange-500 transition-all shadow-lg shadow-blue-900/20 active:scale-95"
          >
            Entrar na conta
          </button>
        </form>

        {/* Dica para você testar (Remover depois) */}
        <div className="mt-8 p-4 bg-orange-50 rounded-2xl border border-orange-100">
          <p className="text-[10px] font-black text-orange-800 uppercase mb-2 text-center">Usuários para teste:</p>
          <div className="text-[10px] text-orange-700 space-y-1 font-mono">
            <p>Admin: admin@seujao.com / admin123</p>
            <p>Cliente: cliente@gmail.com / 123456</p>
          </div>
        </div>
      </div>
    </div>
  );
}
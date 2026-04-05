import React, { useState } from 'react';
import { useStore } from '../../store/useStore';
import { Save, PackagePlus, DollarSign, LayoutGrid, Box } from 'lucide-react';

export default function CadastrarProduto() {
  const adicionarProduto = useStore((state) => state.adicionarProduto);
  const [sucesso, setSucesso] = useState(false);

  const [form, setForm] = useState({
    nome: '',
    preco: '',
    estoque: '',
    categoria: 'Utilidades & Casa',
    imagem: 'https://images.unsplash.com/photo-1590794056226-79ef3a8147e1?q=80&w=500&auto=format&fit=crop'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Injeta na Store (que já configuramos para gerar o log no histórico)
    adicionarProduto({
      ...form,
      preco: parseFloat(form.preco),
      estoque: parseInt(form.estoque)
    });

    setSucesso(true);
    setForm({ nome: '', preco: '', estoque: '', categoria: 'Utilidades & Casa', imagem: form.imagem });
    setTimeout(() => setSucesso(false), 3000);
  };

  return (
    <div className="max-w-2xl mx-auto animate-in slide-in-from-bottom-4 duration-500">
      <div className="mb-8">
        <h2 className="text-3xl font-black text-blue-900 uppercase italic">Novo <span className="text-orange-500">Produto</span></h2>
        <p className="text-slate-500 font-bold uppercase tracking-widest text-xs mt-1">Abasteça o inventário do Seu Jão</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-slate-100 space-y-6">
        <div className="space-y-2">
          <label className="text-[10px] font-black uppercase text-slate-400 ml-2">Nome do Item</label>
          <div className="relative">
            <Box className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={20} />
            <input 
              required
              value={form.nome}
              onChange={e => setForm({...form, nome: e.target.value})}
              className="w-full pl-12 pr-4 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-orange-500 font-bold text-slate-700 outline-none transition-all"
              placeholder="Ex: Jogo de Panelas Inox"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase text-slate-400 ml-2">Preço de Venda</label>
            <div className="relative">
              <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={20} />
              <input 
                required type="number" step="0.01"
                value={form.preco}
                onChange={e => setForm({...form, preco: e.target.value})}
                className="w-full pl-12 pr-4 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-orange-500 font-bold text-slate-700 outline-none transition-all"
                placeholder="0.00"
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase text-slate-400 ml-2">Qtd Inicial</label>
            <input 
              required type="number"
              value={form.estoque}
              onChange={e => setForm({...form, estoque: e.target.value})}
              className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-orange-500 font-bold text-slate-700 outline-none transition-all"
              placeholder="0"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-[10px] font-black uppercase text-slate-400 ml-2">Categoria</label>
          <div className="relative">
            <LayoutGrid className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={20} />
            <select 
              value={form.categoria}
              onChange={e => setForm({...form, categoria: e.target.value})}
              className="w-full pl-12 pr-4 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-orange-500 font-bold text-slate-700 outline-none appearance-none cursor-pointer"
            >
              <option>Utilidades & Casa</option>
              <option>Papelaria & Tech</option>
              <option>Ferramentas & Construção</option>
              <option>Móveis</option>
            </select>
          </div>
        </div>

        <button 
          type="submit"
          className="w-full bg-blue-900 hover:bg-orange-500 text-white py-5 rounded-2xl font-black uppercase tracking-widest transition-all flex items-center justify-center gap-3 shadow-lg shadow-blue-900/10 active:scale-95"
        >
          <Save size={22} />
          Cadastrar no Sistema
        </button>

        {sucesso && (
          <div className="text-center p-4 bg-green-50 rounded-2xl border border-green-100 animate-bounce">
            <p className="text-green-600 font-black uppercase text-[10px]">Item adicionado com sucesso!</p>
          </div>
        )}
      </form>
    </div>
  );
}
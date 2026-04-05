import React, { useState } from 'react';
import { useStore } from '../../store/useStore';
import { Plus, Minus, Trash2, PackagePlus, AlertTriangle } from 'lucide-react';

export default function Estoque() {
  const { produtos, atualizarEstoque, removerProduto, adicionarProduto } = useStore();
  
  // Estado simples para um novo produto (apenas para teste rápido)
  const [novoItem, setNovoItem] = useState({ nome: '', preco: '', estoque: '', categoria: 'Geral' });

  const handleAdd = (e) => {
    e.preventDefault();
    if (!novoItem.nome || !novoItem.preco) return;
    adicionarProduto({
      ...novoItem,
      preco: parseFloat(novoItem.preco),
      estoque: parseInt(novoItem.estoque),
      imagem: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=500&auto=format&fit=crop"
    });
    setNovoItem({ nome: '', preco: '', estoque: '', categoria: 'Geral' });
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-12">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Cabeçalho */}
        <div className="flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-black text-blue-900 uppercase tracking-tighter italic">Gestão de Inventário</h1>
            <p className="text-slate-500 font-bold">Controle de entrada e saída de produtos.</p>
          </div>
          <div className="bg-orange-500 text-white px-6 py-3 rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg shadow-orange-500/20">
            {produtos.length} Produtos Total
          </div>
        </div>

        {/* Formulário Rápido de Adição */}
        <form onSubmit={handleAdd} className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-slate-100 flex flex-wrap gap-4 items-end">
          <div className="flex-1 min-w-[200px] space-y-1">
            <label className="text-[10px] font-black uppercase text-slate-400 ml-2">Nome do Produto</label>
            <input 
              type="text" 
              value={novoItem.nome}
              onChange={e => setNovoItem({...novoItem, nome: e.target.value})}
              className="w-full bg-slate-50 border-none rounded-xl p-3 focus:ring-2 focus:ring-orange-500 transition-all" 
              placeholder="Ex: Cafeteira Elétrica"
            />
          </div>
          <div className="w-32 space-y-1">
            <label className="text-[10px] font-black uppercase text-slate-400 ml-2">Preço (R$)</label>
            <input 
              type="number" 
              value={novoItem.preco}
              onChange={e => setNovoItem({...novoItem, preco: e.target.value})}
              className="w-full bg-slate-50 border-none rounded-xl p-3 focus:ring-2 focus:ring-orange-500 transition-all"
            />
          </div>
          <div className="w-24 space-y-1">
            <label className="text-[10px] font-black uppercase text-slate-400 ml-2">Qtd</label>
            <input 
              type="number" 
              value={novoItem.estoque}
              onChange={e => setNovoItem({...novoItem, estoque: e.target.value})}
              className="w-full bg-slate-50 border-none rounded-xl p-3 focus:ring-2 focus:ring-orange-500 transition-all"
            />
          </div>
          <button type="submit" className="bg-blue-900 text-white p-3.5 rounded-xl hover:bg-blue-800 transition-all">
            <PackagePlus size={20} />
          </button>
        </form>

        {/* Tabela de Produtos */}
        <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="p-6 text-[10px] font-black uppercase text-slate-400">Produto</th>
                <th className="p-6 text-[10px] font-black uppercase text-slate-400">Categoria</th>
                <th className="p-6 text-[10px] font-black uppercase text-slate-400 text-center">Estoque</th>
                <th className="p-6 text-[10px] font-black uppercase text-slate-400 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {produtos.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="p-6">
                    <div className="flex items-center gap-4">
                      <img src={p.imagem} className="w-12 h-12 rounded-xl object-cover" alt="" />
                      <div>
                        <p className="font-bold text-blue-900">{p.nome}</p>
                        <p className="text-xs text-orange-500 font-black">R$ {p.preco.toFixed(2)}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-6 text-xs font-bold text-slate-500 uppercase tracking-widest">{p.categoria}</td>
                  <td className="p-6">
                    <div className="flex items-center justify-center gap-3">
                      <button 
                        onClick={() => atualizarEstoque(p.id, p.estoque - 1)}
                        className="w-8 h-8 flex items-center justify-center rounded-lg bg-slate-100 text-slate-600 hover:bg-red-100 hover:text-red-600 transition-all"
                      >
                        <Minus size={14} />
                      </button>
                      <span className={`font-black text-lg w-8 text-center ${p.estoque < 3 ? 'text-red-500' : 'text-blue-900'}`}>
                        {p.estoque}
                      </span>
                      <button 
                        onClick={() => atualizarEstoque(p.id, p.estoque + 1)}
                        className="w-8 h-8 flex items-center justify-center rounded-lg bg-slate-100 text-slate-600 hover:bg-green-100 hover:text-green-600 transition-all"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                    {p.estoque < 3 && (
                      <p className="text-[8px] text-red-500 font-black uppercase text-center mt-1 flex items-center justify-center gap-1">
                        <AlertTriangle size={8} /> Repor estoque
                      </p>
                    )}
                  </td>
                  <td className="p-6 text-right">
                    <button 
                      onClick={() => removerProduto(p.id)}
                      className="p-3 text-slate-300 hover:text-red-600 transition-colors"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
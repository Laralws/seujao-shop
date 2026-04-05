import React from 'react';
import { X, Trash2, ChevronRight, ShoppingBag } from 'lucide-react';
import { useStore } from '../store/useStore';
import { useNavigate } from 'react-router-dom'; // <--- Importante para o redirecionamento

export default function CartDrawer({ isOpen, onClose }) {
  const navigate = useNavigate(); // Hook para navegação
  const { carrinho, removerDoCarrinho, limparCarrinho } = useStore();
  
  const totalPedido = carrinho.reduce((acc, item) => acc + (item.preco * item.quantidade), 0);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] overflow-hidden">
      {/* Overlay escuro ao fundo */}
      <div className="absolute inset-0 bg-blue-900/40 backdrop-blur-sm" onClick={onClose} />
      
      <div className="absolute inset-y-0 right-0 max-w-full flex">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col">
          
          {/* HEADER DO CARRINHO */}
          <div className="bg-blue-900 p-6 flex items-center justify-between text-white">
            <div className="flex items-center gap-3">
              <ShoppingBag className="text-orange-500" />
              <h2 className="text-xl font-black uppercase italic tracking-tighter">Seu Carrinho</h2>
            </div>
            <button onClick={onClose} className="hover:rotate-90 transition-transform p-2">
              <X size={24} />
            </button>
          </div>

          {/* LISTA DE ITENS */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {carrinho.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-slate-300">
                <ShoppingBag size={64} strokeWidth={1} />
                <p className="font-black uppercase text-xs mt-4 tracking-widest">Carrinho Vazio</p>
              </div>
            ) : (
              carrinho.map((item) => (
                <div key={item.id} className="bg-slate-50 p-4 rounded-3xl flex items-center gap-4 border border-slate-100 group">
                  <img src={item.imagem} alt={item.nome} className="w-20 h-20 rounded-2xl object-cover shadow-sm" />
                  <div className="flex-1">
                    <h3 className="text-sm font-black text-blue-900 uppercase leading-tight">{item.nome}</h3>
                    <p className="text-orange-500 font-black text-base">R$ {item.preco.toFixed(2)}</p>
                    <p className="text-[10px] font-bold text-slate-400 uppercase">QTD: {item.quantidade}</p>
                  </div>
                  <button 
                    onClick={() => removerDoCarrinho(item.id)}
                    className="p-2 text-slate-300 hover:text-red-500 transition-colors"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              ))
            )}
          </div>

          {/* RODAPÉ E BOTÃO DE PAGAR */}
          {carrinho.length > 0 && (
            <div className="p-8 border-t border-slate-100 space-y-6">
              <div className="flex justify-between items-end">
                <span className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Total do pedido</span>
                <span className="text-4xl font-black text-blue-900 italic">
                  <span className="text-sm align-top mr-1">R$</span>
                  {totalPedido.toFixed(2)}
                </span>
              </div>

              {/* BOTÃO MUDADO: De WhatsApp para PAGAR */}
              <button 
                onClick={() => {
                  onClose(); // Fecha o drawer primeiro
                  navigate('/checkout'); // Redireciona para a página de etapas
                }}
                className="w-full bg-orange-500 text-white h-16 rounded-3xl font-black uppercase tracking-widest flex items-center justify-center gap-3 shadow-xl shadow-orange-500/20 hover:bg-orange-600 active:scale-95 transition-all group"
              >
                PAGAR
                <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>

              <button 
                onClick={limparCarrinho}
                className="w-full text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] hover:text-red-500 transition-colors"
              >
                Esvaziar Carrinho
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
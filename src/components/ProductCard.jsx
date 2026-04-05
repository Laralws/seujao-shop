import React from 'react';
import { ShoppingCart, Star } from 'lucide-react';
import { useStore } from '../store/useStore';

export default function ProductCard({ produto }) {
  const adicionarAoCarrinho = useStore((state) => state.adicionarAoCarrinho);

  return (
    <div className="bg-white group p-4 rounded-xl border border-slate-100 hover:shadow-xl transition-all flex flex-col h-full">
      {/* Imagem */}
      <div className="aspect-square mb-4 overflow-hidden rounded-lg">
        <img src={produto.imagem} alt={produto.nome} className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform" />
      </div>

      {/* Estrelas */}
      <div className="flex gap-0.5 mb-2 text-slate-200">
        {[1,2,3,4,5].map(i => <Star key={i} size={12} fill={i <= 4 ? "#fbbf24" : "currentColor"} className={i <= 4 ? "text-amber-400" : ""} />)}
        <span className="text-[10px] text-slate-400 font-bold ml-1">(0)</span>
      </div>

      {/* Info */}
      <h3 className="text-slate-700 text-xs font-bold leading-snug mb-1 line-clamp-3 h-12 uppercase">
        {produto.nome}
      </h3>
      <p className="text-[9px] text-slate-400 font-bold mb-1 italic uppercase">Ref: {produto.id}</p>
      <p className="text-[10px] text-slate-500 font-black mb-4 uppercase">{produto.categoria}</p>

      {/* Preços */}
      <div className="mt-auto space-y-0.5 mb-4">
        <span className="text-[10px] text-slate-400 line-through">De R$ {(produto.preco * 1.2).toFixed(2)} por</span>
        <div className="text-[#2ccb5d] font-black text-lg leading-none">
          R$ {produto.preco.toFixed(2).replace('.', ',')}
        </div>
        <div className="text-[#2ccb5d] text-[11px] font-black italic">à vista no PIX</div>
        <div className="text-[9px] text-slate-500 font-medium">
          ou R$ {produto.preco.toFixed(2)} <br/> em 10 x de R$ {(produto.preco / 10).toFixed(2)} sem juros
        </div>
      </div>

      {/* Botão Magalu/Amazon Estilo */}
      <button 
        onClick={() => adicionarAoCarrinho(produto)}
        className="w-full bg-[#2ccb5d] hover:bg-[#24a94d] text-white py-3 rounded-lg font-black text-[11px] uppercase flex items-center justify-center gap-2 transition-colors shadow-md shadow-green-500/10"
      >
        <ShoppingCart size={16} /> Comprar
      </button>
    </div>
  );
}
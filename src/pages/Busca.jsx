import React from 'react';
import { useLocation } from 'react-router-dom';
import { useStore } from '../store/useStore';
import ProductCard from '../components/ProductCard';

export default function Busca() {
  const produtos = useStore((state) => state.produtos);
  const { search } = useLocation();
  
  // Extrai o termo "q" da URL. Ex: se a URL for /busca?q=martelo, query será "martelo"
  const query = new URLSearchParams(search).get('q') || '';

  // LÓGICA DE BUSCA: Filtra por nome ou categoria (ignorando maiúsculas/minúsculas)
  const resultados = produtos.filter(p => 
    p.nome.toLowerCase().includes(query.toLowerCase()) ||
    p.categoria.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#f7f7f7] py-12">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Cabeçalho da Busca */}
        <div className="mb-10">
          <h1 className="text-3xl font-black text-slate-800 uppercase italic tracking-tighter">
            Resultados para <span className="text-orange-500">"{query}"</span>
          </h1>
          <p className="text-slate-500 font-bold text-sm mt-1 uppercase tracking-widest">
            Encontramos {resultados.length} produto(s)
          </p>
        </div>
        
        {/* Grid de Resultados */}
        {resultados.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {resultados.map(p => (
              <ProductCard key={p.id} produto={p} />
            ))}
          </div>
        ) : (
          /* Estado Vazio (Caso não ache nada) */
          <div className="flex flex-col items-center justify-center py-24 bg-white rounded-3xl shadow-sm border-2 border-dashed border-slate-100">
            <div className="text-slate-200 mb-4">
               <svg size={64} fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-20 h-20">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
               </svg>
            </div>
            <p className="text-slate-400 font-black uppercase tracking-widest text-center px-4">
              Poxa, o Seu Jão ainda não tem esse item no estoque. <br/>
              <span className="text-blue-900">Tente buscar por "Cadeira", "Mesa" ou "Cuscuzeira".</span>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
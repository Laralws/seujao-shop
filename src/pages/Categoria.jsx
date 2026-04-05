import React from 'react';
import { useParams } from 'react-router-dom';
import { useStore } from '../store/useStore';
import ProductCard from '../components/ProductCard';

export default function Categoria() {
  const { nome } = useParams(); // Pega o nome da categoria da URL
  const produtos = useStore((state) => state.produtos);

  // Filtra todos os produtos que pertencem a essa categoria
  const produtosFiltrados = produtos.filter(p => 
    p.categoria.toLowerCase().includes(nome.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#f7f7f7] py-12">
      <div className="max-w-7xl mx-auto px-6">
        <h1 className="text-3xl font-black text-slate-800 mb-8 uppercase italic border-l-4 border-orange-500 pl-4">
          {nome}
        </h1>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {produtosFiltrados.length > 0 ? (
            produtosFiltrados.map(p => (
              <ProductCard key={p.id} produto={p} />
            ))
          ) : (
            <p className="text-slate-500">Nenhum produto encontrado nesta categoria.</p>
          )}
        </div>
      </div>
    </div>
  );
}
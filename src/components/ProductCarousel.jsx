import React from 'react';
import ProductCard from './ProductCard';
import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ProductCarousel({ titulo, produtos, categoriaPath }) {
  return (
    <section className="py-8">
      <div className="flex justify-between items-end mb-6">
        <h2 className="text-2xl font-black text-slate-800 uppercase italic tracking-tighter">
          {titulo.split(' ')[0]} <span className="text-orange-500">{titulo.split(' ').slice(1).join(' ')}</span>
        </h2>
        <Link to={`/categoria/${categoriaPath}`} className="text-blue-600 font-bold text-xs uppercase hover:underline flex items-center gap-1">
          Ver todos <ChevronRight size={14} />
        </Link>
      </div>

      {/* Container do Carrossel */}
      <div className="flex gap-4 overflow-x-auto pb-6 no-scrollbar snap-x">
        {produtos.map(p => (
          <div key={p.id} className="min-w-[220px] md:min-w-[250px] snap-start">
            <ProductCard produto={p} />
          </div>
        ))}
      </div>
    </section>
  );
}
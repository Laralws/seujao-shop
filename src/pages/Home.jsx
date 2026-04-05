import React from 'react';
import { useStore } from '../store/useStore';
import ProductCarousel from '../components/ProductCarousel';
import Beneficios from '../components/Beneficios';
import { ChevronRight } from 'lucide-react';
import heroImg from '../assets/HeroSection.png';

export default function Home() {
  const produtos = useStore((state) => state.produtos);

  // Filtros para pegar apenas 7 de cada categoria
  const casa = produtos.filter(p => p.categoria === "Utilidades & Casa").slice(0, 7);
  const tech = produtos.filter(p => p.categoria === "Papelaria & Tech").slice(0, 7);
  const ferramentas = produtos.filter(p => p.categoria === "Ferramentas & Construção").slice(0, 7);
  const moveis = produtos.filter(p => p.categoria === "Móveis").slice(0, 7);

  return (
    <div className="min-h-screen bg-[#f7f7f7]">
      
      {/* --- O SEU HERO SECTION ORIGINAL --- */}
      <section className="relative h-[450px] w-full overflow-hidden bg-blue-900">
        <div className="absolute inset-0 bg-gradient-to-t from-[#f7f7f7] via-transparent to-transparent z-10"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/60 to-transparent z-10"></div>

        <img 
        src={heroImg} 
        alt="Banner Seu Jão"
        className="absolute inset-0 w-full h-full object-cover object-center"
        />

        <div className="max-w-7xl mx-auto px-6 h-full flex flex-col justify-center relative z-20">
          <div className="max-w-2xl space-y-4">
            <span className="bg-orange-500 text-white text-[10px] font-black uppercase tracking-[0.3em] px-4 py-1.5 rounded-sm w-fit inline-block shadow-lg">
              Ofertas de Inauguração
            </span>
            <h1 className="text-5xl md:text-6xl font-black text-white tracking-tighter leading-none uppercase italic drop-shadow-lg">
              PADRÃO <span className="text-orange-500">SEU JÃO</span> <br/> EM PARNAMIRIM
            </h1>
            <p className="text-blue-50 font-bold text-lg max-w-md drop-shadow-md">
              Tudo o que sua casa precisa com a confiança do atendimento que você já conhece.
            </p>
            <button className="bg-white text-blue-900 px-10 py-4 rounded-md font-black text-xs uppercase tracking-widest hover:bg-orange-500 hover:text-white transition-all shadow-xl flex items-center gap-2 w-fit active:scale-95">
              Confira os Produtos <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </section>

      {/* Faixa de Benefícios abaixo do Hero */}
      <Beneficios />

      <main className="max-w-7xl mx-auto px-6 py-10 space-y-12">
        
        {/* CATEGORIA 1: UTILIDADES */}
        <ProductCarousel titulo="Cozinha & Utilidades" produtos={casa} categoriaPath="Utilidades & Casa" />

        {/* BANNER INTERMEDIÁRIO (Abaixo da 1ª categoria) */}
        <div className="h-44 bg-blue-900 rounded-3xl flex items-center justify-between px-12 overflow-hidden relative shadow-2xl shadow-blue-900/30">
            <div className="z-10">
                <h3 className="text-white text-3xl font-black uppercase italic leading-tight">
                  Tudo para <br/> <span className="text-orange-500">Sua Oficina</span>
                </h3>
                <p className="text-blue-200 font-bold mt-2 text-sm uppercase tracking-widest">Qualidade que você confia.</p>
            </div>
            <div className="absolute right-0 top-0 w-1/3 h-full bg-orange-500 -skew-x-12 translate-x-10 flex items-center justify-center">
                <span className="text-white font-black text-5xl italic -rotate-12 opacity-40 uppercase">SEU JÃO</span>
            </div>
        </div>

        {/* CATEGORIA 2: FERRAMENTAS */}
        <ProductCarousel titulo="Ferramentas & Reparos" produtos={ferramentas} categoriaPath="Ferramentas & Construção" />

        {/* CATEGORIA 3: MÓVEIS */}
        <ProductCarousel titulo="Móveis & Decoração" produtos={moveis} categoriaPath="Móveis" />

        {/* BANNER INTERMEDIÁRIO 2 (Laranja) */}
        <div className="h-44 bg-orange-500 rounded-3xl flex items-center px-12 relative overflow-hidden shadow-2xl shadow-orange-500/30">
            <div className="z-10">
                <h3 className="text-white text-3xl font-black uppercase italic">Volta às aulas <br/> <span className="text-blue-900">Seu Jão Tech</span></h3>
                <button className="mt-4 bg-blue-900 text-white px-8 py-3 rounded-full font-black text-[10px] uppercase tracking-widest hover:bg-white hover:text-blue-900 transition-all">Ver Papelaria</button>
            </div>
            <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-white/10 rounded-full"></div>
        </div>

        {/* CATEGORIA 4: TECH */}
        <ProductCarousel titulo="Papelaria & Tecnologia" produtos={tech} categoriaPath="Papelaria & Tech" />

      </main>


    </div>
  );
}
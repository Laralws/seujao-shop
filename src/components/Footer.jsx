import React from 'react';
import { Link } from 'react-router-dom';
// Importamos apenas o que o Vite está conseguindo resolver sem erro
import { Mail, Phone, MapPin, ShoppingBag, Menu } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-blue-900 text-white pt-16 pb-8 font-sans overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* PARTE SUPERIOR */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-1 group">
              <span className="text-3xl font-black tracking-tighter uppercase italic">
                SEU JÃO<span className="text-orange-500">.</span>
              </span>
            </Link>
            <p className="text-blue-100/70 text-sm leading-relaxed">
              O maior marketplace de Parnamirim. De utilidades domésticas a tecnologia, 
              entregamos qualidade com o padrão que você já conhece.
            </p>
            {/* Ícones sociais substituídos por texto estilizado para evitar erro de import */}
            <div className="flex gap-3">
              <div className="bg-white/10 px-3 py-1 rounded text-[10px] font-black hover:bg-orange-500 transition-colors cursor-pointer uppercase">Instagram</div>
              <div className="bg-white/10 px-3 py-1 rounded text-[10px] font-black hover:bg-orange-500 transition-colors cursor-pointer uppercase">Facebook</div>
            </div>
          </div>

          <div>
            <h4 className="font-black uppercase tracking-widest text-sm mb-6 border-b border-orange-500 pb-2 w-fit">Departamentos</h4>
            <ul className="space-y-3 text-sm text-blue-100/70 font-medium">
              <li><Link to="/categoria/Utilidades & Casa" className="hover:text-orange-400 transition-colors">Utilidades & Casa</Link></li>
              <li><Link to="/categoria/Papelaria & Tech" className="hover:text-orange-400 transition-colors">Papelaria & Tecnologia</Link></li>
              <li><Link to="/categoria/Ferramentas & Construção" className="hover:text-orange-400 transition-colors">Ferramentas & Reparos</Link></li>
              <li><Link to="/categoria/Móveis" className="hover:text-orange-400 transition-colors">Móveis & Decoração</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-black uppercase tracking-widest text-sm mb-6 border-b border-orange-500 pb-2 w-fit">Institucional</h4>
            <ul className="space-y-3 text-sm text-blue-100/70 font-medium">
              <li><span className="hover:text-orange-400 cursor-pointer transition-colors">Sobre o Seu Jão</span></li>
              <li><span className="hover:text-orange-400 cursor-pointer transition-colors">Nossas Lojas</span></li>
              <li><span className="hover:text-orange-400 cursor-pointer transition-colors">Privacidade</span></li>
            </ul>
          </div>

          <div>
            <h4 className="font-black uppercase tracking-widest text-sm mb-6 border-b border-orange-500 pb-2 w-fit">Atendimento</h4>
            <ul className="space-y-4 text-sm text-blue-100/70 font-medium">
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-orange-500" />
                <span>(84) 99999-9999</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-orange-500" />
                <span>contato@seujao.com.br</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-orange-500 shrink-0" />
                <span className="shrink-0">Parnamirim, RN - Centro</span>
              </li>
            </ul>
          </div>
        </div>

        {/* PARTE MÉDIA */}
        <div className="border-t border-white/10 py-8 flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left">
            <div className="flex flex-col gap-3">
                <span className="text-[10px] font-black uppercase tracking-widest opacity-50">Pagamento</span>
                <div className="flex gap-2">
                    <div className="px-2 py-1 bg-white/5 rounded text-[9px] font-bold border border-white/10">VISA</div>
                    <div className="px-2 py-1 bg-white/5 rounded text-[9px] font-bold border border-white/10">MASTERCARD</div>
                    <div className="px-2 py-1 bg-white/5 rounded text-[9px] font-bold border border-white/10 text-orange-500">PIX</div>
                </div>
            </div>
            <div className="bg-white/5 p-4 rounded-xl border border-white/10 flex items-center gap-4">
                <div className="text-orange-500 font-black text-2xl tracking-tighter italic leading-none">
                    SEU JÃO <br/> <span className="text-white text-xs not-italic opacity-50 uppercase tracking-widest">Seguro</span>
                </div>
                <div className="h-10 w-px bg-white/20"></div>
                <p className="text-[10px] text-blue-100/50 max-w-[150px]">Ambiente protegido por criptografia.</p>
            </div>
        </div>

        {/* COPYRIGHT */}
        <div className="border-t border-white/5 pt-8 text-center">
          <p className="text-[10px] text-blue-100/30 font-black uppercase tracking-[0.4em]">
            &copy; 2026 SEU JÃO - PARNAMIRIM
          </p>
        </div>
      </div>
    </footer>
  );
}
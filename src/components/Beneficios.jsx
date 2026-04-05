import React from 'react';
import { Star, Truck, CreditCard, ShieldCheck, Store } from 'lucide-react';

export default function Beneficios() {
  const itens = [
    { icon: <Star />, title: "38 Anos de CREDIBILIDADE", desc: "Tudo em informática e eletrônicos" },
    { icon: <Store />, title: "CLIQUE E RETIRE na loja", desc: "Em até 2 horas sem pagar frete" },
    { icon: <Truck />, title: "Entrega EXPRESSA", desc: "Receba seu pedido em casa" },
    { icon: <CreditCard />, title: "Parcelamento SEM JUROS", desc: "Em até 10x nos cartões" },
    { icon: <ShieldCheck />, title: "Variedade e QUALIDADE", desc: "Mais de 3 mil produtos" },
  ];

  return (
    <section className="bg-white border-b border-slate-100 py-8">
      <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-center md:justify-between gap-8">
        {itens.map((item, i) => (
          <div key={i} className="flex items-center gap-3 max-w-[200px]">
            <div className="text-slate-400">{React.cloneElement(item.icon, { size: 32, strokeWidth: 1.5 })}</div>
            <div className="leading-tight">
              <h4 className="text-[10px] font-black uppercase text-slate-800">{item.title}</h4>
              <p className="text-[10px] text-slate-500 font-medium">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
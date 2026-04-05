import React from 'react';
import { CreditCard, Wallet, Landmark, ArrowUpCircle } from 'lucide-react';

export default function Pagamentos() {
  const resumoFinanceiro = [
    { label: 'Cartão de Crédito', valor: 5420.00, icone: <CreditCard />, cor: 'text-purple-500' },
    { label: 'Pix', valor: 4100.50, icone: <ArrowUpCircle />, cor: 'text-green-500' },
    { label: 'Boleto', valor: 1200.00, icone: <Landmark />, cor: 'text-blue-500' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h2 className="text-3xl font-black text-blue-900 uppercase italic">Fluxo <span className="text-orange-500">Financeiro</span></h2>
        <p className="text-slate-500 font-bold uppercase tracking-widest text-xs mt-1">Controle de entradas por método de pagamento</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {resumoFinanceiro.map((item) => (
          <div key={item.label} className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex items-center gap-6">
            <div className={`p-4 rounded-2xl bg-slate-50 ${item.cor}`}>
              {item.icone}
            </div>
            <div>
              <p className="text-xs font-black text-slate-400 uppercase tracking-widest">{item.label}</p>
              <p className="text-2xl font-black text-blue-900">R$ {item.valor.toFixed(2)}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-blue-900 rounded-3xl p-10 text-white shadow-xl shadow-blue-900/20">
        <h3 className="text-xl font-black italic uppercase italic">Saldo Total Disponível</h3>
        <p className="text-5xl font-black mt-4 text-orange-500">R$ 10.720,50</p>
        <p className="text-blue-300 text-xs font-bold uppercase tracking-[0.2em] mt-4 italic">Atualizado em tempo real</p>
      </div>
    </div>
  );
}
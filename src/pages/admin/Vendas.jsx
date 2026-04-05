import React from 'react';
import { ShoppingCart, Calendar, User, Tag } from 'lucide-react';

export default function Vendas() {
  const vendasFicticias = [
    { id: '#1052', cliente: 'Jucelino Julio', data: '05/04/2026', total: 189.90, status: 'Concluído' },
    { id: '#1051', cliente: 'João Silva', data: '04/04/2026', total: 45.00, status: 'Pendente' },
    { id: '#1050', cliente: 'Maria Souza', data: '04/04/2026', total: 320.15, status: 'Concluído' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h2 className="text-3xl font-black text-blue-900 uppercase italic">Vendas <span className="text-orange-500">Totais</span></h2>
        <p className="text-slate-500 font-bold uppercase tracking-widest text-xs mt-1">Histórico de pedidos realizados</p>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead className="bg-slate-50 border-b border-slate-100">
            <tr>
              <th className="p-6 text-xs font-black uppercase text-slate-400">ID</th>
              <th className="p-6 text-xs font-black uppercase text-slate-400">Cliente</th>
              <th className="p-6 text-xs font-black uppercase text-slate-400">Data</th>
              <th className="p-6 text-xs font-black uppercase text-slate-400">Total</th>
              <th className="p-6 text-xs font-black uppercase text-slate-400">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {vendasFicticias.map((venda) => (
              <tr key={venda.id} className="hover:bg-slate-50/50 transition-colors">
                <td className="p-6 font-black text-blue-900">{venda.id}</td>
                <td className="p-6 font-bold text-slate-600">{venda.cliente}</td>
                <td className="p-6 text-slate-500 text-sm">{venda.data}</td>
                <td className="p-6 font-black text-slate-700">R$ {venda.total.toFixed(2)}</td>
                <td className="p-6">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${
                    venda.status === 'Concluído' ? 'bg-green-100 text-green-600' : 'bg-orange-100 text-orange-600'
                  }`}>
                    {venda.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
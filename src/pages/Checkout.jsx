import React, { useState } from 'react';
import { useStore } from '../store/useStore';
import { useNavigate } from 'react-router-dom';
import { User, MapPin, CreditCard, ChevronRight, CheckCircle } from 'lucide-react';

export default function Checkout() {
  const { carrinho, limparCarrinho, total } = useStore();
  const [etapa, setEtapa] = useState(1);
  const navigate = useNavigate();

  const totalPedido = carrinho.reduce((acc, item) => acc + (item.preco * item.quantidade), 0);

  // Estados dos formulários
  const [dados, setDados] = useState({
    nome: '', email: '', telefone: '',
    cep: '', rua: '', numero: '', bairro: '',
    metodoPagamento: 'pix'
  });

  const proximo = () => setEtapa(etapa + 1);
  const voltar = () => setEtapa(etapa - 1);

  const finalizarPedido = () => {
    alert("Pedido finalizado com sucesso! O Seu Jão já está preparando suas coisas.");
    limparCarrinho();
    navigate('/');
  };

  if (carrinho.length === 0 && etapa < 4) {
    return (
      <div className="p-20 text-center font-black uppercase italic">Seu carrinho está vazio!</div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 font-sans">
      <div className="max-w-4xl mx-auto">
        
        {/* STEPS INDICATOR */}
        <div className="flex justify-between mb-12 relative">
          {[1, 2, 3].map((num) => (
            <div key={num} className="flex flex-col items-center z-10">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-black transition-all ${
                etapa >= num ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/30' : 'bg-slate-200 text-slate-400'
              }`}>
                {etapa > num ? <CheckCircle size={20} /> : num}
              </div>
              <span className={`text-[10px] font-black uppercase mt-2 tracking-widest ${etapa >= num ? 'text-blue-900' : 'text-slate-400'}`}>
                {num === 1 ? 'Dados' : num === 2 ? 'Entrega' : 'Pagamento'}
              </span>
            </div>
          ))}
          <div className="absolute top-5 left-0 w-full h-[2px] bg-slate-200 -z-0"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* COLUNA DA ESQUERDA: FORMULÁRIOS */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
              
              {/* ETAPA 1: DADOS PESSOAIS */}
              {etapa === 1 && (
                <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                  <h2 className="text-2xl font-black text-blue-900 uppercase italic flex items-center gap-2">
                    <User className="text-orange-500" /> Seus Dados
                  </h2>
                  <div className="space-y-4">
                    <input type="text" placeholder="Nome Completo" className="w-full p-4 bg-slate-50 rounded-2xl border-none focus:ring-2 focus:ring-orange-500 font-bold outline-none" onChange={e => setDados({...dados, nome: e.target.value})} />
                    <input type="email" placeholder="E-mail" className="w-full p-4 bg-slate-50 rounded-2xl border-none focus:ring-2 focus:ring-orange-500 font-bold outline-none" onChange={e => setDados({...dados, email: e.target.value})} />
                    <input type="tel" placeholder="WhatsApp (DDD)" className="w-full p-4 bg-slate-50 rounded-2xl border-none focus:ring-2 focus:ring-orange-500 font-bold outline-none" onChange={e => setDados({...dados, telefone: e.target.value})} />
                  </div>
                  <button onClick={proximo} className="w-full bg-blue-900 text-white p-5 rounded-2xl font-black uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-orange-500 transition-all">
                    Próximo passo <ChevronRight size={18} />
                  </button>
                </div>
              )}

              {/* ETAPA 2: ENDEREÇO */}
              {etapa === 2 && (
                <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                  <h2 className="text-2xl font-black text-blue-900 uppercase italic flex items-center gap-2">
                    <MapPin className="text-orange-500" /> Entrega
                  </h2>
                  <div className="grid grid-cols-2 gap-4">
                    <input type="text" placeholder="CEP" className="p-4 bg-slate-50 rounded-2xl font-bold outline-none" />
                    <input type="text" placeholder="Bairro" className="p-4 bg-slate-50 rounded-2xl font-bold outline-none" />
                    <input type="text" placeholder="Rua" className="col-span-2 p-4 bg-slate-50 rounded-2xl font-bold outline-none" />
                    <input type="text" placeholder="Número" className="p-4 bg-slate-50 rounded-2xl font-bold outline-none" />
                    <input type="text" placeholder="Complemento" className="p-4 bg-slate-50 rounded-2xl font-bold outline-none" />
                  </div>
                  <div className="flex gap-4">
                    <button onClick={voltar} className="flex-1 bg-slate-100 text-slate-500 p-5 rounded-2xl font-black uppercase tracking-widest">Voltar</button>
                    <button onClick={proximo} className="flex-[2] bg-blue-900 text-white p-5 rounded-2xl font-black uppercase tracking-widest hover:bg-orange-500 transition-all">Pagamento</button>
                  </div>
                </div>
              )}

              {/* ETAPA 3: PAGAMENTO */}
              {etapa === 3 && (
                <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                  <h2 className="text-2xl font-black text-blue-900 uppercase italic flex items-center gap-2">
                    <CreditCard className="text-orange-500" /> Pagamento
                  </h2>
                  <div className="space-y-3">
                    {['Pix (Com desconto)', 'Cartão de Crédito', 'Pagar na Entrega'].map((metodo) => (
                      <label key={metodo} className="flex items-center gap-4 p-4 border-2 border-slate-50 rounded-2xl cursor-pointer hover:border-orange-500 transition-all font-bold text-blue-900">
                        <input type="radio" name="pagamento" className="accent-orange-500 w-5 h-5" />
                        {metodo}
                      </label>
                    ))}
                  </div>
                  <button onClick={finalizarPedido} className="w-full bg-orange-500 text-white p-6 rounded-3xl font-black uppercase tracking-widest text-lg shadow-xl shadow-orange-500/20 active:scale-95 transition-all">
                    Finalizar Compra
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* COLUNA DA DIREITA: RESUMO DO PEDIDO */}
          <div className="lg:col-span-1">
            <div className="bg-blue-900 p-8 rounded-[2.5rem] text-white sticky top-24">
              <h3 className="text-lg font-black uppercase italic tracking-tighter mb-6">Resumo</h3>
              <div className="space-y-4 mb-8">
                {carrinho.map(item => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="opacity-70 font-bold">{item.quantidade}x {item.nome}</span>
                    <span className="font-black">R$ {(item.preco * item.quantidade).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-white/10 pt-6">
                <div className="flex justify-between items-end">
                  <span className="text-[10px] font-black uppercase opacity-50 tracking-widest">Total do Pedido</span>
                  <span className="text-3xl font-black text-orange-500">R$ {totalPedido.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
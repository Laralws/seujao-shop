import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const gerarProdutos = () => {
  const categorias = [
    { 
      nome: "Utilidades & Casa", 
      itens: ["Cuscuzeira de Alumínio", "Panela de Pressão 4.5L", "Conjunto de Pratos (6 un)", "Garrafa Térmica 1L", "Varal de Chão", "MOP Limpeza Prática", "Jogo de Talheres 24pc", "Pote Hermético"],
      minPreco: 15, maxPreco: 120
    },
    { 
      nome: "Papelaria & Tech", 
      itens: ["Caderno Universitário 10 Matérias", "Kit Canetas Bic (4 cores)", "Calculadora de Mesa", "Fone de Ouvido Bluetooth", "Caixa de Som Portátil", "Carregador Rápido USB", "Mouse Sem Fio", "Pasta Sanfonada"],
      minPreco: 5, maxPreco: 150
    },
    { 
      nome: "Ferramentas & Construção", 
      itens: ["Furadeira de Impacto", "Jogo de Chaves Fenda/Philips", "Trena 5m", "Martelo de Unha", "Alicate Universal", "Lâmpada LED 9W (Kit 4)", "Extensão Elétrica 5m", "Escada 3 Degraus"],
      minPreco: 12, maxPreco: 350
    },
    { 
      nome: "Móveis", 
      itens: ["Cadeira de Balanço Reforçada", "Mesa de Jantar 4 Lugares", "Estante para Livros Branca", "Rack para TV até 50'", "Cadeira de Escritório Ergonômica", "Armário de Cozinha Aéreo", "Cômoda 4 Gavetas", "Mesa de Centro"],
      minPreco: 89, maxPreco: 550
    }
  ];

  const listaGerada = [];
  let idContador = 1;

  categorias.forEach(cat => {
    for (let i = 1; i <= 20; i++) {
      const nomeBase = cat.itens[i % cat.itens.length];
      listaGerada.push({
        id: idContador++,
        nome: `${nomeBase} ${i > cat.itens.length ? 'Mod. ' + i : ''}`,
        preco: parseFloat((Math.random() * (cat.maxPreco - cat.minPreco) + cat.minPreco).toFixed(2)),
        estoque: Math.floor(Math.random() * 10) + 2,
        categoria: cat.nome,
        imagem: cat.nome === "Móveis"
          ? "https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=500&auto=format&fit=crop"
          : cat.nome.includes("Casa") 
          ? "https://images.unsplash.com/photo-1590794056226-79ef3a8147e1?q=80&w=500&auto=format&fit=crop" 
          : cat.nome.includes("Tech")
          ? "https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?q=80&w=500&auto=format&fit=crop"
          : "https://images.unsplash.com/photo-1530124560676-1adc47bc8382?q=80&w=500&auto=format&fit=crop"
      });
    }
  });
  return listaGerada;
};

export const useStore = create(
  persist(
    (set, get) => ({
      produtos: gerarProdutos(),
      historicoEstoque: [], 

      // --- LÓGICA DE USUÁRIO E LOGIN ---
      user: null,

      login: (email, senha) => {
        if (email === 'admin@seujao.com' && senha === 'admin123') {
          set({ user: { nome: 'Admin Jão', role: 'admin', email } });
          return true;
        }
        if (email === 'cliente@gmail.com' && senha === '123456') {
          set({ user: { nome: 'Laryssa Lewy', role: 'cliente', email } });
          return true;
        }
        return false;
      },

      logout: () => set({ user: null }),

      // --- PRODUTOS E ESTOQUE COM LOGS ---
      
      // AJUSTADO: Agora registrar no histórico ao cadastrar
      adicionarProduto: (novo) => set((state) => {
        const novoProduto = { ...novo, id: Date.now() };
        const logEntrada = {
          id: Date.now() + 1,
          produtoNome: novo.nome,
          quantidade: novo.estoque,
          tipo: 'ENTRADA',
          motivo: "Cadastro de Novo Item",
          data: new Date().toLocaleString('pt-BR'),
          estoqueFinal: novo.estoque
        };

        return { 
          produtos: [novoProduto, ...state.produtos],
          historicoEstoque: [logEntrada, ...state.historicoEstoque].slice(0, 50)
        };
      }),
      
      removerProduto: (id) => set((state) => ({ 
        produtos: state.produtos.filter(p => p.id !== id) 
      })),

      atualizarEstoque: (id, novaQuantidade, motivo = "Ajuste Manual") => set((state) => {
        const produto = state.produtos.find(p => p.id === id);
        if (!produto) return state;

        const diferenca = novaQuantidade - produto.estoque;
        if (diferenca === 0) return state; 

        const novoLog = {
          id: Date.now(),
          produtoNome: produto.nome,
          quantidade: Math.abs(diferenca),
          tipo: diferenca > 0 ? 'ENTRADA' : 'SAÍDA',
          motivo: motivo,
          data: new Date().toLocaleString('pt-BR'),
          estoqueFinal: Math.max(0, novaQuantidade)
        };

        return {
          produtos: state.produtos.map(p => 
            p.id === id ? { ...p, estoque: Math.max(0, novaQuantidade) } : p
          ),
          historicoEstoque: [novoLog, ...state.historicoEstoque].slice(0, 50)
        };
      }),

      // --- CARRINHO ---
      carrinho: [],
      adicionarAoCarrinho: (produto) => set((state) => {
        const itemNoCarrinho = state.carrinho.find(item => item.id === produto.id);
        if (produto.estoque <= 0) return state;
        
        if (itemNoCarrinho) {
          return {
            carrinho: state.carrinho.map(item =>
              item.id === produto.id ? { ...item, quantidade: item.quantidade + 1 } : item
            )
          };
        }
        return { carrinho: [...state.carrinho, { ...produto, quantidade: 1 }] };
      }),
      removerDoCarrinho: (id) => set((state) => ({
        carrinho: state.carrinho.filter(item => item.id !== id)
      })),
      limparCarrinho: () => set({ carrinho: [] }),
    }),
    { name: 'seujao-storage' }
  )
);
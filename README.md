# Elite Mental Platform

Plataforma de cursos premium em psicologia clínica e esportiva.

## 🎯 Sobre o Projeto

Elite Mental é uma plataforma educacional luxuosa para cursos de psicologia, com interface moderna em Dark Mode, gradientes dourados e design glassmorphism.

## 🚀 Tecnologias

- **Next.js 15** - App Router
- **React 18** - UI Framework
- **TypeScript** - Type Safety
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **Zustand** - State Management
- **Lucide Icons** - Icon Library

## 📁 Estrutura de Diretórios

```
src/
├── app/                  # Next.js pages e layouts
├── components/           # Componentes reutilizáveis
│   ├── auth/            # Login e registro
│   ├── dashboard/       # Dashboard do usuário
│   ├── layout/          # Layout components
│   ├── pricing/         # Planos de preço
│   ├── player/          # Video player
│   ├── admin/           # Admin panel
│   └── common/          # Componentes genéricos
├── hooks/               # Custom React hooks
├── store/               # Zustand stores
├── types/               # TypeScript types
├── data/                # Mock data
├── utils/               # Utility functions
└── styles/              # Global styles
```

## 🎨 Identidade Visual

- **Cor Primária**: Grafite #0f1115
- **Cor Accent**: Dourado Metálico #d4af37
- **Dark Mode**: Ativado por padrão
- **Efeito**: Glassmorphism com bordas finas em ouro

## 🔐 Autenticação

### Credenciais de Teste

**Usuário:**
```
email: user@example.com
senha: user123
```

**Administrador:**
```
email: admin@elitemental.com
senha: admin123
```

## 📦 Instalação

```bash
# Clone o repositório
git clone https://github.com/Laralws/elite-mental-platform.git

# Instale as dependências
npm install

# Configure as variáveis de ambiente
cp .env.example .env.local

# Inicie o servidor de desenvolvimento
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) no seu navegador.

## 📚 Funcionalidades

### Para Usuários
- ✅ Dashboard personalizado
- ✅ Assistir aulas com player interativo
- ✅ Playlist de módulos
- ✅ Acompanhamento de progresso
- ✅ Download de materiais
- ✅ Gerenciar perfil
- ✅ Suporte

### Para Administradores
- ✅ Dashboard com métricas
- ✅ Gestão de membros
- ✅ Upload de novas aulas
- ✅ Edição de módulos
- ✅ Análise de vendas

## 🛠️ Scripts Disponíveis

```bash
npm run dev      # Inicia servidor de desenvolvimento
npm run build    # Cria build de produção
npm run start    # Inicia servidor de produção
npm run lint     # Executa linter
```

## 📝 Licença

Todos os direitos reservados © 2026 Elite Mental.

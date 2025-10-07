# 🏢 ClientNexus - Sistema de Gerenciamento de Clientes

[![ClientNexus](https://img.shields.io/badge/ClientNexus-v2.0.0-blue)](https://clientnexus.vercel.app/)
[![React](https://img.shields.io/badge/React-18.3.1-61DAFB)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6.3-3178C6)](https://www.typescriptlang.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-6.10.0-47A248)](https://www.mongodb.com/)
[![Express](https://img.shields.io/badge/Express-4.21.2-000000)](https://expressjs.com/)
[![Vercel](https://img.shields.io/badge/Deploy-Vercel-000000)](https://vercel.com/)

## 🚀 **[ACESSE A APLICAÇÃO EM PRODUÇÃO](https://clientnexus.vercel.app/)**

> **✨ Sistema completo de gerenciamento de clientes com dashboard, relatórios avançados e tema noturno elegante.**
> 
> **🎯 Funcionalidades:** Dashboard em tempo real • Relatórios geográficos • Exportação CSV • Busca avançada • Interface responsiva • Tema noturno com glassmorphism

---

Um sistema moderno e responsivo para gerenciamento de clientes, construído com tecnologias de ponta e interface intuitiva. Inclui dashboard completo, relatórios avançados e tema noturno elegante.

## 📋 Índice

- [🚀 Demo Online](#-demo-online)
- [🎯 Visão Geral](#-visão-geral)
- [✨ Funcionalidades](#-funcionalidades)
- [🛠️ Tecnologias Utilizadas](#️-tecnologias-utilizadas)
- [📦 Instalação](#-instalação)
- [🚀 Como Executar](#-como-executar)
- [🗄️ Configuração do Banco de Dados](#️-configuração-do-banco-de-dados)
- [📊 Visualização de Dados](#-visualização-de-dados)
- [🧪 Testes](#-testes)
- [📁 Estrutura do Projeto](#-estrutura-do-projeto)
- [🔧 Scripts Disponíveis](#-scripts-disponíveis)
- [🐛 Solução de Problemas](#-solução-de-problemas)
- [📝 Changelog](#-changelog)
- [🤝 Contribuição](#-contribuição)

## 🚀 Demo Online

### **[🌐 Acesse a Aplicação em Produção](https://clientnexus.vercel.app/)**

> **🎯 Teste todas as funcionalidades online sem instalação!**

**✨ O que você pode fazer na demo:**
- 📊 **Dashboard completo** com estatísticas em tempo real
- 👥 **Gerenciar clientes** (cadastrar, editar, excluir)
- 🗺️ **Relatórios geográficos** por estado e cidade
- 🔍 **Busca avançada** com filtros múltiplos
- 📥 **Exportar dados** em CSV com UTF-8
- 📱 **Interface responsiva** para mobile e desktop
- 🌙 **Tema noturno elegante** com glassmorphism

**🔗 Links importantes:**
- **Aplicação**: [https://clientnexus.vercel.app/](https://clientnexus.vercel.app/)
- **Repositório**: [https://github.com/LeviPrazeres/ClientNexus](https://github.com/LeviPrazeres/ClientNexus)

---

## 🎯 Visão Geral

O ClientNexus é uma aplicação full-stack que permite o gerenciamento completo de clientes, oferecendo uma interface moderna e intuitiva para cadastro, edição, visualização e exclusão de informações de clientes.

### 🎨 Interface
- **Design Responsivo**: Funciona perfeitamente em desktop, tablet e mobile
- **Tema Noturno Elegante**: Interface escura com tons de cinza e azul vibrante
- **Glassmorphism**: Efeitos de vidro e brilho para elementos interativos
- **UX Intuitiva**: Navegação simples e feedback visual imediato
- **Contraste Inteligente**: Texto escuro automático em fundos claros no hover

### 🔧 Arquitetura
- **Frontend**: React 18 com TypeScript e Tailwind CSS
- **Backend**: Express.js com validação Zod
- **Banco de Dados**: MongoDB com Mongoose ODM
- **Build**: Vite para desenvolvimento rápido

## ✨ Funcionalidades

### 👥 Gerenciamento de Clientes
- ✅ **Cadastro de Clientes**: Formulário completo com validação
- ✅ **Listagem de Clientes**: Visualização em tabela e cards responsivos
- ✅ **Edição de Clientes**: Modificação de dados existentes
- ✅ **Exclusão de Clientes**: Remoção com confirmação
- ✅ **Busca de Clientes**: Filtro por nome e email
- ✅ **Validação de Dados**: Validação robusta com Zod

### 📊 Dashboard e Relatórios
- ✅ **Dashboard Completo**: Visão geral com estatísticas em tempo real
- ✅ **Relatórios Geográficos**: Distribuição por estado e cidade
- ✅ **Clientes Recentes**: Lista dos últimos cadastros
- ✅ **Busca Avançada**: Filtros por múltiplos critérios
- ✅ **Exportação de Dados**: Download em CSV com codificação UTF-8
- ✅ **Estatísticas Detalhadas**: Contadores e percentuais automáticos

### 📱 Interface do Usuário
- ✅ **Design Responsivo**: Adaptável a qualquer dispositivo
- ✅ **Tema Noturno Elegante**: Interface escura com tons de cinza e azul vibrante
- ✅ **Glassmorphism**: Efeitos de vidro e brilho para elementos interativos
- ✅ **Contraste Inteligente**: Texto escuro automático em fundos claros no hover
- ✅ **Feedback Visual**: Notificações de sucesso e erro
- ✅ **Loading States**: Indicadores de carregamento
- ✅ **Confirmações**: Diálogos de confirmação para ações críticas
- ✅ **Navegação Intuitiva**: Menu lateral responsivo com hamburger mobile

### 🗄️ Persistência de Dados
- ✅ **MongoDB**: Banco de dados NoSQL robusto
- ✅ **MongoDB Atlas**: Deploy em nuvem para produção
- ✅ **Fallback**: Sistema de dados em memória para desenvolvimento
- ✅ **Validação**: Schemas consistentes entre frontend e backend
- ✅ **Indexação**: Otimização de consultas

### 🚀 Deploy e Produção
- ✅ **Vercel**: Deploy automático e serverless
- ✅ **MongoDB Atlas**: Banco de dados em nuvem
- ✅ **Build Otimizado**: Compilação para produção
- ✅ **Variáveis de Ambiente**: Configuração segura

## 🛠️ Tecnologias Utilizadas

### Frontend
- **React 18.3.1** - Biblioteca de interface de usuário
- **TypeScript 5.6.3** - Tipagem estática
- **Tailwind CSS 3.4.17** - Framework CSS utilitário
- **Radix UI** - Componentes acessíveis
- **React Hook Form 7.55.0** - Gerenciamento de formulários
- **TanStack Query 5.60.5** - Gerenciamento de estado do servidor
- **Wouter 3.3.5** - Roteamento simples
- **Lucide React** - Ícones modernos

### Backend
- **Express 4.21.2** - Framework web Node.js
- **Mongoose 8.8.4** - ODM para MongoDB
- **Zod 3.24.2** - Validação de schemas
- **Zod Validation Error** - Mensagens de erro amigáveis

### Banco de Dados
- **MongoDB 6.10.0** - Banco de dados NoSQL
- **MongoDB Atlas** - Banco de dados em nuvem
- **MongoDB Compass** - Interface gráfica (opcional)

### Deploy e Produção
- **Vercel** - Plataforma de deploy serverless
- **Vercel CLI** - Deploy via linha de comando
- **ESBuild** - Bundler para produção

### Ferramentas de Desenvolvimento
- **Vite 7.1.9** - Build tool e dev server
- **ESBuild 0.25.10** - Bundler para produção
- **TypeScript 5.6.3** - Compilador de tipos
- **PostCSS** - Processamento CSS
- **Cross-env** - Variáveis de ambiente multiplataforma

## 📦 Instalação

### Pré-requisitos
- **Node.js** 18+ (recomendado: 20+)
- **npm** 9+ ou **yarn** 1.22+
- **MongoDB** 6.0+ (local ou Atlas)

### 1. Clone o Repositório
```bash
git clone https://github.com/LeviPrazeres/ClientNexus.git
cd ClientNexus
```

### 2. Instale as Dependências
```bash
npm install
```

### 3. Configure o Ambiente
Crie um arquivo `.env` na raiz do projeto:
```env
# Banco de Dados
MONGODB_URI=mongodb://localhost:27017/clientnexus

# Servidor
PORT=4000
NODE_ENV=development

# Opcional: MongoDB Atlas
# MONGODB_URI=mongodb+srv://usuario:senha@cluster.mongodb.net/clientnexus
```

## 🚀 Como Executar

### Desenvolvimento
```bash
# Iniciar servidor de desenvolvimento
npm run dev

# Ou usando PowerShell (Windows)
$env:NODE_ENV="development"; npx tsx server/index.ts
```

A aplicação estará disponível em: **http://localhost:4000**

### Deploy em Produção (Vercel)

1. **Instale o Vercel CLI**:
```bash
npm i -g vercel
```

2. **Faça login no Vercel**:
```bash
vercel login
```

3. **Configure as variáveis de ambiente**:
```bash
vercel env add MONGODB_URI
vercel env add NODE_ENV
```

4. **Faça o deploy**:
```bash
vercel --prod
```

**Aplicação em produção**: [https://clientnexus.vercel.app/](https://clientnexus.vercel.app/)

### Produção
```bash
# Construir para produção
npm run build

# Iniciar servidor de produção
npm start
```

### Verificação de Tipos
```bash
# Verificar tipos TypeScript
npm run check
```

## 🗄️ Configuração do Banco de Dados

### MongoDB Local

#### 1. Instalar MongoDB
- **Windows**: Baixe o instalador do [MongoDB Community Server](https://www.mongodb.com/try/download/community)
- **macOS**: `brew install mongodb-community`
- **Linux**: Siga a [documentação oficial](https://docs.mongodb.com/manual/installation/)

#### 2. Iniciar o Serviço
```bash
# Windows (se instalado como serviço)
net start MongoDB

# macOS/Linux
brew services start mongodb-community
# ou
sudo systemctl start mongod
```

#### 3. Verificar Conexão
```bash
# Verificar se está rodando
mongosh --eval "db.adminCommand('ismaster')"

# Ou verificar porta
netstat -an | findstr :27017
```

### MongoDB Atlas (Nuvem)

1. Acesse [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Crie uma conta gratuita
3. Crie um cluster
4. Obtenha a string de conexão
5. Configure no arquivo `.env`:
```env
MONGODB_URI=mongodb+srv://usuario:senha@cluster.mongodb.net/clientnexus
```

## 📊 Visualização de Dados

### MongoDB Compass (Recomendado)

1. **Instalar Compass**:
   - Baixe em: https://www.mongodb.com/products/compass
   - Instale o aplicativo

2. **Conectar ao Banco**:
   - String de conexão: `mongodb://localhost:27017`
   - Banco: `clientnexus`
   - Coleção: `customers`

3. **Visualizar Dados**:
   - Navegue até a coleção `customers`
   - Veja todos os clientes cadastrados
   - Execute consultas e análises

### MongoDB Shell (mongosh)
```bash
# Conectar ao banco
mongosh

# Usar o banco clientnexus
use clientnexus

# Ver todos os clientes
db.customers.find().pretty()

# Contar clientes
db.customers.countDocuments()

# Buscar por nome
db.customers.find({name: /João/})
```

## 🧪 Testes

### Teste Manual da Aplicação

1. **Acesse a aplicação**: http://localhost:4000
2. **Teste o cadastro**:
   - Vá para a aba "Cadastro"
   - Preencha o formulário com dados válidos
   - Clique em "Cadastrar Cliente"
   - Verifique se aparece notificação de sucesso

3. **Teste a listagem**:
   - Vá para a aba "Lista de Clientes"
   - Verifique se o cliente aparece na lista
   - Teste a busca digitando o nome

4. **Teste a edição**:
   - Clique no botão de editar (ícone de lápis)
   - Modifique alguns dados
   - Salve as alterações
   - Verifique se foram atualizadas

5. **Teste a exclusão**:
   - Clique no botão de excluir (ícone de lixeira)
   - Confirme a exclusão
   - Verifique se o cliente foi removido

### Teste de Validação

1. **Teste campos obrigatórios**:
   - Tente cadastrar sem nome
   - Verifique se aparece erro de validação

2. **Teste formato de email**:
   - Digite email inválido
   - Verifique se aparece erro de formato

3. **Teste CPF**:
   - Digite CPF inválido
   - Verifique se aparece erro de validação

### Teste do Dashboard

1. **Acesse o Dashboard**:
   - Vá para a página inicial
   - Verifique as estatísticas em tempo real

2. **Teste os Relatórios**:
   - Vá para a aba "Geografia"
   - Verifique a distribuição por estado e cidade
   - Teste o hover nos elementos

3. **Teste a Busca Avançada**:
   - Vá para a aba "Busca Avançada"
   - Digite termos de busca
   - Verifique os resultados filtrados

4. **Teste a Exportação**:
   - Clique no botão "Exportar Dados"
   - Verifique se o arquivo CSV é baixado
   - Abra o arquivo e verifique a codificação UTF-8

## 📁 Estrutura do Projeto

```
ClientNexus/
├── client/                 # Frontend React
│   ├── src/
│   │   ├── components/     # Componentes reutilizáveis
│   │   │   ├── ui/         # Componentes de interface
│   │   │   ├── CustomerForm.tsx
│   │   │   ├── CustomerTable.tsx
│   │   │   ├── EditCustomerDialog.tsx
│   │   │   ├── DeleteConfirmDialog.tsx
│   │   │   ├── SearchBar.tsx
│   │   │   ├── Navigation.tsx
│   │   │   └── QuickStats.tsx
│   │   ├── pages/          # Páginas da aplicação
│   │   │   ├── dashboard.tsx
│   │   │   ├── customers.tsx
│   │   │   ├── settings.tsx
│   │   │   └── not-found.tsx
│   │   ├── hooks/          # Hooks customizados
│   │   │   ├── use-mobile.tsx
│   │   │   └── use-toast.ts
│   │   ├── lib/            # Utilitários e configurações
│   │   │   ├── queryClient.ts
│   │   │   └── utils.ts
│   │   ├── main.tsx        # Ponto de entrada
│   │   └── index.css       # Estilos globais
│   └── index.html
├── server/                 # Backend Express
│   ├── index.ts           # Servidor principal
│   ├── routes.ts          # Rotas da API
│   ├── db.ts              # Configuração do banco
│   ├── storage.ts         # Camada de dados
│   └── vite.ts            # Configuração Vite
├── shared/                # Código compartilhado
│   └── schema.ts          # Schemas Zod e Mongoose
├── api/                   # Vercel Serverless Functions
│   └── index.js           # Função serverless para Vercel
├── package.json           # Dependências e scripts
├── tsconfig.json          # Configuração TypeScript
├── tailwind.config.ts     # Configuração Tailwind
├── vite.config.ts         # Configuração Vite
├── vercel.json            # Configuração Vercel
└── README.md              # Documentação do projeto
```

## 🔧 Scripts Disponíveis

```bash
# Desenvolvimento
npm run dev          # Inicia servidor de desenvolvimento

# Produção
npm run build        # Constrói para produção
npm start           # Inicia servidor de produção

# Build específico
npm run build:client # Constrói apenas o frontend
npm run build:server # Constrói apenas o backend
npm run vercel-build # Build otimizado para Vercel

# Utilitários
npm run check       # Verifica tipos TypeScript
npm install         # Instala dependências
npm audit           # Verifica vulnerabilidades
npm audit fix       # Corrige vulnerabilidades

# Deploy
npx vercel          # Deploy para Vercel
npx vercel --prod   # Deploy para produção
```

## 🐛 Solução de Problemas

### Problema: "NODE_ENV não é reconhecido"
**Solução**: Use PowerShell ou configure o script no package.json:
```json
"dev": "set NODE_ENV=development && tsx server/index.ts"
```

### Problema: "MongoDB connection failed"
**Soluções**:
1. Verifique se o MongoDB está rodando: `netstat -an | findstr :27017`
2. Inicie o serviço: `net start MongoDB` (Windows)
3. Verifique a string de conexão no `.env`

### Problema: "Port already in use"
**Soluções**:
1. Mude a porta no `.env`: `PORT=4000`
2. Pare processos na porta: `netstat -ano | findstr :4000`
3. Mate o processo: `taskkill /PID <PID> /F`

### Problema: "Cannot find module"
**Solução**:
```bash
# Limpe cache e reinstale
rm -rf node_modules package-lock.json
npm install
```

### Problema: "TypeScript errors"
**Solução**:
```bash
# Verifique tipos
npm run check

# Se houver erros, verifique:
# 1. Imports corretos
# 2. Tipos definidos
# 3. Configuração tsconfig.json
```

### Problema: "Deploy Vercel falha"
**Soluções**:
1. Verifique as variáveis de ambiente no Vercel
2. Configure `MONGODB_URI` e `NODE_ENV`
3. Verifique se o build local funciona: `npm run build`
4. Consulte os logs: `vercel logs`

### Problema: "Tema noturno não aplica"
**Solução**:
- O tema noturno é aplicado automaticamente
- Verifique se o CSS está carregando corretamente
- Limpe o cache do navegador

## 📝 Changelog

### v2.0.0 (2024-12-19)
- ✅ **Dashboard Completo**: Implementação de dashboard com estatísticas em tempo real
- ✅ **Relatórios Geográficos**: Distribuição por estado e cidade com visualização detalhada
- ✅ **Tema Noturno Elegante**: Interface escura com tons de cinza e azul vibrante
- ✅ **Glassmorphism**: Efeitos de vidro e brilho para elementos interativos
- ✅ **Contraste Inteligente**: Texto escuro automático em fundos claros no hover
- ✅ **Navegação Responsiva**: Menu lateral com hamburger mobile
- ✅ **Exportação de Dados**: Download em CSV com codificação UTF-8
- ✅ **Busca Avançada**: Filtros por múltiplos critérios
- ✅ **Deploy Vercel**: Deploy automático e serverless
- ✅ **MongoDB Atlas**: Banco de dados em nuvem para produção
- ✅ **Otimizações Mobile**: Melhorias na responsividade e usabilidade

### v1.0.0 (2024-10-06)
- ✅ Migração de Drizzle ORM + PostgreSQL para Mongoose + MongoDB
- ✅ Implementação de sistema de fallback para dados em memória
- ✅ Correção de vulnerabilidades de segurança
- ✅ Atualização do Vite para v7.1.9
- ✅ Melhoria na configuração de desenvolvimento para Windows
- ✅ Adição de logs informativos para MongoDB Compass
- ✅ Documentação completa do projeto

### v0.9.0 (Anterior)
- ✅ Sistema básico de gerenciamento de clientes
- ✅ Interface responsiva com Tailwind CSS
- ✅ Validação com Zod
- ✅ Componentes reutilizáveis

## 🤝 Contribuição

1. **Fork** o projeto
2. **Crie** uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. **Commit** suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. **Push** para a branch (`git push origin feature/AmazingFeature`)
5. **Abra** um Pull Request

### Padrões de Código
- Use TypeScript para tipagem
- Siga as convenções do ESLint
- Escreva testes para novas funcionalidades
- Documente mudanças no CHANGELOG

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para detalhes.

## 👨‍💻 Autor

**Levi Lima Oliveira**
- GitHub: [@LeviPrazeres](https://github.com/LeviPrazeres)
- LinkedIn: [Levi Lima Oliveira](https://www.linkedin.com/in/levi-lima-oliveira-65347b370)

## 🙏 Agradecimentos

- [React](https://reactjs.org/) - Biblioteca de interface
- [Express](https://expressjs.com/) - Framework web
- [MongoDB](https://www.mongodb.com/) - Banco de dados
- [Tailwind CSS](https://tailwindcss.com/) - Framework CSS
- [Radix UI](https://www.radix-ui.com/) - Componentes acessíveis
- [Vercel](https://vercel.com/) - Plataforma de deploy
- [Lucide](https://lucide.dev/) - Ícones modernos

---

**⭐ Se este projeto foi útil, considere dar uma estrela!**
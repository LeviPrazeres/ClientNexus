# 🚀 Guia de Deploy - ClientNexus

Este guia mostra como hospedar o ClientNexus em diferentes plataformas.

## 🌟 Opção 1: Vercel (Recomendada)

### Pré-requisitos
- Conta no GitHub
- Conta na Vercel (gratuita)
- MongoDB Atlas (gratuito)

### Passo 1: Configurar MongoDB Atlas
1. Acesse [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Crie uma conta gratuita
3. Crie um cluster (escolha a opção gratuita)
4. Configure acesso de rede (0.0.0.0/0 para permitir qualquer IP)
5. Crie um usuário de banco de dados
6. Obtenha a string de conexão

### Passo 2: Preparar o Código
```bash
# Fazer commit das mudanças
git add .
git commit -m "Prepare for Vercel deployment"
git push origin main
```

### Passo 3: Deploy na Vercel
1. Acesse [vercel.com](https://vercel.com)
2. Clique em "New Project"
3. Conecte seu repositório GitHub
4. Configure as variáveis de ambiente:
   - `MONGODB_URI`: Sua string de conexão do Atlas
   - `NODE_ENV`: `production`
5. Clique em "Deploy"

### Passo 4: Configurar Domínio (Opcional)
- A Vercel fornece um domínio gratuito: `seuapp.vercel.app`
- Você pode configurar um domínio personalizado nas configurações

## 🌟 Opção 2: Railway

### Passo 1: Instalar Railway CLI
```bash
npm install -g @railway/cli
```

### Passo 2: Deploy
```bash
# Login
railway login

# Deploy
railway up

# Configurar variáveis
railway variables set MONGODB_URI="sua_string_de_conexao"
railway variables set NODE_ENV="production"
```

## 🌟 Opção 3: Render

### Passo 1: Conectar Repositório
1. Acesse [render.com](https://render.com)
2. Conecte seu repositório GitHub
3. Escolha "Web Service"

### Passo 2: Configurar Build
- **Build Command**: `npm run build`
- **Start Command**: `npm start`
- **Environment**: `Node`

### Passo 3: Variáveis de Ambiente
- `MONGODB_URI`: String de conexão do MongoDB
- `NODE_ENV`: `production`

## 🌟 Opção 4: Heroku

### Passo 1: Instalar Heroku CLI
```bash
# Windows
winget install Heroku.HerokuCLI

# macOS
brew install heroku/brew/heroku

# Linux
curl https://cli-assets.heroku.com/install.sh | sh
```

### Passo 2: Deploy
```bash
# Login
heroku login

# Criar app
heroku create clientnexus-app

# Configurar variáveis
heroku config:set MONGODB_URI="sua_string_de_conexao"
heroku config:set NODE_ENV="production"

# Deploy
git push heroku main
```

## 🔧 Configurações Específicas por Plataforma

### Vercel
- ✅ Suporte nativo a Next.js e React
- ✅ Deploy automático via Git
- ✅ SSL automático
- ✅ CDN global
- ❌ Limitações de tempo de execução (10s para hobby)

### Railway
- ✅ Suporte completo a Node.js
- ✅ Banco de dados incluído
- ✅ Logs em tempo real
- ✅ Deploy simples
- ❌ Custo após trial ($5/mês)

### Render
- ✅ Interface simples
- ✅ Deploy automático
- ✅ SSL gratuito
- ✅ Suporte a Docker
- ❌ Limitações na versão gratuita

### Heroku
- ✅ Muito popular
- ✅ Muitos add-ons
- ✅ Fácil de usar
- ❌ Custo ($7/mês mínimo)
- ❌ Limitações na versão gratuita

## 📊 Comparação de Custos

| Plataforma | Gratuito | Pago | Limitações Gratuitas |
|------------|----------|------|---------------------|
| **Vercel** | ✅ | $20/mês | 100GB bandwidth, 10s timeout |
| **Railway** | ✅ (trial) | $5/mês | 500h/mês, 1GB RAM |
| **Render** | ✅ | $7/mês | 750h/mês, 512MB RAM |
| **Heroku** | ❌ | $7/mês | Sem versão gratuita |

## 🎯 Recomendação Final

### Para Desenvolvimento/Teste
**Vercel** - Gratuito, fácil, rápido

### Para Produção Pequena
**Railway** - $5/mês, completo, simples

### Para Produção Média/Grande
**AWS** ou **DigitalOcean** - Mais controle, escalável

## 🚨 Checklist de Deploy

- [ ] Código commitado no GitHub
- [ ] MongoDB Atlas configurado
- [ ] Variáveis de ambiente definidas
- [ ] Build funcionando localmente
- [ ] Testes passando
- [ ] Domínio configurado (opcional)
- [ ] SSL funcionando
- [ ] Monitoramento configurado

## 🔍 Troubleshooting

### Erro: "MongoDB connection failed"
- Verifique a string de conexão
- Confirme que o IP está liberado no Atlas
- Verifique se o usuário tem permissões

### Erro: "Build failed"
- Verifique se todas as dependências estão no package.json
- Confirme que o Node.js está na versão correta
- Verifique os logs de build

### Erro: "Port already in use"
- A maioria das plataformas define a porta automaticamente
- Use `process.env.PORT` no código

## 📞 Suporte

- **Vercel**: [docs.vercel.com](https://docs.vercel.com)
- **Railway**: [docs.railway.app](https://docs.railway.app)
- **Render**: [render.com/docs](https://render.com/docs)
- **Heroku**: [devcenter.heroku.com](https://devcenter.heroku.com)


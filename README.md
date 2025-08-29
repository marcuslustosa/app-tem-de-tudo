# 🛍️ Tem de Tudo - Sistema Completo de Fidelidade

Sistema completo estilo iFood com catálogo de empresas, sistema de pagamentos, avaliações e programa de fidelidade.

## ✨ Funcionalidades

### 🎯 Core System
- ✅ **Autenticação JWT** com 3 tipos de usuário (Master, Usuário, Empresa)
- ✅ **Sistema de Pagamentos** integrado com Mercado Pago (PIX)
- ✅ **QR Code dinâmico** por cliente para transações
- ✅ **Programa de Fidelidade** com pontos e cashback

### 🏪 Catálogo de Empresas (Estilo iFood)
- ✅ **Busca avançada** por categoria, localização, preço
- ✅ **Filtros** por: aberto agora, entrega grátis, avaliação
- ✅ **Páginas individuais** para cada empresa com:
  - Fotos e galeria
  - Horário de funcionamento
  - Informações de entrega
  - Avaliações e notas
  - Redes sociais

### ⭐ Sistema de Avaliações
- ✅ **Avaliações** de 1-5 estrelas com comentários
- ✅ **Moderação** de avaliações (apenas master)
- ✅ **Cálculo automático** de nota média
- ✅ **Fotos** nas avaliações (opcional)

### 💰 Sistema de Pagamentos
- ✅ **Integração Mercado Pago** (PIX, Cartão, Boleto)
- ✅ **Pagamento de taxas** de empresas
- ✅ **Recarga de saldo** para usuários
- ✅ **Sistema de comissões**

### 📊 Dashboards
- ✅ **Dashboard Master** - Gestão completa do sistema
- ✅ **Dashboard Empresa** - Pedidos, finanças, avaliações
- ✅ **Dashboard Usuário** - Histórico, saldo, favoritos

## 🚀 Tecnologias Utilizadas

### Backend
- **Node.js** + Express.js
- **MySQL** com Sequelize ORM
- **JWT** para autenticação
- **Mercado Pago SDK** para pagamentos
- **bcryptjs** para hash de senhas
- **validator** para validações

### Frontend
- **HTML5** + **CSS3** responsivo
- **JavaScript Vanilla** (ES6+)
- **Font Awesome** para ícones
- **Design responsivo** para mobile e desktop

## 📦 Instalação

### 1. Clone o repositório
```bash
git clone https://github.com/seu-usuario/tem-de-tudo.git
cd tem-de-tudo
```

### 2. Setup automático (Recomendado)
```bash
chmod +x setup.sh
./setup.sh
```

### 3. Setup manual
```bash
# Backend
cd backend
npm install

# Configurar environment
cp .env.example .env
# Edite o .env com suas configurações
```

### 4. Configurar Banco de Dados
1. Crie um banco MySQL
2. Configure as credenciais no `.env`
3. O sistema criará as tabelas automaticamente

### 5. Configurar Mercado Pago
1. Acesse [Mercado Pago Developers](https://www.mercadopago.com.br/developers)
2. Crie uma aplicação
3. Obtenha Access Token e Public Key
4. Configure no `.env`

### 6. Executar
```bash
# Desenvolvimento
cd backend
npm run dev

# Produção
npm start
```

## 🔧 Configuração

### Variáveis de Ambiente (`backend/.env`)
```env
# Banco
DB_HOST=localhost
DB_PORT=3306
DB_NAME=temdetudo_db
DB_USER=seu_usuario
DB_PASS=sua_senha

# JWT
JWT_SECRET=seu_secret_super_seguro
JWT_EXPIRE=7d

# Mercado Pago
MP_ACCESS_TOKEN=TEST-SEU_ACCESS_TOKEN
MP_PUBLIC_KEY=TEST-SUA_PUBLIC_KEY

# Servidor
PORT=3000
NODE_ENV=development
```

## 👥 Usuários de Teste

O sistema inclui usuários de teste pré-cadastrados:

### 🔧 Master (Administrador)
- **Email:** admin@temdetudo.com
- **Senha:** 123456
- **Acesso:** Gestão completa do sistema

### 👤 Usuário (Cliente)
- **Email:** usuario@teste.com  
- **Senha:** 123456
- **Acesso:** Compras, avaliações, histórico

### 🏪 Empresa (Lojista)
- **Email:** empresa@teste.com
- **Senha:** 123456  
- **Acesso:** Gestão de pedidos, produtos, finanças

## 🗂️ Estrutura do Projeto

```
tem-de-tudo/
├── backend/                 # API Node.js
│   ├── src/
│   │   ├── config/         # Configurações
│   │   ├── controllers/    # Lógica de negócio
│   │   ├── models/         # Modelos do banco
│   │   ├── routes/         # Rotas da API
│   │   └── middleware/     # Middlewares
│   ├── .env.example        # Variáveis de ambiente
│   ├── package.json
│   └── server.js          # Servidor principal
│
├── frontend/               # Interface web
│   ├── css/               # Estilos
│   ├── js/                # JavaScript
│   ├── index.html         # Página inicial
│   ├── catalogo.html      # Catálogo de empresas
│   └── dashboard-*.html   # Dashboards
│
├── DEPLOY_HOSTINGER.md    # Guia de deploy
├── setup.sh               # Script de setup
└── README.md              # Este arquivo
```

## 🌐 API Endpoints

### Autenticação
- `POST /api/auth/login` - Login
- `POST /api/auth/register` - Cadastro
- `GET /api/auth/profile` - Perfil do usuário

### Empresas
- `GET /api/companies` - Listar empresas
- `GET /api/companies/search` - Busca avançada
- `GET /api/companies/:id` - Detalhes da empresa
- `POST /api/companies` - Criar empresa (apenas master)

### Pagamentos
- `POST /api/payments/pix` - Criar pagamento PIX
- `GET /api/payments/status/:id` - Status do pagamento
- `GET /api/payments/me` - Histórico de pagamentos

### Avaliações
- `POST /api/reviews` - Criar avaliação
- `GET /api/reviews/empresa/:id` - Avaliações da empresa
- `GET /api/reviews/me` - Minhas avaliações

## 🚀 Deploy na Hostinger

### Pré-requisitos
- Conta Hostinger com suporte a Node.js
- Banco MySQL
- Domínio (opcional)

### Passo a passo
1. **Siga o guia completo:** [DEPLOY_HOSTINGER.md](DEPLOY_HOSTINGER.md)
2. **Configure** as variáveis de ambiente
3. **Upload** dos arquivos via FTP/File Manager
4. **Configure** o reverse proxy

### Comandos úteis
```bash
# Deploy via FTP
# Upload das pastas backend/ e frontend/

# Deploy via SSH
ssh usuario@seudominio.com
cd domains/seudominio.com
git clone seu-repositorio .
cd backend
npm install
npm start
```

## 🛠️ Desenvolvimento

### Comandos disponíveis
```bash
# Desenvolvimento
npm run dev          # Servidor com nodemon

# Produção  
npm start            # Servidor production
npm run build        # Build do projeto

# Banco de dados
npm run db:reset     # Reset do banco (cuidado!)
npm run db:seed      # Popular com dados de teste
```

### Estrutura de Desenvolvimento
```bash
backend/
├── src/
│   ├── controllers/     # Lógica de cada entidade
│   ├── models/          # Definições do banco
│   ├── routes/          # Definições de rotas
│   ├── middleware/      # Autenticação, validação
│   └── config/          # Database, inicialização
```

## 🔒 Segurança

### Implementado
- ✅ Autenticação JWT
- ✅ Hash de senhas com bcrypt
- ✅ Validação de entrada
- ✅ Rate limiting
- ✅ CORS configurado
- ✅ Prepared statements SQL

### Recomendações de Produção
- Use HTTPS em produção
- Configure firewall
- Monitoramento de logs
- Backup regular
- Atualizações de segurança

## 📞 Suporte

### Documentação
- [Guia de Deploy](DEPLOY_HOSTINGER.md)
- [Configuração de Ambiente](backend/.env.example)
- [Script de Setup](setup.sh)

### Troubleshooting
1. **Erro de conexão com banco:** Verifique `.env`
2. **Erro Mercado Pago:** Verifique credenciais
3. **Erro de porta:** Verifique se porta 3000 está livre

### Contato
- **Issues:** [GitHub Issues](https://github.com/seu-usuario/tem-de-tudo/issues)
- **Documentação:** Consulte os arquivos `.md`

## 📊 Status do Projeto

### ✅ Concluído
- [x] Sistema de autenticação
- [x] API REST completa
- [x] Integração Mercado Pago
- [x] Sistema de avaliações
- [x] Catálogo de empresas
- [x] Dashboards responsivos
- [x] Documentação completa

### 🚀 Próximas Features
- [ ] App mobile (React Native)
- [ ] Push notifications
- [ ] Sistema de cupons
- [ ] Relatórios avançados
- [ ] Integração com WhatsApp
- [ ] Múltiplos idiomas

## 📝 Licença

Este projeto é para uso educacional e comercial. Consulte a licença para detalhes.

## 👨‍💻 Desenvolvido por

**Marcus** - Desenvolvedor PHP Pleno

---

**⭐ Se este projeto foi útil, deixe uma estrela no GitHub!**

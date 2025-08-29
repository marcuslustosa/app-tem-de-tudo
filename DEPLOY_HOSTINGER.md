# 🚀 Deploy do Sistema "Tem de Tudo" na Hostinger

## 📋 Pré-requisitos

1. **Conta Hostinger** com plano que suporte:
   - Node.js
   - MySQL
   - Domínio próprio (opcional)

2. **Credenciais necessárias:**
   - Acesso FTP/SSH ao servidor
   - Credenciais do banco de dados MySQL
   - Chaves API do Mercado Pago

## 🔧 Configuração do Ambiente

### 1. Configurar Banco de Dados MySQL

1. Acessar o **Painel de Controle da Hostinger**
2. Ir em **Bancos de Dados → MySQL**
3. Criar novo banco de dados:
   - Nome do banco: `temdetudo_db`
   - Usuário: `temdetudo_user`
   - Senha: `[senha_forte]`

4. Anotar as credenciais:
   - Host do MySQL
   - Nome do banco
   - Usuário
   - Senha

### 2. Configurar Variáveis de Ambiente

Criar arquivo `.env` na raiz do projeto:

```env
# Banco de Dados
DB_HOST=localhost
DB_PORT=3306
DB_NAME=temdetudo_db
DB_USER=temdetudo_user
DB_PASS=sua_senha_aqui

# JWT
JWT_SECRET=seu_jwt_secret_super_seguro_aqui
JWT_EXPIRE=7d

# Mercado Pago
MP_ACCESS_TOKEN=TEST-SEU_ACCESS_TOKEN_DO_MERCADO_PAGO
MP_PUBLIC_KEY=TEST-SUA_PUBLIC_KEY_DO_MERCADO_PAGO

# Servidor
PORT=3000
NODE_ENV=production

# URL da aplicação
APP_URL=https://seudominio.com
FRONTEND_URL=https://seudominio.com

# Uploads (opcional)
UPLOAD_PATH=./uploads
MAX_FILE_SIZE=10485760
```

### 3. Configurar Mercado Pago

1. Acessar [Mercado Pago Developers](https://www.mercadopago.com.br/developers)
2. Criar aplicação
3. Obter:
   - Access Token
   - Public Key
4. Configurar Webhooks para pagamentos

## 📦 Preparação para Deploy

### 1. Instalar Dependências

```bash
cd backend
npm install --production
```

### 2. Build do Projeto (se necessário)

```bash
# Se usar TypeScript ou precisa de build
npm run build
```

### 3. Testar Localmente

```bash
# Configurar .env primeiro
npm start
```

## 🚀 Deploy na Hostinger

### Opção 1: Via FTP/File Manager

1. **Acessar File Manager** no painel da Hostinger
2. **Upload de arquivos:**
   - Upload da pasta `backend/` para `domínio.com/backend/`
   - Upload da pasta `frontend/` para `domínio.com/`

3. **Estrutura final:**
```
public_html/
├── index.html          (frontend/index.html)
├── catalogo.html       (frontend/catalogo.html)
├── dashboard-*.html    (frontend/dashboard-*.html)
├── css/                (frontend/css/)
├── js/                 (frontend/js/)
├── backend/
│   ├── src/
│   ├── package.json
│   ├── server.js
│   └── .env
```

### Opção 2: Via SSH/Git (Recomendado)

1. **Acessar SSH da Hostinger:**
```bash
ssh usuario@seudominio.com
```

2. **Clonar repositório:**
```bash
cd domains/seudominio.com
git clone https://github.com/seu-usuario/tem-de-tudo.git .
```

3. **Instalar dependências:**
```bash
cd backend
npm install --production
```

4. **Configurar .env:**
```bash
cp .env.example .env
nano .env  # Editar com suas credenciais
```

### Opção 3: Via Panel de Node.js (Se disponível)

1. No painel da Hostinger, ir em **Node.js**
2. Configurar:
   - Pasta da aplicação: `backend/`
   - Arquivo de entrada: `server.js`
   - Porta: `3000`
3. Adicionar variáveis de ambiente no painel

## ⚙️ Configuração do Servidor

### 1. Configurar Reverse Proxy (Apache/Nginx)

**Apache (.htaccess):**
```apache
RewriteEngine On
RewriteRule ^api/(.*)$ http://localhost:3000/api/$1 [P]
RewriteRule ^$ http://localhost:3000/ [P]
```

**Nginx:**
```nginx
location /api/ {
    proxy_pass http://localhost:3000;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection 'upgrade';
    proxy_set_header Host $host;
    proxy_cache_bypass $http_upgrade;
}

location / {
    proxy_pass http://localhost:3000;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection 'upgrade';
    proxy_set_header Host $host;
    proxy_cache_bypass $http_upgrade;
}
```

### 2. Configurar SSL/HTTPS

1. No painel da Hostinger, ativar **SSL Gratuito**
2. Forçar HTTPS no .htaccess:
```apache
RewriteEngine On
RewriteCond %{HTTPS} off
RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
```

## 🐳 Docker (Opcional)

Criar `docker-compose.yml` para deploy:

```yaml
version: '3.8'
services:
  app:
    build: ./backend
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
    volumes:
      - ./uploads:/app/uploads
    depends_on:
      - db
    restart: unless-stopped

  db:
    image: mysql:8.0
    environment:
      MYSQL_ROOT_PASSWORD: rootpassword
      MYSQL_DATABASE: temdetudo_db
      MYSQL_USER: temdetudo_user
      MYSQL_PASSWORD: userpassword
    volumes:
      - db_data:/var/lib/mysql
    restart: unless-stopped

volumes:
  db_data:
```

## 🔍 Pós-Deploy

### 1. Testar Aplicação

```bash
# Testar API
curl https://seudominio.com/api/health

# Testar frontend
# Acessar https://seudominio.com no navegador
```

### 2. Configurar Cron Jobs (Opcional)

Para tarefas agendadas como:
- Limpeza de tokens expirados
- Atualização de status de pagamentos
- Backup do banco

**Exemplo de cron:**
```bash
# Diariamente às 2h
0 2 * * * curl -X POST https://seudominio.com/api/cron/daily-cleanup
```

### 3. Monitoramento

Configurar:
- **Uptime monitoring** (UptimeRobot)
- **Error tracking** (Sentry)
- **Performance monitoring** (Google Analytics)

## 🛠️ Troubleshooting

### Problemas Comuns:

1. **Erro de permissão:**
```bash
chmod -R 755 backend/
chown -R www-data:www-data backend/
```

2. **Porta em uso:**
```bash
# Verificar processos
ps aux | grep node
# Matar processo
kill -9 PID_DO_PROCESSO
```

3. **Erro de banco:**
- Verificar credenciais no .env
- Testar conexão com:
```bash
mysql -h HOST -u USER -p
```

4. **Erro de memória:**
```bash
# Aumentar memória do Node.js
NODE_OPTIONS="--max-old-space-size=4096" npm start
```

## 📞 Suporte

### Logs da Aplicação:
```bash
# Logs do Node.js
tail -f /var/log/nodejs/app.log

# Logs de erro
tail -f /var/log/apache2/error.log
```

### Contatos:
- **Suporte Hostinger:** [https://support.hostinger.com](https://support.hostinger.com)
- **Documentação Mercado Pago:** [https://www.mercadopago.com.br/developers](https://www.mercadopago.com.br/developers)

## 🔒 Segurança

### Recomendações:

1. **Atualizar regularmente:**
```bash
npm audit fix
```

2. **Backup automático:**
- Configurar backup diário do banco
- Backup dos uploads

3. **Monitorar acesso:**
- Logs de acesso
- Tentativas de login

4. **SSL/TLS:**
- Manecer certificado SSL atualizado
- Forçar HTTPS

## 🚀 Próximos Passos

1. **Testar todas funcionalidades:**
   - ✅ Cadastro de usuários/empresas
   - ✅ Login e autenticação
   - ✅ Pagamentos com Mercado Pago
   - ✅ Sistema de avaliações
   - ✅ Dashboards

2. **Otimizar performance:**
   - CDN para arquivos estáticos
   - Cache de consultas
   - Otimização de imagens

3. **Scalability:**
   - Load balancing
   - Database replication
   - Caching com Redis

4. **Monitoring:**
   - Logs centralizados
   - Alertas de performance
   - Métricas de uso

---

**📞 Precisa de ajuda?** 
Entre em contato com o suporte da Hostinger ou consulte a documentação oficial.

#!/bin/bash

# Script de setup para o sistema Tem de Tudo
# Este script ajuda na configuração inicial do projeto

echo "🚀 Iniciando setup do sistema Tem de Tudo..."
echo "============================================="

# Verificar se Node.js está instalado
if ! command -v node &> /dev/null; then
    echo "❌ Node.js não está instalado. Por favor, instale Node.js 16+ primeiro."
    echo "📖 Visite: https://nodejs.org/"
    exit 1
fi

# Verificar se npm está instalado
if ! command -v npm &> /dev/null; then
    echo "❌ npm não está instalado."
    exit 1
fi

echo "✅ Node.js e npm verificados"
echo "📦 Versão do Node: $(node --version)"
echo "📦 Versão do npm: $(npm --version)"

# Verificar se MySQL está disponível (opcional)
echo "🔍 Verificando MySQL..."
if command -v mysql &> /dev/null; then
    echo "✅ MySQL encontrado"
else
    echo "⚠️  MySQL não encontrado. Você precisará configurar o banco manualmente."
fi

# Instalar dependências do backend
echo "📦 Instalando dependências do backend..."
cd backend

if npm install; then
    echo "✅ Dependências do backend instaladas com sucesso"
else
    echo "❌ Erro ao instalar dependências do backend"
    exit 1
fi

cd ..

# Verificar arquivo .env
if [ ! -f "backend/.env" ]; then
    echo "📝 Criando arquivo .env a partir do exemplo..."
    cp backend/.env.example backend/.env
    echo "✅ Arquivo .env criado"
    echo "⚠️  IMPORTANTE: Edite o arquivo backend/.env com suas configurações"
else
    echo "✅ Arquivo .env já existe"
fi

# Verificar se o banco está configurado
echo "🔍 Verificando configuração do banco de dados..."
if grep -q "DB_NAME=temdetudo_db" backend/.env && grep -q "DB_PASS=sua_senha_mysql_aqui" backend/.env; then
    echo "⚠️  Configure as credenciais do banco no arquivo backend/.env"
fi

# Verificar Mercado Pago
echo "🔍 Verificando configuração do Mercado Pago..."
if grep -q "MP_ACCESS_TOKEN=TEST-SEU_ACCESS_TOKEN" backend/.env; then
    echo "⚠️  Configure as credenciais do Mercado Pago no arquivo backend/.env"
    echo "📖 Visite: https://www.mercadopago.com.br/developers"
fi

# Dar permissões necessárias
echo "🔒 Configurando permissões..."
chmod +x backend/server.js 2>/dev/null || true

echo ""
echo "============================================="
echo "✅ Setup concluído!"
echo ""
echo "📋 PRÓXIMOS PASSOS:"
echo "1. Edite o arquivo backend/.env com suas configurações"
echo "2. Configure o banco de dados MySQL"
echo "3. Obtenha as credenciais do Mercado Pago"
echo "4. Execute: cd backend && npm run dev"
echo ""
echo "🔑 USUÁRIOS DE TESTE:"
echo "   Master: admin@temdetudo.com / 123456"
echo "   Usuário: usuario@teste.com / 123456"
echo "   Empresa: empresa@teste.com / 123456"
echo ""
echo "🌐 URL local: http://localhost:3000"
echo "============================================="

const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const { initDatabase } = require('./src/config/initDatabase');

// Configurar variáveis de ambiente
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Servir arquivos estáticos (para o frontend em produção)
app.use(express.static(path.join(__dirname, '../frontend')));

// Servir uploads
const { serveUploads } = require('./src/middleware/upload');
app.use('/uploads', serveUploads);

// Rotas da API
app.use('/api/auth', require('./src/routes/auth'));
app.use('/api/users', require('./src/routes/users'));
app.use('/api/companies', require('./src/routes/companies'));
app.use('/api/transactions', require('./src/routes/transactions'));
app.use('/api/payments', require('./src/routes/payments'));
app.use('/api/qrcodes', require('./src/routes/qrcodes'));
app.use('/api/reviews', require('./src/routes/reviews'));
app.use('/api/uploads', require('./src/routes/uploads'));

// Rota de saúde da API
app.get('/api/health', (req, res) => {
    res.json({ 
        success: true, 
        message: 'API Tem de Tudo está funcionando!',
        timestamp: new Date().toISOString()
    });
});

// Rota padrão para o frontend
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

// Middleware de erro
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ 
        success: false, 
        message: 'Erro interno do servidor',
        error: process.env.NODE_ENV === 'development' ? err.message : {}
    });
});

// Rota não encontrada
app.use('*', (req, res) => {
    res.status(404).json({ 
        success: false, 
        message: 'Rota não encontrada' 
    });
});

// Inicializar servidor
const startServer = async () => {
    try {
        // Inicializar banco de dados
        await initDatabase();
        
        // Iniciar servidor
        app.listen(PORT, () => {
            console.log('🚀 Servidor Tem de Tudo iniciado!');
            console.log(`📍 Porta: ${PORT}`);
            console.log(`📊 Ambiente: ${process.env.NODE_ENV || 'development'}`);
            console.log(`🌐 URL: http://localhost:${PORT}`);
            console.log('🔑 Usuários de teste:');
            console.log('   Master: admin@temdetudo.com / 123456');
            console.log('   Usuário: usuario@teste.com / 123456');
            console.log('   Empresa: empresa@teste.com / 123456');
        });
    } catch (error) {
        console.error('❌ Falha ao iniciar servidor:', error);
        process.exit(1);
    }
};

startServer();

module.exports = app;

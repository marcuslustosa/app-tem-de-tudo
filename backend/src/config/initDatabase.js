 const { sequelize, testConnection } = require('./database');
const { User, Company, Transaction, Payment } = require('../models');

const initDatabase = async () => {
    try {
        // Testar conexão
        await testConnection();
        
        // Sincronizar modelos com o banco
        console.log('🔄 Sincronizando modelos com o banco de dados...');
        await sequelize.sync({ force: false, alter: true });
        console.log('✅ Modelos sincronizados com sucesso.');

        // Criar usuário master padrão se não existir
        await createDefaultMasterUser();

        console.log('🎉 Banco de dados inicializado com sucesso!');
        
    } catch (error) {
        console.error('❌ Erro ao inicializar banco de dados:', error);
        process.exit(1);
    }
};

const createDefaultMasterUser = async () => {
    try {
        const masterUser = await User.findOne({ where: { email: 'admin@temdetudo.com' } });
        
        if (!masterUser) {
            await User.create({
                nome: 'Administrador Master',
                email: 'admin@temdetudo.com',
                senha: '123456', // Senha será hasheada pelo hook
                tipo: 'master',
                status: 'ativo',
                saldo: 0,
                pontos: 0,
                foto_perfil: '/uploads/profiles/admin-profile.jpg'
            });
            console.log('👑 Usuário master padrão criado: admin@temdetudo.com / 123456');
        }

        // Criar usuário de teste
        const testUser = await User.findOne({ where: { email: 'usuario@teste.com' } });
        if (!testUser) {
            await User.create({
                nome: 'João Silva',
                email: 'usuario@teste.com',
                senha: '123456',
                tipo: 'usuario',
                status: 'ativo',
                saldo: 125.50,
                pontos: 1250,
                foto_perfil: '/uploads/profiles/joao-silva-profile.jpg',
                cpf: '987.654.321-00',
                telefone: '(11) 98888-8888'
            });
            console.log('👤 Usuário teste criado: usuario@teste.com / 123456');
        }

        // Criar empresa de teste
        const testCompany = await Company.findOne({ where: { email: 'empresa@teste.com' } });
        if (!testCompany) {
            await Company.create({
                nome: 'Restaurante do João',
                email: 'empresa@teste.com',
                cnpj: '12.345.678/0001-90',
                categoria: 'alimentacao',
                endereco: 'Rua das Flores, 123',
                cidade: 'São Paulo',
                estado: 'SP',
                cep: '01234-567',
                telefone: '(11) 3777-1234',
                descricao: 'Restaurante especializado em comida caseira e pratos típicos brasileiros. Ambiente familiar e aconchegante.',
                logo: '/uploads/logos/restaurante-joao-logo.png',
                fotos: [
                    '/uploads/companies/restaurante-joao-fachada.jpg',
                    '/uploads/companies/restaurante-joao-interna-1.jpg',
                    '/uploads/companies/restaurante-joao-pratos-1.jpg'
                ],
                horario_funcionamento: {
                    segunda: { aberto: true, inicio: '11:00', fim: '22:00' },
                    terca: { aberto: true, inicio: '11:00', fim: '22:00' },
                    quarta: { aberto: true, inicio: '11:00', fim: '22:00' },
                    quinta: { aberto: true, inicio: '11:00', fim: '22:00' },
                    sexta: { aberto: true, inicio: '11:00', fim: '23:00' },
                    sabado: { aberto: true, inicio: '11:00', fim: '23:00' },
                    domingo: { aberto: true, inicio: '11:00', fim: '21:00' }
                },
                redes_sociais: {
                    instagram: 'https://instagram.com/restaurantedojoao',
                    facebook: 'https://facebook.com/restaurantedojoao'
                },
                nota_media: 4.8,
                total_avaliacoes: 125,
                status: 'ativo',
                data_aprovacao: new Date(),
                latitude: -23.550520,
                longitude: -46.633308,
                raio_entrega: 5,
                taxa_entrega: 5.00,
                tempo_medio_entrega: 40,
                destaque: true,
                visualizacoes: 256,
                senha: '123456',
                senha_temporaria: false
            });
            console.log('🏢 Empresa teste criada: empresa@teste.com');
        }

        // Criar segunda empresa de exemplo
        const secondCompany = await Company.findOne({ where: { email: 'contato@boutique.com' } });
        if (!secondCompany) {
            await Company.create({
                nome: 'Boutique Fashion',
                email: 'contato@boutique.com',
                cnpj: '98.765.432/0001-10',
                telefone: '(11) 3666-5678',
                categoria: 'varejo',
                endereco: 'Avenida Paulista, 1000',
                cidade: 'São Paulo',
                estado: 'SP',
                cep: '01310-100',
                descricao: 'Loja de roupas moderna com as últimas tendências da moda. Descontos especiais para clientes do programa de fidelidade.',
                logo: '/uploads/logos/boutique-fashion-logo.png',
                fotos: [
                    '/uploads/companies/boutique-fashion-fachada.jpg',
                    '/uploads/companies/boutique-fashion-interna-1.jpg',
                    '/uploads/companies/boutique-fashion-produtos-1.jpg'
                ],
                horario_funcionamento: {
                    segunda: { aberto: true, inicio: '10:00', fim: '19:00' },
                    terca: { aberto: true, inicio: '10:00', fim: '19:00' },
                    quarta: { aberto: true, inicio: '10:00', fim: '19:00' },
                    quinta: { aberto: true, inicio: '10:00', fim: '19:00' },
                    sexta: { aberto: true, inicio: '10:00', fim: '20:00' },
                    sabado: { aberto: true, inicio: '10:00', fim: '20:00' },
                    domingo: { aberto: false, inicio: '10:00', fim: '18:00' }
                },
                redes_sociais: {
                    instagram: 'https://instagram.com/boutiquefashion',
                    facebook: 'https://facebook.com/boutiquefashion'
                },
                nota_media: 4.6,
                total_avaliacoes: 89,
                status: 'ativo',
                data_aprovacao: new Date(),
                latitude: -23.561399,
                longitude: -46.655539,
                raio_entrega: 3,
                taxa_entrega: 8.00,
                tempo_medio_entrega: 25,
                destaque: true,
                visualizacoes: 189,
                senha: '123456',
                senha_temporaria: false
            });
            console.log('🏢 Segunda empresa criada: contato@boutique.com');
        }

    } catch (error) {
        console.error('Erro ao criar usuários padrão:', error);
    }
};

module.exports = { initDatabase };

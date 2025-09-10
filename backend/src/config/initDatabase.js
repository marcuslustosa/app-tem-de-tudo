const { sequelize, testConnection } = require('./database');
const { User, Company, Transaction, Payment } = require('../models');
const { seedCompanies } = require('../seeders/companies');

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

        // Popular banco com empresas fictícias
        await seedCompanies();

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

        // Criar mais empresas fictícias
        const companiesData = [
            {
                nome: 'Barbearia Estilo',
                email: 'contato@barbeariaestilo.com',
                cnpj: '23.456.789/0001-01',
                telefone: '(21) 88888-8888',
                categoria: 'beleza',
                endereco: 'Av. Central, 456',
                cidade: 'Rio de Janeiro',
                estado: 'RJ',
                cep: '20000-000',
                descricao: 'Cortes modernos e clássicos. Profissionais experientes com anos de atuação no mercado. Serviços completos de barba, cabelo e cuidados masculinos.',
                nota_media: 5.0,
                total_avaliacoes: 150,
                status: 'ativo',
                senha: '123456'
            },
            {
                nome: 'Supermercado Econômico',
                email: 'contato@economico.com',
                cnpj: '34.567.890/0001-12',
                telefone: '(31) 77777-7777',
                categoria: 'varejo',
                endereco: 'Rua do Comércio, 789',
                cidade: 'Belo Horizonte',
                estado: 'MG',
                cep: '30000-000',
                descricao: 'Produtos de qualidade com os melhores preços. Entrega rápida e atendimento personalizado. Variedade completa de alimentos, limpeza e higiene.',
                nota_media: 4.2,
                total_avaliacoes: 200,
                status: 'ativo',
                senha: '123456'
            },
            {
                nome: 'Clínica Saúde Total',
                email: 'contato@saudetotal.com',
                cnpj: '45.678.901/0001-23',
                telefone: '(51) 66666-6666',
                categoria: 'saude',
                endereco: 'Av. Saúde, 321',
                cidade: 'Porto Alegre',
                estado: 'RS',
                cep: '90000-000',
                descricao: 'Cuidados médicos completos com equipe especializada. Consultas e exames com tecnologia avançada. Atendimento humanizado e infraestrutura moderna.',
                nota_media: 4.7,
                total_avaliacoes: 180,
                status: 'ativo',
                senha: '123456'
            },
            {
                nome: 'Escola de Inglês Global',
                email: 'contato@inglesglobal.com',
                cnpj: '56.789.012/0001-34',
                telefone: '(41) 55555-5555',
                categoria: 'educacao',
                endereco: 'Rua do Conhecimento, 654',
                cidade: 'Curitiba',
                estado: 'PR',
                cep: '80000-000',
                descricao: 'Aprenda inglês de forma prática e divertida. Professores nativos e metodologia comprovada. Cursos para todos os níveis e idades.',
                nota_media: 4.9,
                total_avaliacoes: 120,
                status: 'ativo',
                senha: '123456'
            },
            {
                nome: 'Oficina Mecânica Rápida',
                email: 'contato@oficinarapida.com',
                cnpj: '67.890.123/0001-45',
                telefone: '(71) 44444-4444',
                categoria: 'servicos',
                endereco: 'Av. Industrial, 987',
                cidade: 'Salvador',
                estado: 'BA',
                cep: '40000-000',
                descricao: 'Serviços de manutenção e reparo automotivo. Peças originais e garantia em todos os serviços. Atendimento rápido e preços justos.',
                nota_media: 4.3,
                total_avaliacoes: 95,
                status: 'ativo',
                senha: '123456'
            },
            {
                nome: 'Padaria Sabor',
                email: 'contato@padariasabor.com',
                cnpj: '78.901.234/0001-56',
                telefone: '(81) 33333-3333',
                categoria: 'alimentacao',
                endereco: 'Rua dos Pães, 147',
                cidade: 'Recife',
                estado: 'PE',
                cep: '50000-000',
                descricao: 'Pães frescos, bolos e doces artesanais. Ingredientes selecionados para o melhor sabor. Cafeteria completa com ambiente agradável.',
                nota_media: 4.6,
                total_avaliacoes: 160,
                status: 'ativo',
                senha: '123456'
            },
            {
                nome: 'Academia FitLife',
                email: 'contato@fitlife.com',
                cnpj: '89.012.345/0001-67',
                telefone: '(61) 22222-2222',
                categoria: 'saude',
                endereco: 'Av. Fitness, 258',
                cidade: 'Brasília',
                estado: 'DF',
                cep: '70000-000',
                descricao: 'Equipamentos modernos e instrutores qualificados. Programas personalizados para sua saúde. Ambiente motivador e aulas coletivas.',
                nota_media: 4.8,
                total_avaliacoes: 210,
                status: 'ativo',
                senha: '123456'
            },
            {
                nome: 'Pet Shop Amigo',
                email: 'contato@petshopamigo.com',
                cnpj: '90.123.456/0001-78',
                telefone: '(85) 11111-1111',
                categoria: 'servicos',
                endereco: 'Rua dos Animais, 369',
                cidade: 'Fortaleza',
                estado: 'CE',
                cep: '60000-000',
                descricao: 'Produtos e serviços para seu pet. Alimentação, higiene e cuidados veterinários. Banho, tosa e consultas veterinárias.',
                nota_media: 4.4,
                total_avaliacoes: 140,
                status: 'ativo',
                senha: '123456'
            },
            {
                nome: 'Livraria Leitura',
                email: 'contato@livrarialeitura.com',
                cnpj: '01.234.567/0001-89',
                telefone: '(92) 00000-0000',
                categoria: 'educacao',
                endereco: 'Praça da Cultura, 741',
                cidade: 'Manaus',
                estado: 'AM',
                cep: '69000-000',
                descricao: 'Livros, revistas e materiais escolares. Ambiente acolhedor para amantes da leitura. Eventos literários e espaço para estudos.',
                nota_media: 4.5,
                total_avaliacoes: 175,
                status: 'ativo',
                senha: '123456'
            }
        ];

        for (const companyData of companiesData) {
            const existingCompany = await Company.findOne({ where: { email: companyData.email } });
            if (!existingCompany) {
                await Company.create(companyData);
                console.log(`🏢 Empresa criada: ${companyData.email}`);
            }
        }

    } catch (error) {
        console.error('Erro ao criar usuários padrão:', error);
    }
};

module.exports = { initDatabase };

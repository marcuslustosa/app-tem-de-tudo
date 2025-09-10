const { Company } = require('../models');

const companiesData = [
    {
        nome: 'Restaurante Delícias',
        categoria: 'Alimentação',
        endereco: 'Rua das Flores, 123',
        cidade: 'São Paulo',
        estado: 'SP',
        telefone: '(11) 99999-9999',
        email: 'contato@delicias.com',
        cnpj: '12.345.678/0001-90',
        descricao: 'Comida italiana autêntica com ingredientes frescos. Ambiente acolhedor e atendimento excepcional. Oferecemos pratos tradicionais como pizza napolitana, pasta fresca e risotos deliciosos.',
        site: 'https://delicias.com',
        instagram: '@delicias_sp',
        facebook: 'fb.com/delicias',
        status: 'ativo'
    },
    {
        nome: 'Barbearia Estilo',
        categoria: 'Beleza',
        endereco: 'Av. Central, 456',
        cidade: 'Rio de Janeiro',
        estado: 'RJ',
        telefone: '(21) 88888-8888',
        email: 'contato@barbeariaestilo.com',
        cnpj: '23.456.789/0001-01',
        descricao: 'Cortes modernos e clássicos. Profissionais experientes com anos de atuação no mercado. Serviços completos de barba, cabelo e cuidados masculinos.',
        site: 'https://barbeariaestilo.com',
        instagram: '@barbeariaestilo',
        facebook: 'fb.com/barbeariaestilo',
        status: 'ativo'
    },
    {
        nome: 'Supermercado Econômico',
        categoria: 'Varejo',
        endereco: 'Rua do Comércio, 789',
        cidade: 'Belo Horizonte',
        estado: 'MG',
        telefone: '(31) 77777-7777',
        email: 'contato@economico.com',
        cnpj: '34.567.890/0001-12',
        descricao: 'Produtos de qualidade com os melhores preços. Entrega rápida e atendimento personalizado. Variedade completa de alimentos, limpeza e higiene.',
        site: 'https://economico.com',
        instagram: '@economico_bh',
        facebook: 'fb.com/economico',
        status: 'ativo'
    },
    {
        nome: 'Clínica Saúde Total',
        categoria: 'Saúde',
        endereco: 'Av. Saúde, 321',
        cidade: 'Porto Alegre',
        estado: 'RS',
        telefone: '(51) 66666-6666',
        email: 'contato@saudetotal.com',
        cnpj: '45.678.901/0001-23',
        descricao: 'Cuidados médicos completos com equipe especializada. Consultas e exames com tecnologia avançada. Atendimento humanizado e infraestrutura moderna.',
        site: 'https://saudetotal.com',
        instagram: '@saudetotal',
        facebook: 'fb.com/saudetotal',
        status: 'ativo'
    },
    {
        nome: 'Escola de Inglês Global',
        categoria: 'Educação',
        endereco: 'Rua do Conhecimento, 654',
        cidade: 'Curitiba',
        estado: 'PR',
        telefone: '(41) 55555-5555',
        email: 'contato@inglesglobal.com',
        cnpj: '56.789.012/0001-34',
        descricao: 'Aprenda inglês de forma prática e divertida. Professores nativos e metodologia comprovada. Cursos para todos os níveis e idades.',
        site: 'https://inglesglobal.com',
        instagram: '@inglesglobal',
        facebook: 'fb.com/inglesglobal',
        status: 'ativo'
    },
    {
        nome: 'Oficina Mecânica Rápida',
        categoria: 'Serviços',
        endereco: 'Av. Industrial, 987',
        cidade: 'Salvador',
        estado: 'BA',
        telefone: '(71) 44444-4444',
        email: 'contato@oficinarapida.com',
        cnpj: '67.890.123/0001-45',
        descricao: 'Serviços de manutenção e reparo automotivo. Peças originais e garantia em todos os serviços. Atendimento rápido e preços justos.',
        site: 'https://oficinarapida.com',
        instagram: '@oficinarapida',
        facebook: 'fb.com/oficinarapida',
        status: 'ativo'
    },
    {
        nome: 'Padaria Sabor',
        categoria: 'Alimentação',
        endereco: 'Rua dos Pães, 147',
        cidade: 'Recife',
        estado: 'PE',
        telefone: '(81) 33333-3333',
        email: 'contato@padariasabor.com',
        cnpj: '78.901.234/0001-56',
        descricao: 'Pães frescos, bolos e doces artesanais. Ingredientes selecionados para o melhor sabor. Cafeteria completa com ambiente agradável.',
        site: 'https://padariasabor.com',
        instagram: '@padariasabor',
        facebook: 'fb.com/padariasabor',
        status: 'ativo'
    },
    {
        nome: 'Academia FitLife',
        categoria: 'Saúde',
        endereco: 'Av. Fitness, 258',
        cidade: 'Brasília',
        estado: 'DF',
        telefone: '(61) 22222-2222',
        email: 'contato@fitlife.com',
        cnpj: '89.012.345/0001-67',
        descricao: 'Equipamentos modernos e instrutores qualificados. Programas personalizados para sua saúde. Ambiente motivador e aulas coletivas.',
        site: 'https://fitlife.com',
        instagram: '@fitlife_df',
        facebook: 'fb.com/fitlife',
        status: 'ativo'
    },
    {
        nome: 'Pet Shop Amigo',
        categoria: 'Serviços',
        endereco: 'Rua dos Animais, 369',
        cidade: 'Fortaleza',
        estado: 'CE',
        telefone: '(85) 11111-1111',
        email: 'contato@petshopamigo.com',
        cnpj: '90.123.456/0001-78',
        descricao: 'Produtos e serviços para seu pet. Alimentação, higiene e cuidados veterinários. Banho, tosa e consultas veterinárias.',
        site: 'https://petshopamigo.com',
        instagram: '@petshopamigo',
        facebook: 'fb.com/petshopamigo',
        status: 'ativo'
    },
    {
        nome: 'Livraria Leitura',
        categoria: 'Educação',
        endereco: 'Praça da Cultura, 741',
        cidade: 'Manaus',
        estado: 'AM',
        telefone: '(92) 00000-0000',
        email: 'contato@livrarialeitura.com',
        cnpj: '01.234.567/0001-89',
        descricao: 'Livros, revistas e materiais escolares. Ambiente acolhedor para amantes da leitura. Eventos literários e espaço para estudos.',
        site: 'https://livrarialeitura.com',
        instagram: '@livrarialeitura',
        facebook: 'fb.com/livrarialeitura',
        status: 'ativo'
    }
];

async function seedCompanies() {
    try {
        console.log('Inserindo empresas fictícias...');

        for (const companyData of companiesData) {
            const [company, created] = await Company.findOrCreate({
                where: { email: companyData.email },
                defaults: companyData
            });

            if (created) {
                console.log(`Empresa ${company.nome} criada com sucesso.`);
            } else {
                console.log(`Empresa ${company.nome} já existe.`);
            }
        }

        console.log('Seed de empresas concluído.');
    } catch (error) {
        console.error('Erro ao executar seed de empresas:', error);
    }
}

module.exports = seedCompanies;

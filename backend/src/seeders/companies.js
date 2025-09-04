const { Company, User } = require('../models');
const bcrypt = require('bcryptjs');

const companiesData = [
  {
    nome: 'Café do Povo',
    email: 'contato@cafedopovo.com',
    telefone: '(11) 99999-0001',
    endereco: 'Rua das Flores, 123',
    cidade: 'São Paulo',
    estado: 'SP',
    cep: '01234-567',
    cnpj: '12.345.678/0001-01',
    descricao: 'Cafeteria tradicional com cafés especiais e doces artesanais. Ambiente acolhedor para encontros e trabalho.',
    categoria: 'alimentacao',
    logo: '/uploads/logos/cafe-povo.jpg',
    status: 'ativo',
    data_cadastro: new Date(),
    senha: 'senha123'
  },
  {
    nome: 'Livraria Central',
    email: 'vendas@livrariacentral.com',
    telefone: '(11) 99999-0002',
    endereco: 'Av. Paulista, 456',
    cidade: 'São Paulo',
    estado: 'SP',
    cep: '01310-100',
    cnpj: '12.345.678/0001-02',
    descricao: 'Maior livraria da região com livros nacionais e importados, seção infantil e espaço para eventos literários.',
    categoria: 'educacao',
    logo: '/uploads/logos/livraria-central.jpg',
    status: 'ativo',
    data_cadastro: new Date(),
    senha: 'senha123'
  },
  {
    nome: 'Academia FitLife',
    email: 'matricula@fitlife.com',
    telefone: '(11) 99999-0003',
    endereco: 'Rua dos Esportes, 789',
    cidade: 'São Paulo',
    estado: 'SP',
    cep: '05427-000',
    cnpj: '12.345.678/0001-03',
    descricao: 'Academia completa com equipamentos modernos, aulas de dança, pilates e musculação. Personal trainers especializados.',
    categoria: 'saude',
    logo: '/uploads/logos/fitlife.jpg',
    status: 'ativo',
    data_cadastro: new Date(),
    senha: 'senha123'
  },
  {
    nome: 'Pet Shop Amigo Fiel',
    email: 'contato@amigofiel.com',
    telefone: '(11) 99999-0004',
    endereco: 'Rua dos Animais, 321',
    cidade: 'São Paulo',
    estado: 'SP',
    cep: '05422-000',
    cnpj: '12.345.678/0001-04',
    descricao: 'Tudo para seu pet: rações premium, acessórios, banho e tosa, consultas veterinárias e produtos de higiene.',
    categoria: 'servicos',
    logo: '/uploads/logos/amigo-fiel.jpg',
    status: 'ativo',
    data_cadastro: new Date(),
    senha: 'senha123'
  },
  {
    nome: 'Restaurante Sabor Caseiro',
    email: 'reservas@saborcaseiro.com',
    telefone: '(11) 99999-0005',
    endereco: 'Rua da Gastronomia, 654',
    cidade: 'São Paulo',
    estado: 'SP',
    cep: '04543-000',
    cnpj: '12.345.678/0001-05',
    descricao: 'Restaurante familiar com pratos da culinária brasileira. Comida caseira feita com ingredientes frescos e selecionados.',
    categoria: 'alimentacao',
    logo: '/uploads/logos/sabor-caseiro.jpg',
    status: 'ativo',
    data_cadastro: new Date(),
    senha: 'senha123'
  },
  {
    nome: 'Salão Beleza Total',
    email: 'agendamento@belezatotal.com',
    telefone: '(11) 99999-0006',
    endereco: 'Av. da Beleza, 987',
    cidade: 'São Paulo',
    estado: 'SP',
    cep: '01415-000',
    cnpj: '12.345.678/0001-06',
    descricao: 'Salão completo de beleza com cortes, coloração, manicure, pedicure, massagens e tratamentos estéticos.',
    categoria: 'beleza',
    logo: '/uploads/logos/beleza-total.jpg',
    status: 'ativo',
    data_cadastro: new Date(),
    senha: 'senha123'
  },
  {
    nome: 'Oficina Mecânica Rápida',
    email: 'orcamento@mecanica.com',
    telefone: '(11) 99999-0007',
    endereco: 'Rua dos Mecânicos, 147',
    cidade: 'São Paulo',
    estado: 'SP',
    cep: '05075-000',
    cnpj: '12.345.678/0001-07',
    descricao: 'Oficina especializada em manutenção e reparos de veículos. Serviços rápidos e preços justos com garantia.',
    categoria: 'servicos',
    logo: '/uploads/logos/mecanica.jpg',
    status: 'ativo',
    data_cadastro: new Date(),
    senha: 'senha123'
  },
  {
    nome: 'Farmácia Saúde & Vida',
    email: 'contato@farmaciasaudvida.com',
    telefone: '(11) 99999-0008',
    endereco: 'Rua da Saúde, 258',
    cidade: 'São Paulo',
    estado: 'SP',
    cep: '04121-000',
    cnpj: '12.345.678/0001-08',
    descricao: 'Farmácia completa com medicamentos, perfumaria, higiene pessoal e produtos para bebês. Atendimento farmacêutico.',
    categoria: 'saude',
    logo: '/uploads/logos/farmacia.jpg',
    status: 'ativo',
    data_cadastro: new Date(),
    senha: 'senha123'
  },
  {
    nome: 'Padaria Pão Quente',
    email: 'vendas@paoquente.com',
    telefone: '(11) 99999-0009',
    endereco: 'Rua dos Padeiros, 369',
    cidade: 'São Paulo',
    estado: 'SP',
    cep: '01508-000',
    cnpj: '12.345.678/0001-09',
    descricao: 'Padaria artesanal com pães frescos, bolos, doces e salgados. Cafeteria com cafés especiais e sucos naturais.',
    categoria: 'alimentacao',
    logo: '/uploads/logos/pao-quente.jpg',
    status: 'ativo',
    data_cadastro: new Date(),
    senha: 'senha123'
  },
  {
    nome: 'Escola de Música Harmonia',
    email: 'matriculas@harmonia.com',
    telefone: '(11) 99999-0010',
    endereco: 'Rua das Artes, 741',
    cidade: 'São Paulo',
    estado: 'SP',
    cep: '01306-000',
    cnpj: '12.345.678/0001-10',
    descricao: 'Escola de música para todas as idades. Aulas de piano, violão, bateria, canto e teoria musical.',
    categoria: 'educacao',
    logo: '/uploads/logos/harmonia.jpg',
    status: 'ativo',
    data_cadastro: new Date(),
    senha: 'senha123'
  },
  {
    nome: 'Loja de Roupas Fashion',
    email: 'vendas@fashion.com',
    telefone: '(11) 99999-0011',
    endereco: 'Rua da Moda, 852',
    cidade: 'São Paulo',
    estado: 'SP',
    cep: '04547-000',
    cnpj: '12.345.678/0001-11',
    descricao: 'Loja de roupas e acessórios com as últimas tendências da moda. Marcas nacionais e importadas com preços acessíveis.',
    categoria: 'varejo',
    logo: '/uploads/logos/fashion.jpg',
    status: 'ativo',
    data_cadastro: new Date(),
    senha: 'senha123'
  },
  {
    nome: 'Clínica Odontológica Sorriso',
    email: 'agendamento@sorriso.com',
    telefone: '(11) 99999-0012',
    endereco: 'Av. dos Dentistas, 963',
    cidade: 'São Paulo',
    estado: 'SP',
    cep: '03086-000',
    cnpj: '12.345.678/0001-12',
    descricao: 'Clínica odontológica completa com tratamentos preventivos, restauradores e estéticos. Equipe especializada e equipamentos modernos.',
    categoria: 'saude',
    logo: '/uploads/logos/sorriso.jpg',
    status: 'ativo',
    data_cadastro: new Date(),
    senha: 'senha123'
  },
  {
    nome: 'Supermercado Econômico',
    email: 'contato@economico.com',
    telefone: '(11) 99999-0013',
    endereco: 'Rua das Compras, 159',
    cidade: 'São Paulo',
    estado: 'SP',
    cep: '02012-000',
    cnpj: '12.345.678/0001-13',
    descricao: 'Supermercado completo com produtos de qualidade e preços baixos. Hortifruti fresco, açougue, padaria e bazar.',
    categoria: 'alimentacao',
    logo: '/uploads/logos/economico.jpg',
    status: 'ativo',
    data_cadastro: new Date(),
    senha: 'senha123'
  },
  {
    nome: 'Auto Escola Veloz',
    email: 'matricula@veloz.com',
    telefone: '(11) 99999-0014',
    endereco: 'Rua dos Motoristas, 753',
    cidade: 'São Paulo',
    estado: 'SP',
    cep: '01153-000',
    cnpj: '12.345.678/0001-14',
    descricao: 'Auto escola com instrutores experientes e veículos modernos. Cursos teóricos e práticos para primeira habilitação.',
    categoria: 'educacao',
    logo: '/uploads/logos/veloz.jpg',
    status: 'ativo',
    data_cadastro: new Date(),
    senha: 'senha123'
  },
  {
    nome: 'Floricultura Jardim',
    email: 'pedidos@jardim.com',
    telefone: '(11) 99999-0015',
    endereco: 'Rua das Flores, 246',
    cidade: 'São Paulo',
    estado: 'SP',
    cep: '04011-000',
    cnpj: '12.345.678/0001-15',
    descricao: 'Floricultura especializada em arranjos florais, plantas ornamentais e decoração para eventos. Entrega em domicílio.',
    categoria: 'servicos',
    logo: '/uploads/logos/jardim.jpg',
    status: 'ativo',
    data_cadastro: new Date(),
    senha: 'senha123'
  },
  {
    nome: 'Churrascaria Gaúcha',
    email: 'reservas@gaucha.com',
    telefone: '(11) 99999-0016',
    endereco: 'Rua do Churrasco, 864',
    cidade: 'São Paulo',
    estado: 'SP',
    cep: '04538-000',
    cnpj: '12.345.678/0001-16',
    descricao: 'Churrascaria tradicional com carnes nobres, acompanhamentos e vinhos selecionados. Ambiente rústico e acolhedor.',
    categoria: 'alimentacao',
    logo: '/uploads/logos/gaucha.jpg',
    status: 'ativo',
    data_cadastro: new Date(),
    senha: 'senha123'
  },
  {
    nome: 'Academia de Idiomas Global',
    email: 'info@globalidiomas.com',
    telefone: '(11) 99999-0017',
    endereco: 'Av. das Línguas, 975',
    cidade: 'São Paulo',
    estado: 'SP',
    cep: '01246-000',
    cnpj: '12.345.678/0001-17',
    descricao: 'Escola de idiomas com cursos de inglês, espanhol, francês e alemão. Professores nativos e metodologias modernas.',
    categoria: 'educacao',
    logo: '/uploads/logos/global.jpg',
    status: 'ativo',
    data_cadastro: new Date(),
    senha: 'senha123'
  },
  {
    nome: 'Lavanderia Express',
    email: 'contato@express.com',
    telefone: '(11) 99999-0018',
    endereco: 'Rua da Limpeza, 531',
    cidade: 'São Paulo',
    estado: 'SP',
    cep: '05016-000',
    cnpj: '12.345.678/0001-18',
    descricao: 'Lavanderia self-service com máquinas modernas e produtos de qualidade. Lavagem, secagem e passadoria expressa.',
    categoria: 'servicos',
    logo: '/uploads/logos/express.jpg',
    status: 'ativo',
    data_cadastro: new Date(),
    senha: 'senha123'
  },
  {
    nome: 'Papelaria Escolar',
    email: 'vendas@escolar.com',
    telefone: '(11) 99999-0019',
    endereco: 'Rua dos Estudantes, 642',
    cidade: 'São Paulo',
    estado: 'SP',
    cep: '05303-000',
    cnpj: '12.345.678/0001-19',
    descricao: 'Papelaria completa com material escolar, livros didáticos, artigos de escritório e presentes. Atendimento especializado.',
    categoria: 'educacao',
    logo: '/uploads/logos/escolar.jpg',
    status: 'ativo',
    data_cadastro: new Date(),
    senha: 'senha123'
  },
  {
    nome: 'Barbearia Moderna',
    email: 'agendamento@moderna.com',
    telefone: '(11) 99999-0020',
    endereco: 'Rua dos Homens, 357',
    cidade: 'São Paulo',
    estado: 'SP',
    cep: '01311-000',
    cnpj: '12.345.678/0001-20',
    descricao: 'Barbearia moderna com cortes masculinos, barba, bigode e cuidados com a pele. Ambiente descontraído e produtos premium.',
    categoria: 'beleza',
    logo: '/uploads/logos/moderna.jpg',
    status: 'ativo',
    data_cadastro: new Date(),
    senha: 'senha123'
  }
];

async function seedCompanies() {
  try {
    console.log('Iniciando seed de empresas...');

    // Limpar empresas existentes
    await Company.destroy({ where: {} });

    // Limpar usuários de empresas existentes (exceto master)
    await User.destroy({ where: { tipo: 'empresa' } });

    // Inserir novas empresas e usuários
    for (const companyData of companiesData) {
      // Hash da senha
      const hashedPassword = await bcrypt.hash(companyData.senha, 12);

      // Criar usuário primeiro
      await User.create({
        nome: companyData.nome,
        email: companyData.email,
        telefone: companyData.telefone,
        senha: hashedPassword,
        tipo: 'empresa',
        status: 'ativo',
        data_cadastro: companyData.data_cadastro
      });

      // Criar empresa com o mesmo email
      const { senha, ...companyFields } = companyData;
      companyFields.senha = hashedPassword;
      await Company.create(companyFields);
    }

    console.log('Seed de empresas concluído com sucesso!');
    console.log(`Foram inseridas ${companiesData.length} empresas fictícias.`);
  } catch (error) {
    console.error('Erro durante o seed de empresas:', error);
    throw error;
  }
}

module.exports = { seedCompanies, companiesData };

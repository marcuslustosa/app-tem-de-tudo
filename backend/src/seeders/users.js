const { User } = require('../models');
const bcrypt = require('bcryptjs');

const usersData = [
  {
    nome: 'Administrador Master',
    email: 'admin@temdetudo.com',
    senha: '123456',
    tipo: 'master',
    status: 'ativo',
    data_cadastro: new Date()
  },
  {
    nome: 'João Silva',
    email: 'usuario@teste.com',
    cpf: '123.456.789-00',
    telefone: '(11) 99999-0001',
    senha: '123456',
    tipo: 'usuario',
    status: 'ativo',
    saldo: 125.50,
    pontos: 1250,
    data_cadastro: new Date()
  },
  {
    nome: 'Maria Santos',
    email: 'maria.santos@email.com',
    cpf: '234.567.890-11',
    telefone: '(11) 99999-0003',
    senha: '123456',
    tipo: 'usuario',
    status: 'ativo',
    saldo: 89.75,
    pontos: 897,
    data_cadastro: new Date()
  },
  {
    nome: 'Pedro Oliveira',
    email: 'pedro.oliveira@email.com',
    cpf: '345.678.901-22',
    telefone: '(11) 99999-0004',
    senha: '123456',
    tipo: 'usuario',
    status: 'ativo',
    saldo: 67.30,
    pontos: 673,
    data_cadastro: new Date()
  },
  {
    nome: 'Ana Costa',
    email: 'ana.costa@email.com',
    cpf: '456.789.012-33',
    telefone: '(11) 99999-0005',
    senha: '123456',
    tipo: 'usuario',
    status: 'ativo',
    saldo: 234.80,
    pontos: 2348,
    data_cadastro: new Date()
  },
  {
    nome: 'Carlos Ferreira',
    email: 'carlos.ferreira@email.com',
    cpf: '567.890.123-44',
    telefone: '(11) 99999-0006',
    senha: '123456',
    tipo: 'usuario',
    status: 'ativo',
    saldo: 156.45,
    pontos: 1564,
    data_cadastro: new Date()
  },
  {
    nome: 'Empresa Teste Ltda',
    email: 'empresa@teste.com',
    telefone: '(11) 99999-0002',
    senha: '123456',
    tipo: 'empresa',
    status: 'ativo',
    data_cadastro: new Date()
  }
];

async function seedUsers() {
  try {
    console.log('Iniciando seed de usuários...');

    // Inserir ou atualizar usuários
    for (const userData of usersData) {
      // Verificar se usuário já existe
      const existingUser = await User.findOne({ where: { email: userData.email } });

      if (existingUser) {
        // Atualizar usuário existente (senha será hashada pelo hook)
        await existingUser.update(userData);
        console.log(`Usuário ${userData.email} atualizado.`);
      } else {
        // Criar novo usuário (senha será hashada pelo hook)
        await User.create(userData);
        console.log(`Usuário ${userData.email} criado.`);
      }
    }

    console.log('Seed de usuários concluído com sucesso!');
    console.log(`Foram inseridos ${usersData.length} usuários.`);
  } catch (error) {
    console.error('Erro durante o seed de usuários:', error);
    throw error;
  }
}

module.exports = { seedUsers, usersData };

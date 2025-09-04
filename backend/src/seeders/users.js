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

    // Limpar usuários existentes (exceto master se já existir)
    await User.destroy({ where: { tipo: { [require('sequelize').Op.ne]: 'master' } } });

    // Inserir novos usuários
    for (const userData of usersData) {
      const hashedPassword = await bcrypt.hash(userData.senha, 12);

      await User.create({
        ...userData,
        senha: hashedPassword
      });
    }

    console.log('Seed de usuários concluído com sucesso!');
    console.log(`Foram inseridos ${usersData.length} usuários.`);
  } catch (error) {
    console.error('Erro durante o seed de usuários:', error);
    throw error;
  }
}

module.exports = { seedUsers, usersData };

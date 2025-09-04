const { seedUsers } = require('./src/seeders/users');
const { seedCompanies } = require('./src/seeders/companies');
const { sequelize } = require('./src/config/database');

async function runSeed() {
  try {
    console.log('Conectando ao banco de dados...');
    await sequelize.authenticate();
    console.log('Conexão estabelecida com sucesso.');

    console.log('Executando sincronização do banco...');
    await sequelize.sync();
    console.log('Sincronização concluída.');

    await seedUsers();
    await seedCompanies();

    console.log('Processo de seed concluído com sucesso!');
  } catch (error) {
    console.error('Erro durante o processo de seed:', error);
    process.exit(1);
  } finally {
    await sequelize.close();
    console.log('Conexão com o banco de dados fechada.');
  }
}

// Executar apenas se chamado diretamente
if (require.main === module) {
  runSeed();
}

module.exports = { runSeed };

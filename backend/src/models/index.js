const User = require('./User');
const Company = require('./Company');
const Transaction = require('./Transaction');
const Payment = require('./Payment');

// Definir associações entre modelos
User.hasMany(Transaction, { foreignKey: 'usuario_id', as: 'transacoes' });
Transaction.belongsTo(User, { foreignKey: 'usuario_id', as: 'usuario' });

Company.hasMany(Transaction, { foreignKey: 'empresa_id', as: 'transacoes' });
Transaction.belongsTo(Company, { foreignKey: 'empresa_id', as: 'empresa' });

User.hasMany(Payment, { foreignKey: 'usuario_id', as: 'pagamentos' });
Payment.belongsTo(User, { foreignKey: 'usuario_id', as: 'usuario' });

module.exports = {
    User,
    Company,
    Transaction,
    Payment
};

const User = require('./User');
const Company = require('./Company');
const Transaction = require('./Transaction');
const Payment = require('./Payment');
const QRCode = require('./QRCode');
const Review = require('./Review');
const Favorite = require('./Favorite');

// Definir associações entre modelos
User.hasMany(Transaction, { foreignKey: 'usuario_id', as: 'transacoes' });
Transaction.belongsTo(User, { foreignKey: 'usuario_id', as: 'usuario' });

Company.hasMany(Transaction, { foreignKey: 'empresa_id', as: 'transacoes' });
Transaction.belongsTo(Company, { foreignKey: 'empresa_id', as: 'empresa' });

User.hasMany(Payment, { foreignKey: 'usuario_id', as: 'pagamentos' });
Payment.belongsTo(User, { foreignKey: 'usuario_id', as: 'usuario' });

Company.hasMany(QRCode, { foreignKey: 'empresa_id', as: 'qrcodes' });
QRCode.belongsTo(Company, { foreignKey: 'empresa_id', as: 'empresa' });

User.hasMany(Review, { foreignKey: 'usuario_id', as: 'avaliacoes' });
Review.belongsTo(User, { foreignKey: 'usuario_id', as: 'usuario' });

Company.hasMany(Review, { foreignKey: 'empresa_id', as: 'avaliacoes' });
Review.belongsTo(Company, { foreignKey: 'empresa_id', as: 'empresa' });

Transaction.hasOne(Review, { foreignKey: 'transacao_id', as: 'avaliacao' });
Review.belongsTo(Transaction, { foreignKey: 'transacao_id', as: 'transacao' });

// Associações para Favoritos
User.hasMany(Favorite, { foreignKey: 'user_id', as: 'favoritos' });
Favorite.belongsTo(User, { foreignKey: 'user_id', as: 'usuario' });

Company.hasMany(Favorite, { foreignKey: 'company_id', as: 'favoritos' });
Favorite.belongsTo(Company, { foreignKey: 'company_id', as: 'empresa' });

module.exports = {
    User,
    Company,
    Transaction,
    Payment,
    QRCode,
    Review,
    Favorite
};

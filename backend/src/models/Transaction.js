const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Transaction = sequelize.define('Transaction', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    usuario_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    empresa_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    valor: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    },
    pontos_gerados: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    tipo: {
        type: DataTypes.ENUM('compra', 'recarga', 'bonus'),
        allowNull: false
    },
    status: {
        type: DataTypes.ENUM('pendente', 'concluido', 'cancelado'),
        defaultValue: 'pendente'
    },
    descricao: {
        type: DataTypes.STRING(255)
    },
    qrcode_data: {
        type: DataTypes.TEXT
    },
    data_transacao: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    }
}, {
    tableName: 'transactions',
    timestamps: false
});

module.exports = Transaction;

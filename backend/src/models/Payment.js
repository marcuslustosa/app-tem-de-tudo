const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Payment = sequelize.define('Payment', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    usuario_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    valor: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    },
    metodo: {
        type: DataTypes.ENUM('pix', 'cartao', 'boleto'),
        allowNull: false
    },
    status: {
        type: DataTypes.ENUM('pendente', 'aprovado', 'rejeitado', 'cancelado'),
        defaultValue: 'pendente'
    },
    id_pagamento_mp: {
        type: DataTypes.STRING(100),
        comment: 'ID do pagamento no Mercado Pago'
    },
    qrcode: {
        type: DataTypes.TEXT,
        comment: 'QR Code para pagamento PIX'
    },
    qrcode_base64: {
        type: DataTypes.TEXT,
        comment: 'QR Code em base64 para exibição'
    },
    data_criacao: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    },
    data_aprovacao: {
        type: DataTypes.DATE
    },
    dados_pagamento: {
        type: DataTypes.JSON,
        comment: 'Dados completos do pagamento'
    }
}, {
    tableName: 'payments',
    timestamps: false
});

module.exports = Payment;

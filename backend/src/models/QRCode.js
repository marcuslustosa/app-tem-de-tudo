const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const QRCode = sequelize.define('QRCode', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    empresa_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        comment: 'ID da empresa que gerou o QR Code'
    },
    codigo: {
        type: DataTypes.STRING(50),
        allowNull: false,
        unique: true,
        comment: 'Código único do QR Code'
    },
    tipo: {
        type: DataTypes.ENUM('dinamico', 'estatico'),
        defaultValue: 'dinamico',
        comment: 'Tipo do QR Code'
    },
    valor_fixo: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: true,
        comment: 'Valor fixo para QR Codes estáticos'
    },
    desconto_percentual: {
        type: DataTypes.DECIMAL(5, 2),
        allowNull: true,
        comment: 'Desconto percentual oferecido'
    },
    pontos_bonus: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
        comment: 'Pontos bônus oferecidos'
    },
    status: {
        type: DataTypes.ENUM('ativo', 'inativo', 'expirado'),
        defaultValue: 'ativo'
    },
    data_expiracao: {
        type: DataTypes.DATE,
        allowNull: true,
        comment: 'Data de expiração do QR Code'
    },
    data_criacao: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    },
    data_ultima_uso: {
        type: DataTypes.DATE,
        allowNull: true
    },
    total_uso: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
        comment: 'Número total de vezes que foi usado'
    },
    qr_code_data: {
        type: DataTypes.TEXT,
        comment: 'Dados do QR Code em formato JSON'
    },
    qr_code_imagem: {
        type: DataTypes.TEXT,
        comment: 'QR Code em formato base64 para exibição'
    }
}, {
    tableName: 'qrcodes',
    timestamps: false,
    indexes: [
        {
            fields: ['empresa_id', 'status']
        },
        {
            fields: ['codigo'],
            unique: true
        }
    ]
});

// Método para gerar código único
QRCode.prototype.gerarCodigo = function() {
    const timestamp = Date.now().toString(36);
    const random = Math.random().toString(36).substr(2, 5);
    return `QRC-${this.empresa_id}-${timestamp}-${random}`.toUpperCase();
};

// Método para verificar se está expirado
QRCode.prototype.estaExpirado = function() {
    if (!this.data_expiracao) return false;
    return new Date() > new Date(this.data_expiracao);
};

// Método para incrementar uso
QRCode.prototype.incrementarUso = async function() {
    this.total_uso += 1;
    this.data_ultima_uso = new Date();
    return await this.save();
};

// Método para desativar QR Code
QRCode.prototype.desativar = async function() {
    this.status = 'inativo';
    return await this.save();
};

module.exports = QRCode;

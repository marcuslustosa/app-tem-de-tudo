const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');
const bcrypt = require('bcryptjs');

const User = sequelize.define('User', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    nome: {
        type: DataTypes.STRING(100),
        allowNull: false
    },
    email: {
        type: DataTypes.STRING(100),
        allowNull: false,
        unique: true,
        validate: {
            isEmail: true
        }
    },
    cpf: {
        type: DataTypes.STRING(14),
        unique: true,
        validate: {
            is: /^\d{3}\.\d{3}\.\d{3}-\d{2}$/
        }
    },
    telefone: {
        type: DataTypes.STRING(20)
    },
    senha: {
        type: DataTypes.STRING(255),
        allowNull: false
    },
    saldo: {
        type: DataTypes.DECIMAL(10, 2),
        defaultValue: 0.00
    },
    pontos: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    tipo: {
        type: DataTypes.ENUM('usuario', 'empresa', 'master'),
        defaultValue: 'usuario'
    },
    status: {
        type: DataTypes.ENUM('ativo', 'inativo', 'pendente'),
        defaultValue: 'ativo'
    },
    data_cadastro: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    },
    ultimo_login: {
        type: DataTypes.DATE
    },
    foto_perfil: {
        type: DataTypes.STRING(255),
        allowNull: true,
        comment: 'URL da foto de perfil do usuário'
    }
}, {
    tableName: 'users',
    timestamps: false,
    hooks: {
        beforeCreate: async (user) => {
            if (user.senha) {
                user.senha = await bcrypt.hash(user.senha, 12);
            }
        },
        beforeUpdate: async (user) => {
            if (user.changed('senha')) {
                user.senha = await bcrypt.hash(user.senha, 12);
            }
        }
    }
});

// Método para verificar senha
User.prototype.verificarSenha = async function(senha) {
    return await bcrypt.compare(senha, this.senha);
};

// Método para atualizar saldo
User.prototype.atualizarSaldo = async function(valor) {
    this.saldo = parseFloat(this.saldo) + parseFloat(valor);
    return await this.save();
};

// Método para atualizar pontos
User.prototype.atualizarPontos = async function(pontos) {
    this.pontos = parseInt(this.pontos) + parseInt(pontos);
    return await this.save();
};

module.exports = User;

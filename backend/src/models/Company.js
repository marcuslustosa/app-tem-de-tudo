const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Company = sequelize.define('Company', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    nome: {
        type: DataTypes.STRING(150),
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
    cnpj: {
        type: DataTypes.STRING(18),
        unique: true,
        allowNull: false,
        validate: {
            is: /^\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}$/
        }
    },
    telefone: {
        type: DataTypes.STRING(20),
        allowNull: false
    },
    categoria: {
        type: DataTypes.STRING(50),
        allowNull: false
    },
    endereco: {
        type: DataTypes.STRING(255),
        allowNull: false
    },
    cidade: {
        type: DataTypes.STRING(100),
        allowNull: false
    },
    estado: {
        type: DataTypes.STRING(2),
        allowNull: false,
        validate: {
            is: /^[A-Z]{2}$/
        }
    },
    cep: {
        type: DataTypes.STRING(9),
        allowNull: false,
        validate: {
            is: /^\d{5}-\d{3}$/
        }
    },
    descricao: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    logo: {
        type: DataTypes.STRING(255),
        allowNull: true,
        comment: 'URL do logo da empresa'
    },
    fotos: {
        type: DataTypes.JSON,
        defaultValue: [],
        comment: 'Array de URLs das fotos da empresa'
    },
    horario_funcionamento: {
        type: DataTypes.JSON,
        defaultValue: {
            segunda: { aberto: false, inicio: '08:00', fim: '18:00' },
            terca: { aberto: true, inicio: '08:00', fim: '18:00' },
            quarta: { aberto: true, inicio: '08:00', fim: '18:00' },
            quinta: { aberto: true, inicio: '08:00', fim: '18:00' },
            sexta: { aberto: true, inicio: '08:00', fim: '18:00' },
            sabado: { aberto: true, inicio: '08:00', fim: '18:00' },
            domingo: { aberto: false, inicio: '08:00', fim: '18:00' }
        }
    },
    redes_sociais: {
        type: DataTypes.JSON,
        defaultValue: {},
        comment: 'Links das redes sociais'
    },
    nota_media: {
        type: DataTypes.DECIMAL(3, 2),
        defaultValue: 0.00
    },
    total_avaliacoes: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    status: {
        type: DataTypes.ENUM('pendente', 'ativo', 'rejeitado', 'suspenso'),
        defaultValue: 'pendente'
    },
    data_cadastro: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    },
    data_aprovacao: {
        type: DataTypes.DATE,
        allowNull: true
    },
    latitude: {
        type: DataTypes.DECIMAL(10, 8),
        allowNull: true
    },
    longitude: {
        type: DataTypes.DECIMAL(11, 8),
        allowNull: true
    },
    raio_entrega: {
        type: DataTypes.INTEGER,
        defaultValue: 5,
        comment: 'Raio de entrega em km'
    },
    taxa_entrega: {
        type: DataTypes.DECIMAL(10, 2),
        defaultValue: 0.00
    },
    tempo_medio_entrega: {
        type: DataTypes.INTEGER,
        defaultValue: 30,
        comment: 'Tempo médio em minutos'
    },
    destaque: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    },
    visualizacoes: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    senha: {
        type: DataTypes.STRING(255),
        allowNull: false,
        comment: 'Senha hashada (gerada aleatoriamente no cadastro)'
    },
    senha_temporaria: {
        type: DataTypes.BOOLEAN,
        defaultValue: true,
        comment: 'Indica se a senha é temporária e precisa ser alterada'
    }
}, {
    tableName: 'companies',
    timestamps: false,
    hooks: {
        beforeUpdate: async (company) => {
            if (company.changed('status') && company.status === 'ativo') {
                company.data_aprovacao = new Date();
            }
        }
    }
});

// Método para calcular nota média
Company.prototype.calcularNotaMedia = async function() {
    const Review = require('./Review');
    const reviews = await Review.findAll({ where: { empresa_id: this.id, status: 'ativo' } });
    
    if (reviews.length === 0) {
        this.nota_media = 0;
        this.total_avaliacoes = 0;
    } else {
        const somaNotas = reviews.reduce((sum, review) => sum + review.nota, 0);
        this.nota_media = parseFloat((somaNotas / reviews.length).toFixed(2));
        this.total_avaliacoes = reviews.length;
    }
    return await this.save();
};

// Método para incrementar visualizações
Company.prototype.incrementarVisualizacao = async function() {
    this.visualizacoes += 1;
    return await this.save();
};

// Método para verificar se está aberto agora
Company.prototype.estaAberto = function() {
    const agora = new Date();
    const diaSemana = ['domingo', 'segunda', 'terca', 'quarta', 'quinta', 'sexta', 'sabado'][agora.getDay()];
    const horario = this.horario_funcionamento[diaSemana];
    
    if (!horario || !horario.aberto) return false;
    
    const [horaInicio, minutoInicio] = horario.inicio.split(':').map(Number);
    const [horaFim, minutoFim] = horario.fim.split(':').map(Number);
    
    const agoraMinutos = agora.getHours() * 60 + agora.getMinutes();
    const inicioMinutos = horaInicio * 60 + minutoInicio;
    const fimMinutos = horaFim * 60 + minutoFim;
    
    return agoraMinutos >= inicioMinutos && agoraMinutos <= fimMinutos;
};

module.exports = Company;

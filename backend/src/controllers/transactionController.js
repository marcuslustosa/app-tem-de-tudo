const { Transaction, User, Company } = require('../models');
const QRCode = require('qrcode');

// Criar transação (compra com QR Code)
const createTransaction = async (req, res) => {
    try {
        const { empresa_id, valor, descricao } = req.body;
        const usuario_id = req.user.id;

        // Validar dados
        if (!empresa_id || !valor || valor <= 0) {
            return res.status(400).json({
                success: false,
                message: 'Dados inválidos'
            });
        }

        // Verificar se usuário tem saldo suficiente
        const user = await User.findByPk(usuario_id);
        if (user.saldo < valor) {
            return res.status(400).json({
                success: false,
                message: 'Saldo insuficiente'
            });
        }

        // Verificar se empresa existe e está ativa
        const company = await Company.findByPk(empresa_id);
        if (!company || company.status !== 'ativo') {
            return res.status(400).json({
                success: false,
                message: 'Empresa não encontrada ou inativa'
            });
        }

        // Calcular pontos (1 ponto para cada R$ 1 gasto)
        const pontos_gerados = Math.floor(valor);

        // Criar transação
        const transaction = await Transaction.create({
            usuario_id,
            empresa_id,
            valor,
            pontos_gerados,
            tipo: 'compra',
            status: 'pendente',
            descricao: descricao || `Compra na ${company.nome}`
        });

        // Gerar QR Code para a transação
        const qrCodeData = JSON.stringify({
            transaction_id: transaction.id,
            user_id: usuario_id,
            company_id: empresa_id,
            amount: valor,
            timestamp: new Date().toISOString()
        });

        const qrCodeBase64 = await QRCode.toDataURL(qrCodeData, {
            width: 300,
            margin: 2
        });

        // Atualizar transação com QR code
        await transaction.update({
            qrcode_data: qrCodeData,
            status: 'concluido'
        });

        // Atualizar saldo do usuário (deduzir valor)
        await user.atualizarSaldo(-valor);

        // Adicionar pontos ao usuário
        await user.atualizarPontos(pontos_gerados);

        res.json({
            success: true,
            message: 'Transação realizada com sucesso',
            data: {
                transaction,
                qr_code: qrCodeBase64,
                novo_saldo: user.saldo,
                pontos_adicionados: pontos_gerados
            }
        });

    } catch (error) {
        console.error('Erro ao criar transação:', error);
        res.status(500).json({
            success: false,
            message: 'Erro interno do servidor'
        });
    }
};

// Listar transações do usuário
const listUserTransactions = async (req, res) => {
    try {
        const { tipo, status, page = 1, limit = 10 } = req.query;
        const where = { usuario_id: req.user.id };

        if (tipo) where.tipo = tipo;
        if (status) where.status = status;

        const offset = (page - 1) * limit;

        const { count, rows: transactions } = await Transaction.findAndCountAll({
            where,
            include: [
                {
                    model: Company,
                    as: 'empresa',
                    attributes: ['id', 'nome', 'categoria']
                }
            ],
            order: [['data_transacao', 'DESC']],
            limit: parseInt(limit),
            offset: offset
        });

        res.json({
            success: true,
            data: transactions,
            pagination: {
                total: count,
                page: parseInt(page),
                pages: Math.ceil(count / limit),
                limit: parseInt(limit)
            }
        });

    } catch (error) {
        console.error('Erro ao listar transações:', error);
        res.status(500).json({
            success: false,
            message: 'Erro interno do servidor'
        });
    }
};

// Obter transação específica
const getTransaction = async (req, res) => {
    try {
        const { id } = req.params;

        const transaction = await Transaction.findByPk(id, {
            include: [
                {
                    model: User,
                    as: 'usuario',
                    attributes: ['id', 'nome', 'email']
                },
                {
                    model: Company,
                    as: 'empresa',
                    attributes: ['id', 'nome', 'categoria', 'endereco']
                }
            ]
        });

        if (!transaction) {
            return res.status(404).json({
                success: false,
                message: 'Transação não encontrada'
            });
        }

        // Verificar se o usuário tem acesso à transação
        if (req.user.tipo !== 'master' && transaction.usuario_id !== req.user.id) {
            return res.status(403).json({
                success: false,
                message: 'Acesso negado'
            });
        }

        res.json({
            success: true,
            data: transaction
        });

    } catch (error) {
        console.error('Erro ao obter transação:', error);
        res.status(500).json({
            success: false,
            message: 'Erro interno do servidor'
        });
    }
};

// Processar QR Code (para empresas validarem transação)
const processQRCode = async (req, res) => {
    try {
        const { qr_data } = req.body;

        if (!qr_data) {
            return res.status(400).json({
                success: false,
                message: 'QR Code data é obrigatório'
            });
        }

        // Parse QR code data
        const qrData = JSON.parse(qr_data);
        const { transaction_id, user_id, company_id, amount } = qrData;

        // Verificar se a transação existe e pertence à empresa
        const transaction = await Transaction.findByPk(transaction_id, {
            include: [
                {
                    model: User,
                    as: 'usuario',
                    attributes: ['id', 'nome', 'email']
                },
                {
                    model: Company,
                    as: 'empresa',
                    attributes: ['id', 'nome']
                }
            ]
        });

        if (!transaction) {
            return res.status(404).json({
                success: false,
                message: 'Transação não encontrada'
            });
        }

        // Verificar se a empresa logada é a dona da transação
        if (req.user.tipo === 'empresa' && transaction.empresa_id !== req.user.id) {
            return res.status(403).json({
                success: false,
                message: 'Esta transação não pertence à sua empresa'
            });
        }

        // Verificar se transação já foi processada
        if (transaction.status === 'concluido') {
            return res.status(400).json({
                success: false,
                message: 'Transação já processada'
            });
        }

        // Marcar transação como concluída
        await transaction.update({ status: 'concluido' });

        res.json({
            success: true,
            message: 'Transação processada com sucesso',
            data: transaction
        });

    } catch (error) {
        console.error('Erro ao processar QR Code:', error);
        res.status(500).json({
            success: false,
            message: 'Erro interno do servidor'
        });
    }
};

module.exports = {
    createTransaction,
    listUserTransactions,
    getTransaction,
    processQRCode
};

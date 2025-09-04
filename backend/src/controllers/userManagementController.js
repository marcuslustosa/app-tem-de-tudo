const { User, Sequelize, Op } = require('../models');

// Listar usuários (com filtros)
const listUsers = async (req, res) => {
    try {
        const { status, tipo, search } = req.query;
        const where = {};

        if (status) where.status = status;
        if (tipo) where.tipo = tipo;
        if (search) {
            where[Op.or] = [
                { nome: { [Op.like]: `%${search}%` } },
                { email: { [Op.like]: `%${search}%` } }
            ];
        }

        const users = await User.findAll({
            where,
            order: [['nome', 'ASC']],
            attributes: { exclude: ['senha'] } // Excluir senha da resposta
        });

        res.json({
            success: true,
            data: users
        });

    } catch (error) {
        console.error('Erro ao listar usuários:', error);
        res.status(500).json({
            success: false,
            message: 'Erro interno do servidor'
        });
    }
};

// Aprovar usuário (apenas master)
const approveUser = async (req, res) => {
    try {
        const { id } = req.params;

        const user = await User.findByPk(id);
        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'Usuário não encontrado'
            });
        }

        if (user.status === 'ativo') {
            return res.status(400).json({
                success: false,
                message: 'Usuário já está ativo'
            });
        }

        user.status = 'ativo';
        await user.save();

        res.json({
            success: true,
            message: 'Usuário aprovado com sucesso',
            data: { id: user.id, status: user.status }
        });

    } catch (error) {
        console.error('Erro ao aprovar usuário:', error);
        res.status(500).json({
            success: false,
            message: 'Erro interno do servidor'
        });
    }
};

// Rejeitar usuário (apenas master)
const rejectUser = async (req, res) => {
    try {
        const { id } = req.params;
        const { motivo } = req.body;

        if (!motivo || motivo.trim().length < 5) {
            return res.status(400).json({
                success: false,
                message: 'Motivo da rejeição é obrigatório e deve ter pelo menos 5 caracteres'
            });
        }

        const user = await User.findByPk(id);
        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'Usuário não encontrado'
            });
        }

        if (user.status === 'rejeitado') {
            return res.status(400).json({
                success: false,
                message: 'Usuário já está rejeitado'
            });
        }

        user.status = 'rejeitado';
        await user.save();

        res.json({
            success: true,
            message: 'Usuário rejeitado com sucesso',
            data: { id: user.id, status: user.status, motivo }
        });

    } catch (error) {
        console.error('Erro ao rejeitar usuário:', error);
        res.status(500).json({
            success: false,
            message: 'Erro interno do servidor'
        });
    }
};

module.exports = {
    listUsers,
    approveUser,
    rejectUser
};

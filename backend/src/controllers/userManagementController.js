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
const { sendSmsNotification } = require('../services/notificationService');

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

        // Enviar notificação SMS ao usuário aprovado
        if (user.telefone) {
            const message = `Olá ${user.nome}, seu cadastro foi aprovado pelo administrador. Bem-vindo ao Tem de Tudo!`;
            try {
                await sendSmsNotification(user.telefone, message);
            } catch (smsError) {
                console.error('Erro ao enviar SMS:', smsError);
            }
        }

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

// Atualizar perfil do usuário
const updateUser = async (req, res) => {
    try {
        const { id } = req.params;
        const updates = req.body;

        const user = await User.findByPk(id);
        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'Usuário não encontrado'
            });
        }

        // Verificar se o usuário logado é o próprio usuário ou master
        if (req.user.tipo !== 'master' && req.user.id !== parseInt(id)) {
            return res.status(403).json({
                success: false,
                message: 'Acesso negado'
            });
        }

        // Campos sensíveis que só o master pode alterar
        const sensitiveFields = ['cpf', 'status', 'email', 'tipo'];
        const isMaster = req.user.tipo === 'master';

        // Filtrar campos sensíveis se não for master
        if (!isMaster) {
            sensitiveFields.forEach(field => {
                if (updates.hasOwnProperty(field)) {
                    return res.status(403).json({
                        success: false,
                        message: `Campo ${field} só pode ser alterado pelo administrador master`
                    });
                }
            });
        }

        // Campos permitidos para atualização
        const allowedFields = [
            'nome', 'telefone', 'endereco', 'data_nascimento',
            'genero', 'foto_perfil'
        ];

        // Filtrar apenas campos permitidos
        const filteredUpdates = {};
        Object.keys(updates).forEach(key => {
            if (allowedFields.includes(key) || (isMaster && sensitiveFields.includes(key))) {
                filteredUpdates[key] = updates[key];
            }
        });

        if (Object.keys(filteredUpdates).length === 0) {
            return res.status(400).json({
                success: false,
                message: 'Nenhum campo válido para atualização'
            });
        }

        await user.update(filteredUpdates);

        res.json({
            success: true,
            message: 'Usuário atualizado com sucesso',
            data: user
        });

    } catch (error) {
        console.error('Erro ao atualizar usuário:', error);
        res.status(500).json({
            success: false,
            message: 'Erro interno do servidor'
        });
    }
};

module.exports = {
    listUsers,
    approveUser,
    rejectUser,
    updateUser
};

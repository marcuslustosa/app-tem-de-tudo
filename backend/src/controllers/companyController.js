const { Company, User, Transaction } = require('../models');

// Listar todas as empresas (com filtros)
const listCompanies = async (req, res) => {
    try {
        const { categoria, status, search } = req.query;
        const where = {};

        if (categoria) where.categoria = categoria;
        if (status) where.status = status;
        if (search) {
            where[Op.or] = [
                { nome: { [Op.like]: `%${search}%` } },
                { descricao: { [Op.like]: `%${search}%` } }
            ];
        }

        const companies = await Company.findAll({
            where,
            order: [['nome', 'ASC']]
        });

        res.json({
            success: true,
            data: companies
        });

    } catch (error) {
        console.error('Erro ao listar empresas:', error);
        res.status(500).json({
            success: false,
            message: 'Erro interno do servidor'
        });
    }
};

// Obter empresa por ID
const getCompany = async (req, res) => {
    try {
        const { id } = req.params;
        const company = await Company.findByPk(id);

        if (!company) {
            return res.status(404).json({
                success: false,
                message: 'Empresa não encontrada'
            });
        }

        // Buscar estatísticas da empresa
        const stats = await Transaction.findAll({
            where: { empresa_id: id, status: 'concluido' },
            attributes: [
                [sequelize.fn('COUNT', sequelize.col('id')), 'total_vendas'],
                [sequelize.fn('SUM', sequelize.col('valor')), 'total_valor'],
                [sequelize.fn('AVG', sequelize.col('valor')), 'media_valor']
            ]
        });

        res.json({
            success: true,
            data: {
                ...company.toJSON(),
                estatisticas: stats[0] || {}
            }
        });

    } catch (error) {
        console.error('Erro ao obter empresa:', error);
        res.status(500).json({
            success: false,
            message: 'Erro interno do servidor'
        });
    }
};

// Aprovar empresa (apenas master)
const approveCompany = async (req, res) => {
    try {
        const { id } = req.params;

        const company = await Company.findByPk(id);
        if (!company) {
            return res.status(404).json({
                success: false,
                message: 'Empresa não encontrada'
            });
        }

        // Atualizar status da empresa
        company.status = 'ativo';
        await company.save();

        // Atualizar também o status do usuário correspondente
        await User.update(
            { status: 'ativo' },
            { where: { email: company.email } }
        );

        res.json({
            success: true,
            message: 'Empresa aprovada com sucesso',
            data: company
        });

    } catch (error) {
        console.error('Erro ao aprovar empresa:', error);
        res.status(500).json({
            success: false,
            message: 'Erro interno do servidor'
        });
    }
};

// Rejeitar empresa (apenas master)
const rejectCompany = async (req, res) => {
    try {
        const { id } = req.params;
        const { motivo } = req.body;

        const company = await Company.findByPk(id);
        if (!company) {
            return res.status(404).json({
                success: false,
                message: 'Empresa não encontrada'
            });
        }

        company.status = 'rejeitado';
        await company.save();

        res.json({
            success: true,
            message: 'Empresa rejeitada com sucesso',
            data: { motivo }
        });

    } catch (error) {
        console.error('Erro ao rejeitar empresa:', error);
        res.status(500).json({
            success: false,
            message: 'Erro interno do servidor'
        });
    }
};

// Atualizar perfil da empresa
const updateCompany = async (req, res) => {
    try {
        const { id } = req.params;
        const updates = req.body;

        const company = await Company.findByPk(id);
        if (!company) {
            return res.status(404).json({
                success: false,
                message: 'Empresa não encontrada'
            });
        }

        // Verificar se o usuário logado é dono da empresa ou master
        if (req.user.tipo !== 'master' && req.user.email !== company.email) {
            return res.status(403).json({
                success: false,
                message: 'Acesso negado'
            });
        }

        await company.update(updates);

        res.json({
            success: true,
            message: 'Empresa atualizada com sucesso',
            data: company
        });

    } catch (error) {
        console.error('Erro ao atualizar empresa:', error);
        res.status(500).json({
            success: false,
            message: 'Erro interno do servidor'
        });
    }
};

module.exports = {
    listCompanies,
    getCompany,
    approveCompany,
    rejectCompany,
    updateCompany
};

const Review = require('../models/Review');
const Company = require('../models/Company');
const Transaction = require('../models/Transaction');

// Criar avaliação
exports.createReview = async (req, res) => {
    try {
        const { empresa_id, transacao_id, nota, comentario } = req.body;
        const usuario_id = req.user.id;

        // Verificar se a transação existe e pertence ao usuário
        const transacao = await Transaction.findOne({
            where: { 
                id: transacao_id,
                usuario_id: usuario_id,
                empresa_id: empresa_id,
                status: 'concluida'
            }
        });

        if (!transacao) {
            return res.status(404).json({
                success: false,
                message: 'Transação não encontrada ou não concluída'
            });
        }

        // Verificar se já existe avaliação para esta transação
        const existingReview = await Review.findOne({
            where: {
                usuario_id: usuario_id,
                empresa_id: empresa_id,
                transacao_id: transacao_id
            }
        });

        if (existingReview) {
            return res.status(400).json({
                success: false,
                message: 'Você já avaliou esta transação'
            });
        }

        // Criar avaliação
        const review = await Review.create({
            usuario_id,
            empresa_id,
            transacao_id,
            nota,
            comentario
        });

        // Atualizar nota média da empresa
        const empresa = await Company.findByPk(empresa_id);
        await empresa.calcularNotaMedia();

        res.status(201).json({
            success: true,
            message: 'Avaliação criada com sucesso',
            data: review
        });

    } catch (error) {
        console.error('Erro ao criar avaliação:', error);
        res.status(500).json({
            success: false,
            message: 'Erro interno do servidor'
        });
    }
};

// Listar avaliações de uma empresa
exports.getCompanyReviews = async (req, res) => {
    try {
        const { empresa_id } = req.params;
        const { page = 1, limit = 10 } = req.query;

        const offset = (page - 1) * limit;

        const reviews = await Review.findAndCountAll({
            where: { 
                empresa_id: empresa_id,
                status: 'ativo'
            },
            include: [
                {
                    model: require('../models/User'),
                    as: 'usuario',
                    attributes: ['id', 'nome', 'foto_perfil']
                }
            ],
            order: [['data_avaliacao', 'DESC']],
            limit: parseInt(limit),
            offset: offset
        });

        res.json({
            success: true,
            data: {
                reviews: reviews.rows,
                total: reviews.count,
                totalPages: Math.ceil(reviews.count / limit),
                currentPage: parseInt(page)
            }
        });

    } catch (error) {
        console.error('Erro ao buscar avaliações:', error);
        res.status(500).json({
            success: false,
            message: 'Erro interno do servidor'
        });
    }
};

// Listar avaliações de um usuário
exports.getUserReviews = async (req, res) => {
    try {
        const usuario_id = req.user.id;
        const { page = 1, limit = 10 } = req.query;

        const offset = (page - 1) * limit;

        const reviews = await Review.findAndCountAll({
            where: { usuario_id: usuario_id },
            include: [
                {
                    model: Company,
                    as: 'empresa',
                    attributes: ['id', 'nome', 'foto_perfil']
                }
            ],
            order: [['data_avaliacao', 'DESC']],
            limit: parseInt(limit),
            offset: offset
        });

        res.json({
            success: true,
            data: {
                reviews: reviews.rows,
                total: reviews.count,
                totalPages: Math.ceil(reviews.count / limit),
                currentPage: parseInt(page)
            }
        });

    } catch (error) {
        console.error('Erro ao buscar avaliações do usuário:', error);
        res.status(500).json({
            success: false,
            message: 'Erro interno do servidor'
        });
    }
};

// Atualizar avaliação
exports.updateReview = async (req, res) => {
    try {
        const { id } = req.params;
        const { nota, comentario } = req.body;
        const usuario_id = req.user.id;

        const review = await Review.findOne({
            where: { id: id, usuario_id: usuario_id }
        });

        if (!review) {
            return res.status(404).json({
                success: false,
                message: 'Avaliação não encontrada'
            });
        }

        await review.update({ nota, comentario });

        // Atualizar nota média da empresa
        const empresa = await Company.findByPk(review.empresa_id);
        await empresa.calcularNotaMedia();

        res.json({
            success: true,
            message: 'Avaliação atualizada com sucesso',
            data: review
        });

    } catch (error) {
        console.error('Erro ao atualizar avaliação:', error);
        res.status(500).json({
            success: false,
            message: 'Erro interno do servidor'
        });
    }
};

// Deletar avaliação
exports.deleteReview = async (req, res) => {
    try {
        const { id } = req.params;
        const usuario_id = req.user.id;

        const review = await Review.findOne({
            where: { id: id, usuario_id: usuario_id }
        });

        if (!review) {
            return res.status(404).json({
                success: false,
                message: 'Avaliação não encontrada'
            });
        }

        const empresa_id = review.empresa_id;
        await review.destroy();

        // Atualizar nota média da empresa
        const empresa = await Company.findByPk(empresa_id);
        await empresa.calcularNotaMedia();

        res.json({
            success: true,
            message: 'Avaliação removida com sucesso'
        });

    } catch (error) {
        console.error('Erro ao deletar avaliação:', error);
        res.status(500).json({
            success: false,
            message: 'Erro interno do servidor'
        });
    }
};

// Moderar avaliação (apenas master)
exports.moderateReview = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        const review = await Review.findByPk(id);
        if (!review) {
            return res.status(404).json({
                success: false,
                message: 'Avaliação não encontrada'
            });
        }

        await review.update({ status });

        // Se foi ocultada, atualizar nota média da empresa
        if (status === 'oculto') {
            const empresa = await Company.findByPk(review.empresa_id);
            await empresa.calcularNotaMedia();
        }

        res.json({
            success: true,
            message: 'Avaliação moderada com sucesso',
            data: review
        });

    } catch (error) {
        console.error('Erro ao moderar avaliação:', error);
        res.status(500).json({
            success: false,
            message: 'Erro interno do servidor'
        });
    }
};

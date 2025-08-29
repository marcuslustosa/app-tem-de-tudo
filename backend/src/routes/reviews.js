const express = require('express');
const router = express.Router();
const { auth, requireRole } = require('../middleware/auth');
const {
    createReview,
    getCompanyReviews,
    getUserReviews,
    updateReview,
    deleteReview,
    moderateReview
} = require('../controllers/reviewController');

// Criar avaliação (apenas usuários)
router.post('/', auth, requireRole('usuario'), createReview);

// Listar avaliações de uma empresa (público)
router.get('/empresa/:empresa_id', getCompanyReviews);

// Listar avaliações do usuário logado
router.get('/me', auth, requireRole('usuario'), getUserReviews);

// Atualizar avaliação (apenas dono da avaliação)
router.put('/:id', auth, requireRole('usuario'), updateReview);

// Deletar avaliação (apenas dono da avaliação)
router.delete('/:id', auth, requireRole('usuario'), deleteReview);

// Moderar avaliação (apenas master)
router.patch('/:id/moderate', auth, requireRole('master'), moderateReview);

module.exports = router;

const express = require('express');
const router = express.Router();
const { auth, requireRole } = require('../middleware/auth');
const { listUsers, approveUser, rejectUser, updateUser } = require('../controllers/userManagementController');
const { getProfile } = require('../controllers/authController');

// Rota para obter perfil do usuário logado
router.get('/me', auth, getProfile);

// Rotas para master admin gerenciar usuários
router.get('/', auth, requireRole('master'), listUsers);
router.patch('/:id/approve', auth, requireRole('master'), approveUser);
router.patch('/:id/reject', auth, requireRole('master'), rejectUser);

// Atualizar perfil do usuário (próprio usuário ou master)
router.put('/:id', auth, updateUser);

// Outras rotas existentes para obter, atualizar e desativar usuários podem ser mantidas ou removidas conforme necessidade

module.exports = router;

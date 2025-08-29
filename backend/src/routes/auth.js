const express = require('express');
const router = express.Router();
const { login, register, getProfile } = require('../controllers/authController');
const { auth } = require('../middleware/auth');

// Rotas de autenticação
router.post('/login', login);
router.post('/register', register);

// Rota protegida - perfil do usuário
router.get('/profile', auth, getProfile);

module.exports = router;

const express = require('express');
const router = express.Router();
const {
    listCompanies,
    getCompany,
    approveCompany,
    rejectCompany,
    updateCompany,
    searchCompanies,
    getCities
} = require('../controllers/companyController');
const { auth, requireRole } = require('../middleware/auth');

// Listar empresas (público)
router.get('/', listCompanies);

// Obter empresa específica (público)
router.get('/:id', getCompany);

// Rotas protegidas - apenas master
router.patch('/:id/approve', auth, requireRole('master'), approveCompany);
router.patch('/:id/reject', auth, requireRole('master'), rejectCompany);

// Buscar empresas (público)
router.get('/search', searchCompanies);

// Obter cidades disponíveis (público)
router.get('/cities', getCities);

// Atualizar empresa (dono ou master)
router.put('/:id', auth, updateCompany);

module.exports = router;

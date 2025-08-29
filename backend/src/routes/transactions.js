const express = require('express');
const router = express.Router();
const { 
    createTransaction, 
    listUserTransactions, 
    getTransaction, 
    processQRCode 
} = require('../controllers/transactionController');
const { auth } = require('../middleware/auth');

// Criar transação (protegido)
router.post('/', auth, createTransaction);

// Listar transações do usuário (protegido)
router.get('/me', auth, listUserTransactions);

// Obter transação específica (protegido)
router.get('/:id', auth, getTransaction);

// Processar QR Code (protegido - empresas)
router.post('/process-qr', auth, processQRCode);

module.exports = router;

const express = require('express');
const router = express.Router();
const { 
    createPixPayment, 
    paymentWebhook, 
    checkPaymentStatus, 
    listUserPayments 
} = require('../controllers/paymentController');
const { auth } = require('../middleware/auth');

// Criar pagamento PIX (protegido)
router.post('/pix', auth, createPixPayment);

// Webhook do Mercado Pago (público)
router.post('/webhook', paymentWebhook);

// Verificar status do pagamento (protegido)
router.get('/status/:payment_id', auth, checkPaymentStatus);

// Listar pagamentos do usuário (protegido)
router.get('/me', auth, listUserPayments);

module.exports = router;

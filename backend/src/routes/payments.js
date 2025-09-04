const express = require('express');
const router = express.Router();
const {
    createPixPayment,
    createPagSeguroPayment,
    paymentWebhook,
    pagSeguroWebhook,
    checkPaymentStatus,
    listUserPayments
} = require('../controllers/paymentController');
const { auth } = require('../middleware/auth');

// Criar pagamento PIX (protegido)
router.post('/pix', auth, createPixPayment);

// Criar pagamento PagSeguro (protegido)
router.post('/pagseguro', auth, createPagSeguroPayment);

// Webhook do Mercado Pago (público)
router.post('/webhook', paymentWebhook);

// Webhook do PagSeguro (público)
router.post('/webhook/pagseguro', pagSeguroWebhook);

// Verificar status do pagamento (protegido)
router.get('/status/:payment_id', auth, checkPaymentStatus);

// Listar pagamentos do usuário (protegido)
router.get('/me', auth, listUserPayments);

module.exports = router;

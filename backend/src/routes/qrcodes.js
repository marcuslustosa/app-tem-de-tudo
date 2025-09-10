const express = require('express');
const router = express.Router();
const { auth } = require('../middleware/auth');
const {
    generateQRCode,
    listQRCodes,
    deactivateQRCode,
    processQRCode
} = require('../controllers/qrCodeController');

// Gerar QR Code para empresa (protegido)
router.post('/generate/:empresa_id', auth, generateQRCode);

// Listar QR Codes da empresa (protegido)
router.get('/empresa/:empresa_id', auth, listQRCodes);

// Desativar QR Code (protegido)
router.put('/deactivate/:id', auth, deactivateQRCode);

// Processar leitura de QR Code (protegido - para usuários)
router.post('/process', auth, processQRCode);

module.exports = router;

const express = require('express');
const router = express.Router();
const { 
    generateCompanyQRCode, 
    validateQRCode, 
    downloadQRCode 
} = require('../controllers/qrCodeController');
const { auth } = require('../middleware/auth');

// Gerar QR Code para empresa (protegido)
router.post('/generate', auth, generateCompanyQRCode);

// Validar QR Code (público)
router.post('/validate', validateQRCode);

// Download QR Code (público)
router.get('/download/:empresa_id', downloadQRCode);

module.exports = router;

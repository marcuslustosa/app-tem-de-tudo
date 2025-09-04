const express = require('express');
const router = express.Router();
const { auth } = require('../middleware/auth');
const { generateCompanyQRCode, validateQRCode, downloadQRCode } = require('../controllers/qrCodeController');

// Gerar QR Code para empresa (protegido)
router.post('/generate', auth, generateCompanyQRCode);

// Validar QR Code (protegido)
router.post('/validate', auth, validateQRCode);

// Download QR Code (protegido)
router.get('/download/:empresa_id', auth, downloadQRCode);

module.exports = router;

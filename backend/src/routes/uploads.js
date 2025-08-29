const express = require('express');
const router = express.Router();
const { uploadImage, uploadMultipleImages, deleteImage } = require('../controllers/uploadController');
const { authenticateToken } = require('../middleware/auth');

/**
 * @route POST /api/uploads/single
 * @description Upload de uma única imagem
 * @access Private
 * @param {string} type - Tipo da imagem (logo, profile, company, review)
 */
router.post('/single', authenticateToken, uploadImage);

/**
 * @route POST /api/uploads/multiple
 * @description Upload de múltiplas imagens
 * @access Private
 * @param {string} type - Tipo das imagens (logo, profile, company, review)
 */
router.post('/multiple', authenticateToken, uploadMultipleImages);

/**
 * @route DELETE /api/uploads
 * @description Deletar uma imagem
 * @access Private
 * @param {string} filename - Nome do arquivo
 * @param {string} type - Tipo da imagem
 */
router.delete('/', authenticateToken, deleteImage);

module.exports = router;

const { uploadSingle, uploadMultiple, generateImageUrl, deleteFile } = require('../middleware/upload');

/**
 * Upload de imagem única
 */
const uploadImage = async (req, res) => {
    try {
        const upload = uploadSingle(req.query.type || 'file');
        
        upload(req, res, function(err) {
            if (err) {
                return res.status(400).json({
                    success: false,
                    message: 'Erro no upload: ' + err.message
                });
            }

            if (!req.file) {
                return res.status(400).json({
                    success: false,
                    message: 'Nenhum arquivo enviado'
                });
            }

            const imageUrl = generateImageUrl(req, req.file.filename, req.query.type);

            res.json({
                success: true,
                message: 'Upload realizado com sucesso',
                data: {
                    filename: req.file.filename,
                    originalname: req.file.originalname,
                    size: req.file.size,
                    mimetype: req.file.mimetype,
                    url: imageUrl
                }
            });
        });
    } catch (error) {
        console.error('Erro no upload:', error);
        res.status(500).json({
            success: false,
            message: 'Erro interno no servidor'
        });
    }
};

/**
 * Upload de múltiplas imagens
 */
const uploadMultipleImages = async (req, res) => {
    try {
        const upload = uploadMultiple(req.query.type || 'files', 10);
        
        upload(req, res, function(err) {
            if (err) {
                return res.status(400).json({
                    success: false,
                    message: 'Erro no upload: ' + err.message
                });
            }

            if (!req.files || req.files.length === 0) {
                return res.status(400).json({
                    success: false,
                    message: 'Nenhum arquivo enviado'
                });
            }

            const uploadedFiles = req.files.map(file => ({
                filename: file.filename,
                originalname: file.originalname,
                size: file.size,
                mimetype: file.mimetype,
                url: generateImageUrl(req, file.filename, req.query.type)
            }));

            res.json({
                success: true,
                message: 'Uploads realizados com sucesso',
                data: uploadedFiles
            });
        });
    } catch (error) {
        console.error('Erro no upload múltiplo:', error);
        res.status(500).json({
            success: false,
            message: 'Erro interno no servidor'
        });
    }
};

/**
 * Deletar imagem
 */
const deleteImage = async (req, res) => {
    try {
        const { filename, type } = req.body;

        if (!filename || !type) {
            return res.status(400).json({
                success: false,
                message: 'Filename e type são obrigatórios'
            });
        }

        deleteFile(filename, type);

        res.json({
            success: true,
            message: 'Imagem deletada com sucesso'
        });
    } catch (error) {
        console.error('Erro ao deletar imagem:', error);
        res.status(500).json({
            success: false,
            message: 'Erro interno no servidor'
        });
    }
};

/**
 * Validar imagem (tamanho, tipo, etc)
 */
const validateImage = (file) => {
    const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
    const maxSize = 5 * 1024 * 1024; // 5MB

    if (!allowedTypes.includes(file.mimetype)) {
        throw new Error('Tipo de arquivo não permitido. Use JPEG, PNG, GIF ou WebP.');
    }

    if (file.size > maxSize) {
        throw new Error('Arquivo muito grande. Tamanho máximo: 5MB.');
    }

    return true;
};

module.exports = {
    uploadImage,
    uploadMultipleImages,
    deleteImage,
    validateImage
};

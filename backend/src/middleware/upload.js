const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Criar diretório de uploads se não existir
const uploadDir = path.join(__dirname, '../../uploads');
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

// Configuração do multer para upload de imagens
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        let uploadPath = uploadDir;
        
        // Definir subdiretório baseado no tipo de upload
        if (file.fieldname === 'logo') {
            uploadPath = path.join(uploadDir, 'logos');
        } else if (file.fieldname === 'profile') {
            uploadPath = path.join(uploadDir, 'profiles');
        } else if (file.fieldname === 'company') {
            uploadPath = path.join(uploadDir, 'companies');
        } else if (file.fieldname === 'review') {
            uploadPath = path.join(uploadDir, 'reviews');
        }
        
        // Criar diretório se não existir
        if (!fs.existsSync(uploadPath)) {
            fs.mkdirSync(uploadPath, { recursive: true });
        }
        
        cb(null, uploadPath);
    },
    filename: function (req, file, cb) {
        // Gerar nome único para o arquivo
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        const extension = path.extname(file.originalname);
        cb(null, file.fieldname + '-' + uniqueSuffix + extension);
    }
});

// Filtro para validar tipos de arquivo
const fileFilter = (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif|webp/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);

    if (mimetype && extname) {
        return cb(null, true);
    } else {
        cb(new Error('Apenas imagens são permitidas (JPEG, PNG, GIF, WebP)'), false);
    }
};

// Configuração do upload
const upload = multer({
    storage: storage,
    limits: {
        fileSize: 5 * 1024 * 1024, // 5MB limite
        files: 10 // Máximo 10 arquivos por upload
    },
    fileFilter: fileFilter
});

// Middleware para upload único
const uploadSingle = (fieldName) => {
    return upload.single(fieldName);
};

// Middleware para upload múltiplo
const uploadMultiple = (fieldName, maxCount = 10) => {
    return upload.array(fieldName, maxCount);
};

// Middleware para campos múltiplos
const uploadFields = (fields) => {
    return upload.fields(fields);
};

// Função para gerar URL da imagem
const generateImageUrl = (req, filename, type) => {
    if (!filename) return null;
    
    const baseUrl = process.env.APP_URL || `${req.protocol}://${req.get('host')}`;
    let path = '/uploads/';
    
    switch (type) {
        case 'logo':
            path += 'logos/';
            break;
        case 'profile':
            path += 'profiles/';
            break;
        case 'company':
            path += 'companies/';
            break;
        case 'review':
            path += 'reviews/';
            break;
        default:
            path += 'others/';
    }
    
    return baseUrl + path + filename;
};

// Função para deletar arquivo
const deleteFile = (filename, type) => {
    if (!filename) return;
    
    let filePath;
    switch (type) {
        case 'logo':
            filePath = path.join(uploadDir, 'logos', filename);
            break;
        case 'profile':
            filePath = path.join(uploadDir, 'profiles', filename);
            break;
        case 'company':
            filePath = path.join(uploadDir, 'companies', filename);
            break;
        case 'review':
            filePath = path.join(uploadDir, 'reviews', filename);
            break;
        default:
            filePath = path.join(uploadDir, filename);
    }
    
    if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
    }
};

// Servir arquivos estáticos de uploads
const serveUploads = (req, res, next) => {
    express.static(uploadDir)(req, res, next);
};

module.exports = {
    uploadSingle,
    uploadMultiple,
    uploadFields,
    generateImageUrl,
    deleteFile,
    serveUploads,
    upload
};

const { QRCode, Company } = require('../models');
const QRCodeLib = require('qrcode');

// Gerar QR Code para empresa
const generateQRCode = async (req, res) => {
    try {
        const { empresa_id } = req.params;
        const { tipo, valor_fixo, desconto_percentual, pontos_bonus, data_expiracao } = req.body;

        // Verificar se empresa existe e pertence ao usuário logado
        const empresa = await Company.findByPk(empresa_id);
        if (!empresa) {
            return res.status(404).json({
                success: false,
                message: 'Empresa não encontrada'
            });
        }

        // Verificar permissões (empresa própria ou master)
        if (req.user.tipo !== 'master' && req.user.email !== empresa.email) {
            return res.status(403).json({
                success: false,
                message: 'Acesso negado'
            });
        }

        // Gerar código único
        const qrCodeInstance = new QRCode();
        const codigo = qrCodeInstance.gerarCodigo();

        // Dados do QR Code
        const qrData = {
            codigo,
            empresa_id: parseInt(empresa_id),
            tipo: tipo || 'dinamico',
            timestamp: Date.now()
        };

        // Adicionar dados específicos do tipo
        if (tipo === 'estatico' && valor_fixo) {
            qrData.valor_fixo = parseFloat(valor_fixo);
        }

        if (desconto_percentual) {
            qrData.desconto_percentual = parseFloat(desconto_percentual);
        }

        if (pontos_bonus) {
            qrData.pontos_bonus = parseInt(pontos_bonus);
        }

        // Gerar QR Code em base64
        const qrCodeImage = await QRCodeLib.toDataURL(JSON.stringify(qrData));

        // Criar registro no banco
        const qrCodeRecord = await QRCode.create({
            empresa_id: parseInt(empresa_id),
            codigo,
            tipo: tipo || 'dinamico',
            valor_fixo: valor_fixo ? parseFloat(valor_fixo) : null,
            desconto_percentual: desconto_percentual ? parseFloat(desconto_percentual) : null,
            pontos_bonus: pontos_bonus ? parseInt(pontos_bonus) : 0,
            data_expiracao: data_expiracao ? new Date(data_expiracao) : null,
            qr_code_data: JSON.stringify(qrData),
            qr_code_imagem: qrCodeImage
        });

        res.json({
            success: true,
            message: 'QR Code gerado com sucesso',
            data: {
                ...qrCodeRecord.toJSON(),
                qr_code_imagem: qrCodeImage
            }
        });

    } catch (error) {
        console.error('Erro ao gerar QR Code:', error);
        res.status(500).json({
            success: false,
            message: 'Erro interno do servidor'
        });
    }
};

// Listar QR Codes da empresa
const listQRCodes = async (req, res) => {
    try {
        const { empresa_id } = req.params;
        const { status, tipo } = req.query;

        // Verificar se empresa existe
        const empresa = await Company.findByPk(empresa_id);
        if (!empresa) {
            return res.status(404).json({
                success: false,
                message: 'Empresa não encontrada'
            });
        }

        // Verificar permissões
        if (req.user.tipo !== 'master' && req.user.email !== empresa.email) {
            return res.status(403).json({
                success: false,
                message: 'Acesso negado'
            });
        }

        // Buscar QR Codes
        const where = { empresa_id: parseInt(empresa_id) };
        if (status) where.status = status;
        if (tipo) where.tipo = tipo;

        const qrCodes = await QRCode.findAll({
            where,
            order: [['data_criacao', 'DESC']]
        });

        res.json({
            success: true,
            data: qrCodes
        });

    } catch (error) {
        console.error('Erro ao listar QR Codes:', error);
        res.status(500).json({
            success: false,
            message: 'Erro interno do servidor'
        });
    }
};

// Desativar QR Code
const deactivateQRCode = async (req, res) => {
    try {
        const { id } = req.params;

        const qrCode = await QRCode.findByPk(id);
        if (!qrCode) {
            return res.status(404).json({
                success: false,
                message: 'QR Code não encontrado'
            });
        }

        // Verificar permissões
        const empresa = await Company.findByPk(qrCode.empresa_id);
        if (req.user.tipo !== 'master' && req.user.email !== empresa.email) {
            return res.status(403).json({
                success: false,
                message: 'Acesso negado'
            });
        }

        await qrCode.desativar();

        res.json({
            success: true,
            message: 'QR Code desativado com sucesso'
        });

    } catch (error) {
        console.error('Erro ao desativar QR Code:', error);
        res.status(500).json({
            success: false,
            message: 'Erro interno do servidor'
        });
    }
};

// Processar leitura de QR Code (para usuários)
const processQRCode = async (req, res) => {
    try {
        const { codigo } = req.body;

        // Buscar QR Code
        const qrCode = await QRCode.findOne({
            where: { codigo, status: 'ativo' },
            include: [{ model: Company, as: 'empresa' }]
        });

        if (!qrCode) {
            return res.status(404).json({
                success: false,
                message: 'QR Code inválido ou expirado'
            });
        }

        // Verificar expiração
        if (qrCode.estaExpirado()) {
            await qrCode.update({ status: 'expirado' });
            return res.status(400).json({
                success: false,
                message: 'QR Code expirado'
            });
        }

        // Incrementar uso
        await qrCode.incrementarUso();

        // Retornar dados do QR Code para processamento no frontend
        res.json({
            success: true,
            data: {
                qr_code: qrCode,
                empresa: qrCode.empresa,
                beneficios: {
                    desconto_percentual: qrCode.desconto_percentual,
                    pontos_bonus: qrCode.pontos_bonus,
                    valor_fixo: qrCode.valor_fixo
                }
            }
        });

    } catch (error) {
        console.error('Erro ao processar QR Code:', error);
        res.status(500).json({
            success: false,
            message: 'Erro interno do servidor'
        });
    }
};

module.exports = {
    generateQRCode,
    listQRCodes,
    deactivateQRCode,
    processQRCode
};

const QRCode = require('qrcode');
const { Company } = require('../models');

// Gerar QR Code estático para empresa
const generateCompanyQRCode = async (req, res) => {
    try {
        const { empresa_id } = req.body;

        // Verificar se empresa existe e está ativa
        const company = await Company.findByPk(empresa_id);
        if (!company || company.status !== 'ativo') {
            return res.status(404).json({
                success: false,
                message: 'Empresa não encontrada ou inativa'
            });
        }

        // Dados para o QR Code
        const qrData = JSON.stringify({
            type: 'company_qr',
            company_id: company.id,
            company_name: company.nome,
            timestamp: new Date().toISOString()
        });

        // Gerar QR Code em base64
        const qrCodeBase64 = await QRCode.toDataURL(qrData, {
            width: 300,
            margin: 2,
            color: {
                dark: '#667eea', // Cor principal do tema
                light: '#ffffff'
            }
        });

        // Gerar QR Code como buffer para download
        const qrCodeBuffer = await QRCode.toBuffer(qrData, {
            width: 400,
            margin: 3,
            color: {
                dark: '#667eea',
                light: '#ffffff'
            }
        });

        res.json({
            success: true,
            message: 'QR Code gerado com sucesso',
            data: {
                company: {
                    id: company.id,
                    nome: company.nome
                },
                qr_code_base64: qrCodeBase64,
                qr_code_buffer: qrCodeBuffer.toString('base64'),
                download_url: `data:image/png;base64,${qrCodeBuffer.toString('base64')}`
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

// Validar QR Code
const validateQRCode = async (req, res) => {
    try {
        const { qr_data } = req.body;

        if (!qr_data) {
            return res.status(400).json({
                success: false,
                message: 'Dados do QR Code são obrigatórios'
            });
        }

        // Parse dos dados do QR Code
        let qrData;
        try {
            qrData = JSON.parse(qr_data);
        } catch (parseError) {
            return res.status(400).json({
                success: false,
                message: 'QR Code inválido'
            });
        }

        // Verificar tipo de QR Code
        if (qrData.type === 'company_qr') {
            // QR Code de empresa
            const company = await Company.findByPk(qrData.company_id);
            
            if (!company || company.status !== 'ativo') {
                return res.status(404).json({
                    success: false,
                    message: 'Empresa não encontrada ou inativa'
                });
            }

            res.json({
                success: true,
                message: 'QR Code válido',
                data: {
                    type: 'company',
                    company: {
                        id: company.id,
                        nome: company.nome,
                        categoria: company.categoria,
                        endereco: company.endereco
                    }
                }
            });

        } else if (qrData.type === 'transaction_qr') {
            // QR Code de transação (já tratado no transactionController)
            res.json({
                success: true,
                message: 'QR Code de transação',
                data: {
                    type: 'transaction',
                    transaction_id: qrData.transaction_id
                }
            });

        } else {
            return res.status(400).json({
                success: false,
                message: 'Tipo de QR Code não reconhecido'
            });
        }

    } catch (error) {
        console.error('Erro ao validar QR Code:', error);
        res.status(500).json({
            success: false,
            message: 'Erro interno do servidor'
        });
    }
};

// Download QR Code
const downloadQRCode = async (req, res) => {
    try {
        const { empresa_id } = req.params;

        const company = await Company.findByPk(empresa_id);
        if (!company || company.status !== 'ativo') {
            return res.status(404).json({
                success: false,
                message: 'Empresa não encontrada ou inativa'
            });
        }

        const qrData = JSON.stringify({
            type: 'company_qr',
            company_id: company.id,
            company_name: company.nome
        });

        const qrCodeBuffer = await QRCode.toBuffer(qrData, {
            width: 400,
            margin: 3,
            color: {
                dark: '#667eea',
                light: '#ffffff'
            }
        });

        res.set({
            'Content-Type': 'image/png',
            'Content-Disposition': `attachment; filename="qr-code-${company.nome}.png"`,
            'Content-Length': qrCodeBuffer.length
        });

        res.send(qrCodeBuffer);

    } catch (error) {
        console.error('Erro ao baixar QR Code:', error);
        res.status(500).json({
            success: false,
            message: 'Erro interno do servidor'
        });
    }
};

module.exports = {
    generateCompanyQRCode,
    validateQRCode,
    downloadQRCode
};

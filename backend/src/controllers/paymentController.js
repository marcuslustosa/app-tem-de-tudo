const mercadopago = require('mercadopago');
const { Payment, User } = require('../models');
const QRCode = require('qrcode');

// Configurar Mercado Pago
mercadopago.configure({
    access_token: process.env.MP_ACCESS_TOKEN
});

// Criar pagamento PIX
const createPixPayment = async (req, res) => {
    try {
        const { valor, descricao } = req.body;
        const usuario_id = req.user.id;

        // Validar valor
        if (!valor || valor <= 0) {
            return res.status(400).json({
                success: false,
                message: 'Valor inválido'
            });
        }

        // Criar payment data para Mercado Pago
        const payment_data = {
            transaction_amount: parseFloat(valor),
            description: descricao || 'Recarga de créditos - Tem de Tudo',
            payment_method_id: 'pix',
            payer: {
                email: req.user.email,
                first_name: req.user.nome.split(' ')[0],
                last_name: req.user.nome.split(' ').slice(1).join(' ') || '.'
            }
        };

        // Criar pagamento no Mercado Pago
        const payment = await mercadopago.payment.create(payment_data);

        // Salvar pagamento no banco
        const dbPayment = await Payment.create({
            usuario_id,
            valor,
            metodo: 'pix',
            status: 'pendente',
            id_pagamento_mp: payment.body.id,
            dados_pagamento: payment.body
        });

        // Gerar QR Code base64 para exibição
        const qrCodeBase64 = await QRCode.toDataURL(payment.body.point_of_interaction.transaction_data.qr_code, {
            width: 300,
            margin: 2
        });

        // Atualizar pagamento com QR code
        await dbPayment.update({
            qrcode: payment.body.point_of_interaction.transaction_data.qr_code,
            qrcode_base64: qrCodeBase64
        });

        res.json({
            success: true,
            message: 'Pagamento PIX criado com sucesso',
            data: {
                payment_id: dbPayment.id,
                qr_code: payment.body.point_of_interaction.transaction_data.qr_code,
                qr_code_base64: qrCodeBase64,
                copy_paste: payment.body.point_of_interaction.transaction_data.qr_code_base64,
                expiration_date: payment.body.date_of_expiration
            }
        });

    } catch (error) {
        console.error('Erro ao criar pagamento PIX:', error);
        res.status(500).json({
            success: false,
            message: 'Erro ao processar pagamento'
        });
    }
};

// Webhook para receber notificações do Mercado Pago
const paymentWebhook = async (req, res) => {
    try {
        const { id, type } = req.query;

        if (type === 'payment') {
            // Buscar informações do pagamento no Mercado Pago
            const paymentInfo = await mercadopago.payment.findById(id);
            const paymentStatus = paymentInfo.body.status;

            // Buscar pagamento no banco
            const payment = await Payment.findOne({
                where: { id_pagamento_mp: id }
            });

            if (payment) {
                let newStatus = 'pendente';
                
                switch (paymentStatus) {
                    case 'approved':
                        newStatus = 'aprovado';
                        // Atualizar saldo do usuário
                        const user = await User.findByPk(payment.usuario_id);
                        if (user) {
                            await user.atualizarSaldo(payment.valor);
                        }
                        break;
                    case 'rejected':
                        newStatus = 'rejeitado';
                        break;
                    case 'cancelled':
                        newStatus = 'cancelado';
                        break;
                }

                // Atualizar status do pagamento
                await payment.update({
                    status: newStatus,
                    data_aprovacao: newStatus === 'aprovado' ? new Date() : null
                });
            }
        }

        res.status(200).send('OK');

    } catch (error) {
        console.error('Erro no webhook:', error);
        res.status(500).send('Error');
    }
};

// Verificar status do pagamento
const checkPaymentStatus = async (req, res) => {
    try {
        const { payment_id } = req.params;

        const payment = await Payment.findByPk(payment_id, {
            include: [{ model: User, as: 'usuario', attributes: ['id', 'nome', 'email'] }]
        });

        if (!payment) {
            return res.status(404).json({
                success: false,
                message: 'Pagamento não encontrado'
            });
        }

        // Verificar se o usuário logado é o dono do pagamento
        if (req.user.tipo !== 'master' && payment.usuario_id !== req.user.id) {
            return res.status(403).json({
                success: false,
                message: 'Acesso negado'
            });
        }

        res.json({
            success: true,
            data: payment
        });

    } catch (error) {
        console.error('Erro ao verificar status:', error);
        res.status(500).json({
            success: false,
            message: 'Erro interno do servidor'
        });
    }
};

// Listar pagamentos do usuário
const listUserPayments = async (req, res) => {
    try {
        const { status } = req.query;
        const where = { usuario_id: req.user.id };

        if (status) where.status = status;

        const payments = await Payment.findAll({
            where,
            order: [['data_criacao', 'DESC']],
            include: [{ model: User, as: 'usuario', attributes: ['id', 'nome'] }]
        });

        res.json({
            success: true,
            data: payments
        });

    } catch (error) {
        console.error('Erro ao listar pagamentos:', error);
        res.status(500).json({
            success: false,
            message: 'Erro interno do servidor'
        });
    }
};

module.exports = {
    createPixPayment,
    paymentWebhook,
    checkPaymentStatus,
    listUserPayments
};

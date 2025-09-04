const mercadopago = require('mercadopago');
const pagseguro = require('pagseguro-nodejs');
const { Payment, User } = require('../models');
const QRCode = require('qrcode');

// Configurar Mercado Pago apenas se as credenciais estiverem disponíveis
if (process.env.MP_ACCESS_TOKEN) {
    mercadopago.configure({
        access_token: process.env.MP_ACCESS_TOKEN
    });
}

// Configurar PagSeguro apenas se as credenciais estiverem disponíveis
if (process.env.PAGSEGURO_EMAIL && process.env.PAGSEGURO_TOKEN) {
    pagseguro.configure({
        email: process.env.PAGSEGURO_EMAIL,
        token: process.env.PAGSEGURO_TOKEN,
        mode: process.env.NODE_ENV === 'production' ? 'production' : 'sandbox'
    });
}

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

        // Verificar se Mercado Pago está configurado
        if (!process.env.MP_ACCESS_TOKEN) {
            return res.status(503).json({
                success: false,
                message: 'Serviço de pagamento temporariamente indisponível'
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
                        // Aprovar empresa automaticamente se for pagamento de ativação
                        const company = await require('../models').Company.findOne({
                            where: { email: user.email }
                        });
                        if (company && company.status !== 'ativo') {
                            company.status = 'ativo';
                            await company.save();
                            // Atualizar status do usuário também
                            user.status = 'ativo';
                            await user.save();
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

// Criar pagamento com PagSeguro
const createPagSeguroPayment = async (req, res) => {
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

        // Verificar se PagSeguro está configurado
        if (!process.env.PAGSEGURO_EMAIL || !process.env.PAGSEGURO_TOKEN) {
            return res.status(503).json({
                success: false,
                message: 'Serviço de pagamento temporariamente indisponível'
            });
        }

        // Criar dados do pagamento para PagSeguro
        const paymentData = {
            reference: `TEMDETUDO_${Date.now()}_${usuario_id}`,
            sender: {
                name: req.user.nome,
                email: req.user.email
            },
            items: [{
                id: '1',
                description: descricao || 'Recarga de créditos - Tem de Tudo',
                amount: valor.toFixed(2),
                quantity: 1
            }],
            shipping: {
                type: 3 // Sem frete
            },
            paymentMethod: {
                type: 'boleto' // Ou 'creditCard', 'eft', etc.
            }
        };

        // Criar pagamento no PagSeguro
        const checkout = await pagseguro.checkout.create(paymentData);

        // Salvar pagamento no banco
        const dbPayment = await Payment.create({
            usuario_id,
            valor,
            metodo: 'pagseguro',
            status: 'pendente',
            id_pagamento_mp: checkout.code, // Usando o mesmo campo para compatibilidade
            dados_pagamento: checkout
        });

        res.json({
            success: true,
            message: 'Pagamento PagSeguro criado com sucesso',
            data: {
                payment_id: dbPayment.id,
                checkout_url: checkout.checkoutUrl,
                code: checkout.code
            }
        });

    } catch (error) {
        console.error('Erro ao criar pagamento PagSeguro:', error);
        res.status(500).json({
            success: false,
            message: 'Erro ao processar pagamento'
        });
    }
};

// Webhook para receber notificações do PagSeguro
const pagSeguroWebhook = async (req, res) => {
    try {
        const { notificationCode, notificationType } = req.body;

        if (notificationType === 'transaction') {
            // Buscar informações da transação no PagSeguro
            const transaction = await pagseguro.transaction.findByCode(notificationCode);
            const transactionStatus = transaction.status;

            // Buscar pagamento no banco
            const payment = await Payment.findOne({
                where: { id_pagamento_mp: transaction.code }
            });

            if (payment) {
                let newStatus = 'pendente';

                switch (transactionStatus) {
                    case 3: // Paga
                        newStatus = 'aprovado';
                        // Atualizar saldo do usuário
                        const user = await User.findByPk(payment.usuario_id);
                        if (user) {
                            await user.atualizarSaldo(payment.valor);
                        }
                        // Aprovar empresa automaticamente se for pagamento de ativação
                        const company = await require('../models').Company.findOne({
                            where: { email: user.email }
                        });
                        if (company && company.status !== 'ativo') {
                            company.status = 'ativo';
                            await company.save();
                            // Atualizar status do usuário também
                            user.status = 'ativo';
                            await user.save();
                        }
                        break;
                    case 7: // Cancelada
                        newStatus = 'cancelado';
                        break;
                    case 6: // Devolvida
                        newStatus = 'rejeitado';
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
        console.error('Erro no webhook PagSeguro:', error);
        res.status(500).send('Error');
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
    createPagSeguroPayment,
    paymentWebhook,
    pagSeguroWebhook,
    checkPaymentStatus,
    listUserPayments
};

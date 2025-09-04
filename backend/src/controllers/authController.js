const jwt = require('jsonwebtoken');
const { User, Company } = require('../models');
const validator = require('validator');

// Gerar token JWT
const generateToken = (user) => {
    return jwt.sign(
        {
            id: user.id,
            email: user.email,
            tipo: user.tipo
        },
        process.env.JWT_SECRET || 'temdetudo_jwt_secret_2024',
        { expiresIn: process.env.JWT_EXPIRE || '7d' }
    );
};

// Login de usuário
const login = async (req, res) => {
    try {
        const { email, password, tipo } = req.body;

        // Validações
        if (!email || !password || !tipo) {
            return res.status(400).json({
                success: false,
                message: 'Email, senha e tipo são obrigatórios'
            });
        }

        if (!validator.isEmail(email)) {
            return res.status(400).json({
                success: false,
                message: 'Email inválido'
            });
        }

        // Buscar usuário
        const user = await User.findOne({ 
            where: { email, tipo } 
        });

        if (!user) {
            return res.status(401).json({
                success: false,
                message: 'Credenciais inválidas'
            });
        }

        // Verificar senha
        const isPasswordValid = await user.verificarSenha(password);
        if (!isPasswordValid) {
            return res.status(401).json({
                success: false,
                message: 'Credenciais inválidas'
            });
        }

        // Verificar status
        if (user.status !== 'ativo') {
            return res.status(401).json({
                success: false,
                message: 'Usuário aguardando aprovação'
            });
        }

        // Atualizar último login
        user.ultimo_login = new Date();
        await user.save();

        // Gerar token
        const token = generateToken(user);

        res.json({
            success: true,
            message: 'Login realizado com sucesso',
            data: {
                user: {
                    id: user.id,
                    nome: user.nome,
                    email: user.email,
                    tipo: user.tipo,
                    saldo: user.saldo,
                    pontos: user.pontos
                },
                token
            }
        });

    } catch (error) {
        console.error('Erro no login:', error);
        res.status(500).json({
            success: false,
            message: 'Erro interno do servidor'
        });
    }
};

// Cadastro de usuário
const register = async (req, res) => {
    try {
        const { tipo, email, password, ...userData } = req.body;

        // Validações básicas
        if (!tipo || !email || !password) {
            return res.status(400).json({
                success: false,
                message: 'Tipo, email e senha são obrigatórios'
            });
        }

        if (!['usuario', 'empresa'].includes(tipo)) {
            return res.status(400).json({
                success: false,
                message: 'Tipo de usuário inválido'
            });
        }

        if (!validator.isEmail(email)) {
            return res.status(400).json({
                success: false,
                message: 'Email inválido'
            });
        }

        if (password.length < 6) {
            return res.status(400).json({
                success: false,
                message: 'Senha deve ter pelo menos 6 caracteres'
            });
        }

        // Verificar se email já existe
        const existingUser = await User.findOne({ where: { email } });
        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: 'Email já cadastrado'
            });
        }

        // Criar usuário
        const user = await User.create({
            ...userData,
            email,
            senha: password,
            tipo,
            status: tipo === 'empresa' ? 'pendente' : 'ativo'
        });

        // Se for empresa, criar também registro na tabela companies
        if (tipo === 'empresa') {
            await Company.create({
                nome: userData.nome_empresa || userData.nome,
                email,
                cnpj: userData.cnpj,
                categoria: userData.categoria,
                endereco: userData.endereco,
                descricao: userData.descricao
            });
        }

        // Gerar token apenas se for usuário comum (empresas aguardam aprovação)
        let token = null;
        if (tipo === 'usuario') {
            token = generateToken(user);
        }

        res.status(201).json({
            success: true,
            message: tipo === 'empresa' 
                ? 'Empresa cadastrada com sucesso. Aguarde aprovação.' 
                : 'Usuário cadastrado com sucesso',
            data: {
                user: {
                    id: user.id,
                    nome: user.nome,
                    email: user.email,
                    tipo: user.tipo,
                    status: user.status
                },
                token: token
            }
        });

    } catch (error) {
        console.error('Erro no cadastro:', error);
        res.status(500).json({
            success: false,
            message: 'Erro interno do servidor'
        });
    }
};

// Obter perfil do usuário logado
const getProfile = async (req, res) => {
    try {
        res.json({
            success: true,
            data: {
                user: {
                    id: req.user.id,
                    nome: req.user.nome,
                    email: req.user.email,
                    tipo: req.user.tipo,
                    saldo: req.user.saldo,
                    pontos: req.user.pontos,
                    status: req.user.status
                }
            }
        });
    } catch (error) {
        console.error('Erro ao obter perfil:', error);
        res.status(500).json({
            success: false,
            message: 'Erro interno do servidor'
        });
    }
};

module.exports = {
    login,
    register,
    getProfile
};

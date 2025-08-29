// Variáveis globais
let currentUser = null;
let authToken = localStorage.getItem('authToken');

// API Base URL
const API_BASE = window.location.origin + '/api';

// Inicializar aplicação
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
    
    // Verificar se usuário está logado
    if (authToken) {
        checkAuthStatus();
    }
});

// Inicializar aplicação
function initializeApp() {
    // Fechar modais ao clicar fora
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeModal(modal.id);
            }
        });
    });
}

// Configurar event listeners
function setupEventListeners() {
    // Formulário de login
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }

    // Formulário de cadastro
    const cadastroForm = document.getElementById('cadastroForm');
    if (cadastroForm) {
        cadastroForm.addEventListener('submit', handleRegister);
    }

    // Logout
    const logoutBtn = document.querySelector('[onclick="logout()"]');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', logout);
    }
}

// Funções de modal
function showLogin() {
    closeAllModals();
    document.getElementById('loginModal').style.display = 'block';
}

function showCadastro(tipo = null) {
    closeAllModals();
    const modal = document.getElementById('cadastroModal');
    modal.style.display = 'block';
    
    if (tipo) {
        document.getElementById('cadastroTipo').value = tipo;
        toggleCadastroFields();
    }
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

function closeAllModals() {
    document.querySelectorAll('.modal').forEach(modal => {
        modal.style.display = 'none';
    });
}

function toggleCadastroFields() {
    const tipo = document.getElementById('cadastroTipo').value;
    document.getElementById('camposUsuario').style.display = tipo === 'usuario' ? 'block' : 'none';
    document.getElementById('camposEmpresa').style.display = tipo === 'empresa' ? 'block' : 'none';
}

// Funções de autenticação
async function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    const tipo = document.getElementById('loginTipo').value;

    try {
        const response = await fetch(`${API_BASE}/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email, password, tipo })
        });

        const data = await response.json();

        if (data.success) {
            // Salvar token e dados do usuário
            authToken = data.data.token;
            localStorage.setItem('authToken', authToken);
            currentUser = data.data.user;
            
            // Redirecionar para dashboard apropriado
            redirectToDashboard(currentUser.tipo);
            
            // Fechar modal
            closeModal('loginModal');
            
            showAlert('Login realizado com sucesso!', 'success');
        } else {
            showAlert(data.message, 'error');
        }
    } catch (error) {
        console.error('Erro no login:', error);
        showAlert('Erro ao realizar login. Tente novamente.', 'error');
    }
}

async function handleRegister(e) {
    e.preventDefault();
    
    const tipo = document.getElementById('cadastroTipo').value;
    const email = document.getElementById('cadastroEmail').value;
    const password = document.getElementById('cadastroPassword').value;
    
    let userData = { tipo, email, password };
    
    // Adicionar campos específicos do tipo
    if (tipo === 'usuario') {
        userData = {
            ...userData,
            nome: document.getElementById('nomeUsuario').value,
            cpf: document.getElementById('cpfUsuario').value,
            telefone: document.getElementById('telefoneUsuario').value
        };
    } else if (tipo === 'empresa') {
        userData = {
            ...userData,
            nome: document.getElementById('nomeEmpresa').value,
            cnpj: document.getElementById('cnpjEmpresa').value,
            categoria: document.getElementById('categoriaEmpresa').value,
            endereco: document.getElementById('enderecoEmpresa').value,
            descricao: document.getElementById('descricaoEmpresa').value,
            nome_empresa: document.getElementById('nomeEmpresa').value
        };
    }

    try {
        const response = await fetch(`${API_BASE}/auth/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(userData)
        });

        const data = await response.json();

        if (data.success) {
            if (data.data.token) {
                // Login automático para usuários
                authToken = data.data.token;
                localStorage.setItem('authToken', authToken);
                currentUser = data.data.user;
                redirectToDashboard(currentUser.tipo);
            }
            
            showAlert(data.message, 'success');
            closeModal('cadastroModal');
            
            // Redirecionar para página de pagamento se for empresa
            if (tipo === 'empresa') {
                // Implementar redirecionamento para pagamento
                showAlert('Aguarde aprovação do cadastro.', 'info');
            }
        } else {
            showAlert(data.message, 'error');
        }
    } catch (error) {
        console.error('Erro no cadastro:', error);
        showAlert('Erro ao realizar cadastro. Tente novamente.', 'error');
    }
}

async function checkAuthStatus() {
    try {
        const response = await fetch(`${API_BASE}/auth/profile`, {
            headers: {
                'Authorization': `Bearer ${authToken}`
            }
        });

        if (response.ok) {
            const data = await response.json();
            currentUser = data.data.user;
            
            // Atualizar interface se estiver no dashboard
            if (window.location.pathname.includes('dashboard')) {
                updateDashboardUI();
            }
        } else {
            // Token inválido, fazer logout
            logout();
        }
    } catch (error) {
        console.error('Erro ao verificar autenticação:', error);
    }
}

function logout() {
    localStorage.removeItem('authToken');
    authToken = null;
    currentUser = null;
    
    // Redirecionar para página inicial
    window.location.href = '/';
}

function redirectToDashboard(tipo) {
    switch (tipo) {
        case 'master':
            window.location.href = '/dashboard-master.html';
            break;
        case 'empresa':
            window.location.href = '/dashboard-empresa.html';
            break;
        case 'usuario':
        default:
            window.location.href = '/dashboard-usuario.html';
            break;
    }
}

// Funções do dashboard
function showSection(sectionId) {
    // Esconder todas as seções
    document.querySelectorAll('.content-section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Remover classe active de todos os itens do menu
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // Mostrar seção selecionada
    document.getElementById(sectionId).classList.add('active');
    
    // Marcar item do menu como ativo
    document.querySelector(`[onclick="showSection('${sectionId}')"]`).classList.add('active');
    
    // Carregar dados da seção se necessário
    loadSectionData(sectionId);
}

function loadSectionData(sectionId) {
    if (!currentUser || !authToken) return;
    
    switch (sectionId) {
        case 'home':
            loadDashboardStats();
            break;
        case 'empresas':
            loadCompanies();
            break;
        case 'creditos':
            loadUserCredits();
            break;
        case 'comprar':
            loadCreditPackages();
            break;
        case 'historico':
            loadTransactionHistory();
            break;
        case 'perfil':
            loadUserProfile();
            break;
    }
}

async function loadDashboardStats() {
    try {
        // Implementar carregamento de estatísticas
        console.log('Carregando estatísticas do dashboard...');
    } catch (error) {
        console.error('Erro ao carregar estatísticas:', error);
    }
}

function updateDashboardUI() {
    if (!currentUser) return;
    
    // Atualizar nome do usuário
    const userNameElements = document.querySelectorAll('#userName');
    userNameElements.forEach(el => {
        el.textContent = currentUser.nome;
    });
    
    // Atualizar saldo
    const balanceElements = document.querySelectorAll('#userBalance');
    balanceElements.forEach(el => {
        el.textContent = currentUser.saldo.toFixed(2);
    });
    
    // Atualizar pontos
    const pointsElements = document.querySelectorAll('#userPoints');
    pointsElements.forEach(el => {
        el.textContent = currentUser.pontos;
    });
}

// Funções utilitárias
function showAlert(message, type = 'info') {
    // Criar elemento de alerta
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type}`;
    alertDiv.textContent = message;
    
    // Adicionar ao corpo
    document.body.appendChild(alertDiv);
    
    // Remover após 5 segundos
    setTimeout(() => {
        alertDiv.remove();
    }, 5000);
}

function formatCurrency(value) {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(value);
}

function formatDate(dateString) {
    return new Date(dateString).toLocaleDateString('pt-BR');
}

// API Helper functions
async function apiCall(endpoint, options = {}) {
    const defaultOptions = {
        headers: {
            'Content-Type': 'application/json',
            'Authorization': authToken ? `Bearer ${authToken}` : ''
        }
    };
    
    const finalOptions = { ...defaultOptions, ...options };
    
    try {
        const response = await fetch(`${API_BASE}${endpoint}`, finalOptions);
        
        if (response.status === 401) {
            // Token expirado
            logout();
            return null;
        }
        
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Erro na chamada API:', error);
        showAlert('Erro de conexão. Tente novamente.', 'error');
        return null;
    }
}

// Exportar funções para uso global
window.showLogin = showLogin;
window.showCadastro = showCadastro;
window.closeModal = closeModal;
window.toggleCadastroFields = toggleCadastroFields;
window.showSection = showSection;
window.logout = logout;

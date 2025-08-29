// Funções específicas de autenticação

// Verificar autenticação em todas as páginas
async function checkAuthentication() {
    const authToken = localStorage.getItem('authToken');
    
    if (!authToken) {
        // Se não está logado e está em página protegida, redirecionar
        if (window.location.pathname.includes('dashboard')) {
            window.location.href = '/';
            return false;
        }
        return false;
    }
    
    try {
        const response = await fetch('/api/auth/profile', {
            headers: {
                'Authorization': `Bearer ${authToken}`
            }
        });
        
        if (response.ok) {
            const data = await response.json();
            window.currentUser = data.data.user;
            return true;
        } else {
            // Token inválido
            localStorage.removeItem('authToken');
            if (window.location.pathname.includes('dashboard')) {
                window.location.href = '/';
            }
            return false;
        }
    } catch (error) {
        console.error('Erro ao verificar autenticação:', error);
        return false;
    }
}

// Proteger rotas do dashboard
function protectDashboardRoutes() {
    if (window.location.pathname.includes('dashboard')) {
        checkAuthentication().then(isAuthenticated => {
            if (!isAuthenticated) {
                window.location.href = '/';
            } else {
                // Verificar se o usuário tem acesso ao dashboard específico
                const dashboardType = window.location.pathname.split('-')[1]?.split('.')[0];
                if (dashboardType && window.currentUser && window.currentUser.tipo !== dashboardType) {
                    // Redirecionar para dashboard correto
                    switch (window.currentUser.tipo) {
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
            }
        });
    }
}

// Atualizar interface com dados do usuário
function updateUserInterface() {
    if (window.currentUser) {
        // Atualizar elementos da interface
        const userNameElements = document.querySelectorAll('[data-user="name"]');
        const userEmailElements = document.querySelectorAll('[data-user="email"]');
        const userBalanceElements = document.querySelectorAll('[data-user="balance"]');
        const userPointsElements = document.querySelectorAll('[data-user="points"]');
        
        userNameElements.forEach(el => {
            el.textContent = window.currentUser.nome;
        });
        
        userEmailElements.forEach(el => {
            el.textContent = window.currentUser.email;
        });
        
        userBalanceElements.forEach(el => {
            el.textContent = formatCurrency(window.currentUser.saldo || 0);
        });
        
        userPointsElements.forEach(el => {
            el.textContent = window.currentUser.pontos || 0;
        });
        
        // Mostrar/ocultar elementos baseados no tipo de usuário
        const masterElements = document.querySelectorAll('[data-role="master"]');
        const empresaElements = document.querySelectorAll('[data-role="empresa"]');
        const usuarioElements = document.querySelectorAll('[data-role="usuario"]');
        
        masterElements.forEach(el => {
            el.style.display = window.currentUser.tipo === 'master' ? '' : 'none';
        });
        
        empresaElements.forEach(el => {
            el.style.display = window.currentUser.tipo === 'empresa' ? '' : 'none';
        });
        
        usuarioElements.forEach(el => {
            el.style.display = window.currentUser.tipo === 'usuario' ? '' : 'none';
        });
    }
}

// Função para formatar moeda
function formatCurrency(value) {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(value);
}

// Inicializar autenticação quando a página carregar
document.addEventListener('DOMContentLoaded', function() {
    protectDashboardRoutes();
    
    // Verificar autenticação a cada minuto
    setInterval(checkAuthentication, 60000);
});

// Exportar funções para uso global
window.checkAuthentication = checkAuthentication;
window.protectDashboardRoutes = protectDashboardRoutes;
window.updateUserInterface = updateUserInterface;

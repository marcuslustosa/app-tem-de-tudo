// Funções específicas para pagamentos

let selectedPackage = null;
let selectedPaymentMethod = null;

// Selecionar pacote de créditos
function selectPackage(amount) {
    selectedPackage = amount;
    
    // Remover seleção anterior
    document.querySelectorAll('.package-card').forEach(card => {
        card.classList.remove('selected');
    });
    
    // Adicionar seleção atual
    const selectedCard = document.querySelector(`.package-card[onclick="selectPackage(${amount})"]`);
    if (selectedCard) {
        selectedCard.classList.add('selected');
    }
    
    // Mostrar seção de pagamento
    document.getElementById('paymentSection').style.display = 'block';
    
    // Calcular valores
    calculatePayment(amount);
}

// Calcular valores do pagamento
function calculatePayment(amount) {
    const bonusPercentage = getBonusPercentage(amount);
    const bonusAmount = (amount * bonusPercentage) / 100;
    const totalAmount = amount + bonusAmount;
    
    // Atualizar interface
    document.getElementById('selectedAmount').textContent = amount.toFixed(2);
    document.getElementById('bonusAmount').textContent = bonusAmount.toFixed(2);
    document.getElementById('totalAmount').textContent = totalAmount.toFixed(2);
}

// Obter porcentagem de bônus baseada no valor
function getBonusPercentage(amount) {
    if (amount >= 100) return 20;
    if (amount >= 50) return 15;
    if (amount >= 25) return 10;
    if (amount >= 10) return 5;
    return 0;
}

// Selecionar método de pagamento
function selectPaymentMethod(method) {
    selectedPaymentMethod = method;

    // Remover seleção anterior
    document.querySelectorAll('.payment-method').forEach(method => {
        method.classList.remove('selected');
    });

    // Adicionar seleção atual
    const selectedMethod = document.querySelector(`.payment-method[onclick="selectPaymentMethod('${method}')"]`);
    if (selectedMethod) {
        selectedMethod.classList.add('selected');
    }

    // Atualizar texto do botão
    const payButton = document.querySelector('#paymentSection .btn-success');
    if (method === 'pix') {
        payButton.innerHTML = '<i class="fas fa-qrcode"></i> Pagar com PIX';
    } else if (method === 'pagseguro') {
        payButton.innerHTML = '<i class="fas fa-credit-card"></i> Pagar com PagSeguro';
    }
}

// Processar pagamento
async function processPayment() {
    if (!selectedPackage) {
        showAlert('Selecione um pacote primeiro.', 'error');
        return;
    }

    if (!selectedPaymentMethod) {
        showAlert('Selecione um método de pagamento.', 'error');
        return;
    }

    if (!window.currentUser || !window.authToken) {
        showAlert('Faça login para continuar.', 'error');
        return;
    }

    try {
        // Mostrar loading
        const payButton = document.querySelector('#paymentSection .btn-success');
        const originalText = payButton.innerHTML;
        payButton.innerHTML = '<span class="loading"></span> Processando...';
        payButton.disabled = true;

        const endpoint = selectedPaymentMethod === 'pix' ? '/api/payments/pix' : '/api/payments/pagseguro';

        const response = await fetch(endpoint, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${window.authToken}`
            },
            body: JSON.stringify({
                valor: selectedPackage,
                descricao: `Recarga de R$ ${selectedPackage.toFixed(2)}`
            })
        });

        const data = await response.json();

        if (data.success) {
            if (selectedPaymentMethod === 'pix') {
                // Mostrar QR Code para PIX
                showPaymentQRCode(data.data);
            } else if (selectedPaymentMethod === 'pagseguro') {
                // Redirecionar para PagSeguro
                showPagSeguroRedirect(data.data);
            }
        } else {
            showAlert(data.message, 'error');
        }

        // Restaurar botão
        payButton.innerHTML = originalText;
        payButton.disabled = false;

    } catch (error) {
        console.error('Erro ao processar pagamento:', error);
        showAlert('Erro ao processar pagamento. Tente novamente.', 'error');

        // Restaurar botão
        const payButton = document.querySelector('#paymentSection .btn-success');
        payButton.innerHTML = '<i class="fas fa-credit-card"></i> Pagar';
        payButton.disabled = false;
    }
}

// Mostrar QR Code de pagamento
function showPaymentQRCode(paymentData) {
    // Criar modal de pagamento
    const modalHTML = `
        <div id="paymentModal" class="modal" style="display: block;">
            <div class="modal-content">
                <span class="close" onclick="closeModal('paymentModal')">&times;</span>
                <h2>Pagamento PIX</h2>
                
                <div class="payment-info">
                    <p><strong>Valor:</strong> R$ ${selectedPackage.toFixed(2)}</p>
                    <p><strong>Bônus:</strong> R$ ${(selectedPackage * getBonusPercentage(selectedPackage) / 100).toFixed(2)}</p>
                    <p><strong>Total a receber:</strong> R$ ${(selectedPackage + (selectedPackage * getBonusPercentage(selectedPackage) / 100)).toFixed(2)}</p>
                </div>
                
                <div class="qr-code">
                    <h3>Escaneie o QR Code para pagar</h3>
                    <img src="${paymentData.qr_code_base64}" alt="QR Code PIX">
                    <p style="margin-top: 1rem; font-size: 0.9rem; color: #666;">
                        Ou copie o código: <br>
                        <code style="background: #f4f4f4; padding: 0.5rem; border-radius: 4px; word-break: break-all;">
                            ${paymentData.copy_paste}
                        </code>
                    </p>
                </div>
                
                <div style="margin-top: 2rem; text-align: center;">
                    <button class="btn btn-primary" onclick="checkPaymentStatus('${paymentData.payment_id}')">
                        <i class="fas fa-check"></i> Já paguei
                    </button>
                    <button class="btn btn-secondary" onclick="closeModal('paymentModal')">
                        <i class="fas fa-times"></i> Cancelar
                    </button>
                </div>
            </div>
        </div>
    `;
    
    // Adicionar modal ao documento
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    
    // Configurar evento para fechar modal ao clicar fora
    const modal = document.getElementById('paymentModal');
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal('paymentModal');
        }
    });
    
    // Iniciar verificação automática do status
    startPaymentStatusCheck(paymentData.payment_id);
}

// Mostrar redirecionamento para PagSeguro
function showPagSeguroRedirect(paymentData) {
    // Criar modal de redirecionamento
    const modalHTML = `
        <div id="pagSeguroModal" class="modal" style="display: block;">
            <div class="modal-content">
                <span class="close" onclick="closeModal('pagSeguroModal')">&times;</span>
                <h2>Pagamento PagSeguro</h2>

                <div class="payment-info">
                    <p><strong>Valor:</strong> R$ ${selectedPackage.toFixed(2)}</p>
                    <p><strong>Bônus:</strong> R$ ${(selectedPackage * getBonusPercentage(selectedPackage) / 100).toFixed(2)}</p>
                    <p><strong>Total a receber:</strong> R$ ${(selectedPackage + (selectedPackage * getBonusPercentage(selectedPackage) / 100)).toFixed(2)}</p>
                </div>

                <div class="pagseguro-info">
                    <p>Você será redirecionado para o PagSeguro para completar o pagamento.</p>
                    <p style="margin-top: 1rem; font-size: 0.9rem; color: #666;">
                        Após o pagamento, você será redirecionado de volta automaticamente.
                    </p>
                </div>

                <div style="margin-top: 2rem; text-align: center;">
                    <a href="${paymentData.checkout_url}" target="_blank" class="btn btn-success" onclick="closeModal('pagSeguroModal')">
                        <i class="fas fa-external-link-alt"></i> Ir para PagSeguro
                    </a>
                    <button class="btn btn-secondary" onclick="closeModal('pagSeguroModal')">
                        <i class="fas fa-times"></i> Cancelar
                    </button>
                </div>
            </div>
        </div>
    `;

    // Adicionar modal ao documento
    document.body.insertAdjacentHTML('beforeend', modalHTML);

    // Configurar evento para fechar modal ao clicar fora
    const modal = document.getElementById('pagSeguroModal');
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal('pagSeguroModal');
        }
    });
}

// Verificar status do pagamento
async function checkPaymentStatus(paymentId) {
    try {
        const response = await fetch(`/api/payments/status/${paymentId}`, {
            headers: {
                'Authorization': `Bearer ${window.authToken}`
            }
        });
        
        const data = await response.json();
        
        if (data.success) {
            const payment = data.data;
            
            switch (payment.status) {
                case 'aprovado':
                    showAlert('Pagamento aprovado! Seu saldo foi atualizado.', 'success');
                    closeModal('paymentModal');
                    
                    // Atualizar saldo do usuário
                    if (window.currentUser) {
                        window.currentUser.saldo += parseFloat(payment.valor);
                        updateUserInterface();
                    }
                    
                    // Recarregar seção de créditos
                    if (typeof loadUserCredits === 'function') {
                        loadUserCredits();
                    }
                    break;
                    
                case 'pendente':
                    showAlert('Pagamento ainda pendente. Aguarde a confirmação.', 'info');
                    break;
                    
                case 'rejeitado':
                    showAlert('Pagamento rejeitado. Tente novamente.', 'error');
                    break;
                    
                case 'cancelado':
                    showAlert('Pagamento cancelado.', 'warning');
                    break;
            }
        }
    } catch (error) {
        console.error('Erro ao verificar status:', error);
        showAlert('Erro ao verificar status do pagamento.', 'error');
    }
}

// Verificação automática do status
let paymentCheckInterval = null;

function startPaymentStatusCheck(paymentId) {
    // Parar verificação anterior se existir
    if (paymentCheckInterval) {
        clearInterval(paymentCheckInterval);
    }
    
    // Iniciar nova verificação a cada 10 segundos
    paymentCheckInterval = setInterval(async () => {
        const modal = document.getElementById('paymentModal');
        if (!modal || modal.style.display === 'none') {
            clearInterval(paymentCheckInterval);
            return;
        }
        
        await checkPaymentStatus(paymentId);
    }, 10000);
}

// Carregar histórico de pagamentos
async function loadPaymentHistory() {
    try {
        const response = await fetch('/api/payments/me', {
            headers: {
                'Authorization': `Bearer ${window.authToken}`
            }
        });
        
        const data = await response.json();
        
        if (data.success) {
            displayPaymentHistory(data.data);
        }
    } catch (error) {
        console.error('Erro ao carregar histórico:', error);
        showAlert('Erro ao carregar histórico de pagamentos.', 'error');
    }
}

// Exibir histórico de pagamentos
function displayPaymentHistory(payments) {
    const container = document.getElementById('paymentHistory');
    if (!container) return;
    
    if (payments.length === 0) {
        container.innerHTML = '<p>Nenhum pagamento encontrado.</p>';
        return;
    }
    
    const html = `
        <div class="data-table">
            <table class="table">
                <thead>
                    <tr>
                        <th>Data</th>
                        <th>Valor</th>
                        <th>Método</th>
                        <th>Status</th>
                        <th>Ações</th>
                    </tr>
                </thead>
                <tbody>
                    ${payments.map(payment => `
                        <tr>
                            <td>${formatDate(payment.data_criacao)}</td>
                            <td>${formatCurrency(payment.valor)}</td>
                            <td>${payment.metodo.toUpperCase()}</td>
                            <td>
                                <span class="status ${payment.status}">
                                    ${getStatusText(payment.status)}
                                </span>
                            </td>
                            <td>
                                ${payment.status === 'pendente' ? `
                                    <button class="btn btn-sm btn-primary" onclick="checkPaymentStatus('${payment.id}')">
                                        Verificar
                                    </button>
                                ` : ''}
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
    `;
    
    container.innerHTML = html;
}

// Obter texto do status
function getStatusText(status) {
    const statusMap = {
        'pendente': 'Pendente',
        'aprovado': 'Aprovado',
        'rejeitado': 'Rejeitado',
        'cancelado': 'Cancelado'
    };
    
    return statusMap[status] || status;
}

// Formatar data
function formatDate(dateString) {
    return new Date(dateString).toLocaleDateString('pt-BR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

// Inicializar funcionalidades de pagamento
document.addEventListener('DOMContentLoaded', function() {
    // Carregar histórico se estiver na página correta
    if (document.getElementById('paymentHistory')) {
        loadPaymentHistory();
    }
});

// Exportar funções para uso global
window.selectPackage = selectPackage;
window.processPayment = processPayment;
window.checkPaymentStatus = checkPaymentStatus;
window.loadPaymentHistory = loadPaymentHistory;

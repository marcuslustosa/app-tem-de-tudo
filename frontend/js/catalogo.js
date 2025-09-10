// Variáveis globais para o catálogo
let currentPage = 1;
let currentFilters = {};
let isLoading = false;
let hasMore = true;

// Inicializar catálogo
document.addEventListener('DOMContentLoaded', function() {
    initializeCatalog();
    loadCities();
    searchCompanies();
});

// Inicializar catálogo
function initializeCatalog() {
    // Event listeners para busca em tempo real
    const searchInput = document.getElementById('searchInput');
    const categoryFilter = document.getElementById('categoryFilter');
    const cityFilter = document.getElementById('cityFilter');
    
    if (searchInput) {
        searchInput.addEventListener('input', debounce(searchCompanies, 500));
    }
    
    if (categoryFilter) {
        categoryFilter.addEventListener('change', searchCompanies);
    }
    
    if (cityFilter) {
        cityFilter.addEventListener('change', searchCompanies);
    }
    
    // Scroll infinito
    window.addEventListener('scroll', handleInfiniteScroll);
}

// Debounce para busca
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Carregar cidades disponíveis
async function loadCities() {
    try {
        const response = await fetch('/api/companies/cities');
        if (!response.ok) {
            // Não exibir erro se endpoint não existir
            return;
        }
        const data = await response.json();
        
        if (data.success) {
            const cityFilter = document.getElementById('cityFilter');
            data.data.forEach(city => {
                const option = document.createElement('option');
                option.value = city;
                option.textContent = city;
                cityFilter.appendChild(option);
            });
        }
    } catch (error) {
        console.error('Erro ao carregar cidades:', error);
    }
}

// Buscar empresas
function searchCompanies() {
    // Validar existência dos elementos antes de acessar valores
    const searchInput = document.getElementById('searchInput');
    const categoryFilter = document.getElementById('categoryFilter');
    const cityFilter = document.getElementById('cityFilter');
    const freeDeliveryFilter = document.getElementById('freeDeliveryFilter');
    const discountFilter = document.getElementById('discountFilter');

    const searchTerm = searchInput ? searchInput.value.toLowerCase() : '';
    const category = categoryFilter ? categoryFilter.value : '';
    const city = cityFilter ? cityFilter.value : '';
    const freeDelivery = freeDeliveryFilter ? freeDeliveryFilter.checked : false;
    const discount = discountFilter ? discountFilter.checked : false;

    // Mostrar loading
    showLoading(true);
    document.getElementById('pagination').style.display = 'none';
    document.getElementById('noResults').style.display = 'none';
    document.getElementById('errorLoading').style.display = 'none';

    // Simular delay para loading
    setTimeout(() => {
        const cards = document.querySelectorAll('.features-grid .card');
        let visibleCount = 0;

        cards.forEach(card => {
            const title = card.querySelector('h3').textContent.toLowerCase();
            const description = card.querySelector('p').textContent.toLowerCase();
            const categorySpan = card.querySelector('.category');
            const cardCategory = categorySpan ? categorySpan.textContent.toLowerCase() : '';

            // Normalizar strings para comparação
            const normalize = (str) => str.normalize('NFD').replace(/[\u0300-\u036f]/g, '');

            const matchesSearch = searchTerm === '' || normalize(title).includes(normalize(searchTerm)) || normalize(description).includes(normalize(searchTerm));
            const matchesCategory = category === '' || normalize(cardCategory).includes(normalize(category));

            const isVisible = matchesSearch && matchesCategory;

            card.style.display = isVisible ? 'block' : 'none';
            if (isVisible) visibleCount++;
        });

        // Atualizar contador de resultados
        updateResultsInfo(visibleCount);

        // Mostrar "nenhum resultado" se necessário
        document.getElementById('noResults').style.display = visibleCount === 0 ? 'block' : 'none';

        // Esconder loading
        showLoading(false);
    }, 300);
}

// Carregar empresas
async function loadCompanies() {
    if (isLoading || !hasMore) return;

    isLoading = true;

    try {
        // Construir query string
        const params = new URLSearchParams({
            page: currentPage,
            limit: 12,
            ...currentFilters
        });

        const response = await fetch(`/api/companies/search?${params}`);
        if (!response.ok) {
            // Não mostrar erro na primeira carga para evitar poluir a interface
            // Apenas log no console
            console.error('Erro ao carregar empresas:', response.status);
            isLoading = false;
            return;
        }
        const data = await response.json();

        if (data.success) {
            displayCompanies(data.data.companies);
            updateResultsInfo(data.data.total);

            // Verificar se há mais páginas
            hasMore = currentPage * 12 < data.data.total;
            document.getElementById('pagination').style.display = hasMore ? 'block' : 'none';

            currentPage++;
        } else {
            showAlert(data.message, 'error');
        }
    } catch (error) {
        console.error('Erro ao carregar empresas:', error);
        // Não mostrar erro para não incomodar o usuário
        // showAlert('Erro ao carregar empresas', 'error');
    } finally {
        isLoading = false;
    }
}

// Exibir empresas
function displayCompanies(companies) {
    const grid = document.getElementById('companiesGrid');
    
    if (companies.length === 0 && currentPage === 1) {
        document.getElementById('noResults').style.display = 'block';
        return;
    }
    
    companies.forEach(company => {
        const card = createCompanyCard(company);
        grid.appendChild(card);
    });
}

// Criar card de empresa
function createCompanyCard(company) {
    const card = document.createElement('div');
    card.className = 'feature-card company-card';
    card.onclick = () => showCompanyDetails(company.id);
    
    const isOpen = company.estaAberto;
    const deliveryTime = company.tempo_medio_entrega;
    const deliveryFee = company.taxa_entrega > 0 ? `R$ ${company.taxa_entrega.toFixed(2)}` : 'Grátis';
    
    card.innerHTML = `
        ${company.fotos && company.fotos.length > 0 ? `
            <div class="company-image" style="height: 200px; background-image: url('${company.fotos[0]}'); background-size: cover; background-position: center; border-radius: 10px; margin-bottom: 1rem;"></div>
        ` : `
            <div class="company-image" style="height: 200px; background: #f0f0f0; border-radius: 10px; margin-bottom: 1rem; display: flex; align-items: center; justify-content: center;">
                <i class="fas fa-store" style="font-size: 3rem; color: #ccc;"></i>
            </div>
        `}
        
        <div style="position: absolute; top: 10px; right: 10px;">
            ${company.destaque ? `<span class="badge" style="background: #ff6b35; color: white; padding: 0.25rem 0.5rem; border-radius: 15px; font-size: 0.8rem;">Destaque</span>` : ''}
            <span class="badge" style="background: ${isOpen ? '#28a745' : '#dc3545'}; color: white; padding: 0.25rem 0.5rem; border-radius: 15px; font-size: 0.8rem; margin-left: 0.5rem;">
                ${isOpen ? 'Aberto' : 'Fechado'}
            </span>
        </div>
        
        <h4>${company.nome}</h4>
        
        <div style="margin-bottom: 0.5rem;">
            <span class="stars" style="color: #ffc107;">
                ${generateStars(company.nota_media)}
            </span>
            <span style="color: #666; font-size: 0.9rem;">(${company.total_avaliacoes})</span>
        </div>
        
        <p style="color: #666; margin-bottom: 0.5rem; font-size: 0.9rem;">
            <i class="fas fa-tag"></i> ${company.categoria}
        </p>
        
        <p style="color: #666; margin-bottom: 0.5rem; font-size: 0.9rem;">
            <i class="fas fa-map-marker-alt"></i> ${company.cidade} - ${company.estado}
        </p>
        
        <div style="border-top: 1px solid #eee; padding-top: 0.5rem; margin-top: 0.5rem;">
            <div style="display: flex; justify-content: space-between; align-items: center;">
                <span style="color: #666; font-size: 0.9rem;">
                    <i class="fas fa-clock"></i> ${deliveryTime} min
                </span>
                <span style="color: #666; font-size: 0.9rem;">
                    <i class="fas fa-truck"></i> ${deliveryFee}
                </span>
            </div>
        </div>
    `;
    
    return card;
}

// Gerar estrelas para avaliação
function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);
    
    let stars = '';
    
    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
    }
    
    if (halfStar) {
        stars += '<i class="fas fa-star-half-alt"></i>';
    }
    
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star"></i>';
    }
    
    return stars;
}

// Atualizar informações de resultados
function updateResultsInfo(total) {
    const resultsInfo = document.getElementById('resultsInfo');
    const resultsCount = document.getElementById('resultsCount');
    
    resultsCount.textContent = `${total} empresa${total !== 1 ? 's' : ''} encontrada${total !== 1 ? 's' : ''}`;
    resultsInfo.style.display = total > 0 ? 'block' : 'none';
}

// Mostrar detalhes da empresa
async function showCompanyDetails(companyId) {
    try {
        const response = await fetch(`/api/companies/${companyId}`);
        const data = await response.json();
        
        if (data.success) {
            displayCompanyModal(data.data);
        } else {
            showAlert(data.message, 'error');
        }
    } catch (error) {
        console.error('Erro ao carregar detalhes:', error);
        showAlert('Erro ao carregar detalhes da empresa', 'error');
    }
}

// Exibir modal de detalhes
function displayCompanyModal(company) {
    const modalContent = document.getElementById('companyDetails');
    const isOpen = company.estaAberto;
    
    modalContent.innerHTML = `
        <div style="max-width: 100%;">
            <!-- Carrossel de Fotos -->
            ${company.fotos && company.fotos.length > 0 ? `
                <div style="position: relative; margin-bottom: 1rem;">
                    <div style="height: 300px; background-image: url('${company.fotos[0]}'); background-size: cover; background-position: center; border-radius: 10px;"></div>
                    ${company.fotos.length > 1 ? `
                        <div style="position: absolute; bottom: 10px; right: 10px; background: rgba(0,0,0,0.7); color: white; padding: 0.5rem; border-radius: 20px;">
                            <i class="fas fa-images"></i> ${company.fotos.length} fotos
                        </div>
                    ` : ''}
                </div>
            ` : `
                <div style="height: 200px; background: #f0f0f0; border-radius: 10px; display: flex; align-items: center; justify-content: center; margin-bottom: 1rem;">
                    <i class="fas fa-store" style="font-size: 4rem; color: #ccc;"></i>
                </div>
            `}
            
            <!-- Informações Principais -->
            <div style="margin-bottom: 2rem;">
                <h2>${company.nome}</h2>
                
                <div style="display: flex; align-items: center; gap: 1rem; margin-bottom: 1rem; flex-wrap: wrap;">
                    <span class="stars" style="color: #ffc107; font-size: 1.2rem;">
                        ${generateStars(company.nota_media)}
                    </span>
                    <span style="color: #666;">(${company.total_avaliacoes} avaliações)</span>
                    <span class="badge" style="background: ${isOpen ? '#28a745' : '#dc3545'}; color: white; padding: 0.5rem 1rem; border-radius: 20px;">
                        ${isOpen ? '🟢 Aberto agora' : '🔴 Fechado'}
                    </span>
                </div>
                
                <p style="color: #666; margin-bottom: 1rem;">
                    <i class="fas fa-tag"></i> ${company.categoria}
                </p>
                
                <p style="color: #666; margin-bottom: 1rem;">
                    <i class="fas fa-map-marker-alt"></i> ${company.endereco}, ${company.cidade} - ${company.estado}
                </p>
                
                <p style="color: #666; margin-bottom: 1rem;">
                    <i class="fas fa-phone"></i> ${company.telefone}
                </p>
                
                ${company.descricao ? `
                    <div style="margin-bottom: 1rem;">
                        <h4>Sobre</h4>
                        <p style="color: #666; line-height: 1.6;">${company.descricao}</p>
                    </div>
                ` : ''}
            </div>
            
            <!-- Horário de Funcionamento -->
            <div style="margin-bottom: 2rem;">
                <h4>Horário de Funcionamento</h4>
                <div style="background: #f8f9fa; padding: 1rem; border-radius: 8px;">
                    ${Object.entries(company.horario_funcionamento || {}).map(([dia, horario]) => `
                        <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                            <span style="font-weight: ${horario.aberto ? '600' : '400'}; color: ${horario.aberto ? '#333' : '#999'};">${capitalizeFirst(dia)}</span>
                            <span style="color: ${horario.aberto ? '#28a745' : '#dc3545'};">${horario.aberto ? `${horario.inicio} - ${horario.fim}` : 'Fechado'}</span>
                        </div>
                    `).join('')}
                </div>
            </div>
            
            <!-- Informações de Entrega -->
            <div style="margin-bottom: 2rem;">
                <h4>Entrega</h4>
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem;">
                    <div style="background: #e8f5e8; padding: 1rem; border-radius: 8px; text-align: center;">
                        <i class="fas fa-clock" style="color: #28a745; font-size: 1.5rem; margin-bottom: 0.5rem;"></i>
                        <div style="font-weight: 600;">${company.tempo_medio_entrega} min</div>
                        <div style="color: #666; font-size: 0.9rem;">Tempo médio</div>
                    </div>
                    
                    <div style="background: #e8f5e8; padding: 1rem; border-radius: 8px; text-align: center;">
                        <i class="fas fa-truck" style="color: #28a745; font-size: 1.5rem; margin-bottom: 0.5rem;"></i>
                        <div style="font-weight: 600;">${company.taxa_entrega > 0 ? `R$ ${company.taxa_entrega.toFixed(2)}` : 'Grátis'}</div>
                        <div style="color: #666; font-size: 0.9rem;">Taxa de entrega</div>
                    </div>
                    
                    <div style="background: #e8f5e8; padding: 1rem; border-radius: 8px; text-align: center;">
                        <i class="fas fa-road" style="color: #28a745; font-size: 1.5rem; margin-bottom: 0.5rem;"></i>
                        <div style="font-weight: 600;">${company.raio_entrega} km</div>
                        <div style="color: #666; font-size: 0.9rem;">Raio de entrega</div>
                    </div>
                </div>
            </div>
            
            <!-- Botões de Ação -->
            <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
                ${window.currentUser ? `
                    <button class="btn btn-primary" onclick="startOrder(${company.id})">
                        <i class="fas fa-shopping-cart"></i> Fazer Pedido
                    </button>
                ` : `
                    <button class="btn btn-primary" onclick="showLogin()">
                        <i class="fas fa-sign-in-alt"></i> Fazer Login para Pedir
                    </button>
                `}
                
                <button class="btn btn-secondary" onclick="shareCompany(${company.id})">
                    <i class="fas fa-share"></i> Compartilhar
                </button>
                
                ${window.currentUser ? `
                    <button class="btn btn-secondary" onclick="toggleFavorite(${company.id})">
                        <i class="fas fa-heart"></i>
                    </button>
                ` : ''}
            </div>
        </div>
    `;
    
    document.getElementById('companyModal').style.display = 'block';
}

// Capitalizar primeira letra
function capitalizeFirst(string) {
    return string.charAt(0).toUpperCase() + string.slice(1);
}

// Scroll infinito
function handleInfiniteScroll() {
    const { scrollTop, scrollHeight, clientHeight } = document.documentElement;
    
    if (scrollTop + clientHeight >= scrollHeight - 100 && !isLoading && hasMore) {
        loadCompanies();
    }
}

// Carregar mais empresas
function loadMoreCompanies() {
    loadCompanies();
}

// Mostrar/ocultar loading
function showLoading(show) {
    document.getElementById('loading').style.display = show ? 'block' : 'none';
}

// Iniciar pedido
function startOrder(companyId) {
    // Redirecionar para página de pedido ou abrir modal
    showAlert('Funcionalidade de pedido em desenvolvimento', 'info');
}

// Compartilhar empresa
function shareCompany(companyId) {
    if (navigator.share) {
        navigator.share({
            title: 'Tem de Tudo - Empresa',
            text: 'Confira esta empresa no Tem de Tudo!',
            url: window.location.origin + '/catalogo.html#' + companyId
        });
    } else {
        // Fallback para copiar link
        const link = window.location.origin + '/catalogo.html#' + companyId;
        navigator.clipboard.writeText(link);
        showAlert('Link copiado para a área de transferência!', 'success');
    }
}

// Alternar favorito
async function toggleFavorite(companyId) {
    try {
        const response = await fetch('/api/user/favorites', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${window.authToken}`
            },
            body: JSON.stringify({ company_id: companyId })
        });
        
        const data = await response.json();
        
        if (data.success) {
            showAlert(data.message, 'success');
        } else {
            showAlert(data.message, 'error');
        }
    } catch (error) {
        console.error('Erro ao favoritar:', error);
        showAlert('Erro ao favoritar empresa', 'error');
    }
}

// Exportar funções para uso global
window.searchCompanies = searchCompanies;
window.loadMoreCompanies = loadMoreCompanies;
window.showCompanyDetails = showCompanyDetails;
window.startOrder = startOrder;
window.shareCompany = shareCompany;
window.toggleFavorite = toggleFavorite;

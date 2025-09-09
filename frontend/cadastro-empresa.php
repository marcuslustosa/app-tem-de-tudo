<?php include 'partials/header.php'; ?>

<main class="main">
    <div class="form-container">
        <div class="form-header">
            <i class="fas fa-building"></i>
            <h2>Cadastro de Empresa</h2>
            <p>Junte-se ao nosso programa de fidelidade</p>
        </div>

        <div class="progress-indicator">
            <div class="progress-step active" id="step1">
                <i class="fas fa-info-circle"></i>
                Informações
            </div>
            <div class="progress-step" id="step2">
                <i class="fas fa-images"></i>
                Documentos
            </div>
            <div class="progress-step" id="step3">
                <i class="fas fa-check"></i>
                Finalizar
            </div>
        </div>

        <form id="companyRegistrationForm" enctype="multipart/form-data" novalidate>
            <input type="hidden" name="tipo" value="empresa" />

            <!-- Seção 1: Informações Básicas -->
            <div class="form-section" id="section1">
                <div class="section-title">
                    <i class="fas fa-info-circle"></i>
                    Informações Básicas
                </div>

                <div class="form-group">
                    <label for="nome">Nome da Empresa</label>
                    <input type="text" id="nome" name="nome" required maxlength="150" placeholder="Nome fantasia da empresa" />
                    <div class="error-message" id="nome-error"></div>
                </div>

                <div class="form-row">
                    <div class="form-group">
                        <label for="email">E-mail</label>
                        <input type="email" id="email" name="email" required maxlength="100" placeholder="contato@empresa.com" />
                        <div class="error-message" id="email-error"></div>
                    </div>

                    <div class="form-group">
                        <label for="telefone">Telefone</label>
                        <input type="tel" id="telefone" name="telefone" required maxlength="20" placeholder="(00) 00000-0000" />
                        <div class="error-message" id="telefone-error"></div>
                    </div>
                </div>

                <div class="form-row">
                    <div class="form-group">
                        <label for="cnpj">CNPJ</label>
                        <input type="text" id="cnpj" name="cnpj" required maxlength="18" placeholder="00.000.000/0000-00" />
                        <div class="error-message" id="cnpj-error"></div>
                    </div>

                    <div class="form-group">
                        <label for="categoria">Categoria</label>
                        <select id="categoria" name="categoria" required>
                            <option value="">Selecione uma categoria</option>
                            <option value="alimentacao">🍽️ Alimentação</option>
                            <option value="varejo">🛍️ Varejo</option>
                            <option value="servicos">🔧 Serviços</option>
                            <option value="saude">🏥 Saúde</option>
                            <option value="educacao">📚 Educação</option>
                            <option value="beleza">💄 Beleza</option>
                            <option value="entretenimento">🎬 Entretenimento</option>
                        </select>
                        <div class="error-message" id="categoria-error"></div>
                    </div>
                </div>

                <div class="form-group">
                    <label for="endereco">Endereço Completo</label>
                    <input type="text" id="endereco" name="endereco" required maxlength="200" placeholder="Rua, número, bairro, cidade - UF" />
                    <div class="error-message" id="endereco-error"></div>
                </div>

                <div class="form-group">
                    <label for="descricao">Descrição da Empresa</label>
                    <textarea id="descricao" name="descricao" rows="4" maxlength="1000" placeholder="Descreva sua empresa, serviços oferecidos, diferenciais..."></textarea>
                    <div class="error-message" id="descricao-error"></div>
                </div>
            </div>

            <!-- Seção 2: Documentos e Fotos -->
            <div class="form-section" id="section2" style="display: none;">
                <div class="section-title">
                    <i class="fas fa-images"></i>
                    Documentos e Fotos
                </div>

                <div class="form-group">
                    <label>Fotos da Empresa (até 5 imagens)</label>
                    <div class="file-upload-area" onclick="document.getElementById('fotos').click()">
                        <i class="fas fa-camera"></i>
                        <p>Clique para adicionar fotos</p>
                        <small>ou arraste e solte aqui (PNG, JPG, máximo 5MB cada)</small>
                    </div>
                    <input type="file" id="fotos" name="fotos" accept="image/*" multiple class="file-input" />
                    <div id="fotos-preview" class="file-preview"></div>
                </div>

                <div class="form-group">
                    <label>Documentos para Aprovação</label>
                    <div class="file-upload-area" onclick="document.getElementById('documentos').click()">
                        <i class="fas fa-file-alt"></i>
                        <p>Clique para adicionar documentos</p>
                        <small>ou arraste e solte aqui (PDF, PNG, JPG)</small>
                    </div>
                    <input type="file" id="documentos" name="documentos" accept="application/pdf,image/*" multiple class="file-input" />
                    <div id="documentos-preview" class="file-preview"></div>
                </div>
            </div>

            <!-- Seção 3: Conta e Finalização -->
            <div class="form-section" id="section3" style="display: none;">
                <div class="section-title">
                    <i class="fas fa-lock"></i>
                    Conta de Acesso
                </div>

                <div class="form-row">
                    <div class="form-group">
                        <label for="password">Senha</label>
                        <div class="password-input-container">
                            <input type="password" id="password" name="password" required minlength="6" placeholder="Mínimo 6 caracteres" />
                            <button type="button" class="password-toggle" onclick="togglePassword('password')">
                                <i class="fas fa-eye" id="password-icon"></i>
                            </button>
                        </div>
                        <div class="error-message" id="password-error"></div>
                    </div>

                    <div class="form-group">
                        <label for="passwordConfirm">Confirmar Senha</label>
                        <div class="password-input-container">
                            <input type="password" id="passwordConfirm" name="passwordConfirm" required minlength="6" placeholder="Repita a senha" />
                            <button type="button" class="password-toggle" onclick="togglePassword('passwordConfirm')">
                                <i class="fas fa-eye" id="passwordConfirm-icon"></i>
                            </button>
                        </div>
                        <div class="error-message" id="passwordConfirm-error"></div>
                    </div>
                </div>

                <div class="terms-group">
                    <input type="checkbox" id="terms" name="terms" required />
                    <label for="terms">
                        Concordo com os <a href="#" onclick="alert('Termos de uso em desenvolvimento')">Termos de Uso</a> e
                        <a href="#" onclick="alert('Política de privacidade em desenvolvimento')">Política de Privacidade</a>
                    </label>
                </div>
            </div>

            <div class="form-navigation" style="display: flex; gap: 1rem; margin-top: 2rem;">
                <button type="button" class="btn btn-secondary" id="prevBtn" style="display: none; flex: 1;">
                    <i class="fas fa-arrow-left"></i> Anterior
                </button>
                <button type="button" class="btn btn-primary" id="nextBtn" style="flex: 2;">
                    Próximo <i class="fas fa-arrow-right"></i>
                </button>
                <button type="submit" class="btn-submit" id="submitBtn" style="display: none; flex: 2;">
                    <i class="fas fa-building"></i> Cadastrar Empresa
                </button>
            </div>
        </form>

        <div class="login-link">
            <p>Já tem uma conta?</p>
            <a href="login.html">Faça login aqui</a>
        </div>
    </div>
</main>

<script>
    let currentStep = 1;
    const totalSteps = 3;

    // Máscaras e validações
    function formatCNPJ(value) {
        return value
            .replace(/\D/g, '')
            .replace(/(\d{2})(\d)/, '$1.$2')
            .replace(/(\d{3})(\d)/, '$1.$2')
            .replace(/(\d{3})(\d)/, '$1/$2')
            .replace(/(\d{4})(\d{1,2})$/, '$1-$2');
    }

    function formatPhone(value) {
        return value
            .replace(/\D/g, '')
            .replace(/(\d{2})(\d)/, '($1) $2')
            .replace(/(\d{5})(\d{4})$/, '$1-$2');
    }

    function validateCNPJ(cnpj) {
        cnpj = cnpj.replace(/[^\d]/g, '');
        if (cnpj.length !== 14) return false;

        // Verifica se todos os dígitos são iguais
        if (/^(\d)\1+$/.test(cnpj)) return false;

        // Calcula primeiro dígito verificador
        let sum = 0;
        let weight = 5;
        for (let i = 0; i < 12; i++) {
            sum += parseInt(cnpj[i]) * weight;
            weight = weight === 2 ? 9 : weight - 1;
        }
        let remainder = sum % 11;
        if (remainder < 2) remainder = 0;
        else remainder = 11 - remainder;
        if (remainder !== parseInt(cnpj[12])) return false;

        // Calcula segundo dígito verificador
        sum = 0;
        weight = 6;
        for (let i = 0; i < 13; i++) {
            sum += parseInt(cnpj[i]) * weight;
            weight = weight === 2 ? 9 : weight - 1;
        }
        remainder = sum % 11;
        if (remainder < 2) remainder = 0;
        else remainder = 11 - remainder;
        if (remainder !== parseInt(cnpj[13])) return false;

        return true;
    }

    function showError(input, message) {
        const errorElement = document.getElementById(input.id + '-error');
        input.classList.add('error');
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }

    function hideError(input) {
        const errorElement = document.getElementById(input.id + '-error');
        input.classList.remove('error');
        errorElement.style.display = 'none';
    }

    function updateProgress() {
        for (let i = 1; i <= totalSteps; i++) {
            const stepElement = document.getElementById('step' + i);
            if (i < currentStep) {
                stepElement.className = 'progress-step completed';
            } else if (i === currentStep) {
                stepElement.className = 'progress-step active';
            } else {
                stepElement.className = 'progress-step';
            }
        }
    }

    function showStep(step) {
        for (let i = 1; i <= totalSteps; i++) {
            const section = document.getElementById('section' + i);
            section.style.display = i === step ? 'block' : 'none';
        }

        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        const submitBtn = document.getElementById('submitBtn');

        prevBtn.style.display = step > 1 ? 'block' : 'none';
        nextBtn.style.display = step < totalSteps ? 'block' : 'none';
        submitBtn.style.display = step === totalSteps ? 'block' : 'none';

        updateProgress();
    }

    function validateStep(step) {
        let isValid = true;

        if (step === 1) {
            const nome = document.getElementById('nome');
            if (!nome.value.trim()) {
                showError(nome, 'Nome da empresa é obrigatório');
                isValid = false;
            } else if (nome.value.trim().length < 2) {
                showError(nome, 'Nome deve ter pelo menos 2 caracteres');
                isValid = false;
            } else {
                hideError(nome);
            }

            const email = document.getElementById('email');
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!email.value.trim()) {
                showError(email, 'E-mail é obrigatório');
                isValid = false;
            } else if (!emailRegex.test(email.value)) {
                showError(email, 'E-mail inválido');
                isValid = false;
            } else {
                hideError(email);
            }

            const cnpj = document.getElementById('cnpj');
            if (!cnpj.value) {
                showError(cnpj, 'CNPJ é obrigatório');
                isValid = false;
            } else if (!validateCNPJ(cnpj.value)) {
                showError(cnpj, 'CNPJ inválido');
                isValid = false;
            } else {
                hideError(cnpj);
            }

            const categoria = document.getElementById('categoria');
            if (!categoria.value) {
                showError(categoria, 'Categoria é obrigatória');
                isValid = false;
            } else {
                hideError(categoria);
            }

            const endereco = document.getElementById('endereco');
            if (!endereco.value.trim()) {
                showError(endereco, 'Endereço é obrigatório');
                isValid = false;
            } else {
                hideError(endereco);
            }

            const telefone = document.getElementById('telefone');
            const telefoneRegex = /^\(\d{2}\) \d{5}-\d{4}$/;
            if (!telefone.value) {
                showError(telefone, 'Telefone é obrigatório');
                isValid = false;
            } else if (!telefoneRegex.test(telefone.value)) {
                showError(telefone, 'Telefone inválido');
                isValid = false;
            } else {
                hideError(telefone);
            }
        }

        return isValid;
    }

    // File handling
    function handleFileSelect(input, previewId, maxFiles = 5) {
        const files = Array.from(input.files);
        const preview = document.getElementById(previewId);

        if (files.length > maxFiles) {
            alert(`Máximo de ${maxFiles} arquivos permitidos`);
            input.value = '';
            return;
        }

        preview.innerHTML = '';

        files.forEach((file, index) => {
            const reader = new FileReader();
            reader.onload = function(e) {
                const fileItem = document.createElement('div');
                fileItem.className = 'file-item';

                if (file.type.startsWith('image/')) {
                    fileItem.innerHTML = `
                        <img src="${e.target.result}" alt="${file.name}">
                        <button type="button" class="remove-file" onclick="removeFile('${previewId}', ${index})">&times;</button>
                    `;
                } else {
                    fileItem.innerHTML = `
                        <div class="file-info">
                            <i class="fas fa-file"></i><br>
                            ${file.name}
                        </div>
                        <button type="button" class="remove-file" onclick="removeFile('${previewId}', ${index})">&times;</button>
                    `;
                }

                preview.appendChild(fileItem);
            };
            reader.readAsDataURL(file);
        });
    }

    function removeFile(previewId, index) {
        const input = document.getElementById(previewId.replace('-preview', ''));
        const files = Array.from(input.files);
        files.splice(index, 1);

        // Create new FileList
        const dt = new DataTransfer();
        files.forEach(file => dt.items.add(file));
        input.files = dt.files;

        handleFileSelect(input, previewId);
    }

    // Event listeners
    document.getElementById('cnpj').addEventListener('input', function(e) {
        e.target.value = formatCNPJ(e.target.value);
        if (e.target.value.length === 18) {
            if (!validateCNPJ(e.target.value)) {
                showError(e.target, 'CNPJ inválido');
            } else {
                hideError(e.target);
            }
        }
    });

    document.getElementById('telefone').addEventListener('input', function(e) {
        e.target.value = formatPhone(e.target.value);
    });

    document.getElementById('fotos').addEventListener('change', function(e) {
        handleFileSelect(e.target, 'fotos-preview', 5);
    });

    document.getElementById('documentos').addEventListener('change', function(e) {
        handleFileSelect(e.target, 'documentos-preview', 10);
    });

    // Drag and drop
    ['fotos', 'documentos'].forEach(id => {
        const area = document.querySelector(`[onclick*="document.getElementById('${id}')"]`);
        const input = document.getElementById(id);

        area.addEventListener('dragover', function(e) {
            e.preventDefault();
            this.classList.add('dragover');
        });

        area.addEventListener('dragleave', function(e) {
            e.preventDefault();
            this.classList.remove('dragover');
        });

        area.addEventListener('drop', function(e) {
            e.preventDefault();
            this.classList.remove('dragover');

            const files = e.dataTransfer.files;
            const dt = new DataTransfer();
            for (let file of files) {
                dt.items.add(file);
            }
            input.files = dt.files;
            input.dispatchEvent(new Event('change'));
        });
    });

    // Navigation
    document.getElementById('nextBtn').addEventListener('click', function() {
        if (validateStep(currentStep)) {
            currentStep++;
            showStep(currentStep);
        }
    });

    document.getElementById('prevBtn').addEventListener('click', function() {
        currentStep--;
        showStep(currentStep);
    });

    // Form submission
    document.getElementById('companyRegistrationForm').addEventListener('submit', async (e) => {
        e.preventDefault();

        if (!validateStep(currentStep)) {
            return;
        }

        const submitBtn = document.getElementById('submitBtn');
        const originalText = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Cadastrando...';

        const formData = new FormData(document.getElementById('companyRegistrationForm'));

        // Clean CNPJ
        const cnpjValue = document.getElementById('cnpj').value.replace(/[^\d]/g, '');
        formData.set('cnpj', cnpjValue);

        try {
            const response = await fetch('/api/auth/register', {
                method: 'POST',
                body: formData
            });

            const data = await response.json();

            if (data.success) {
                submitBtn.innerHTML = '<i class="fas fa-check"></i> Cadastrado!';
                submitBtn.style.background = 'linear-gradient(45deg, #28a745, #20c997)';

                setTimeout(() => {
                    alert('Cadastro realizado com sucesso! Aguarde aprovação do Master Admin.');
                    window.location.href = 'login.html';
                }, 1000);
            } else {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalText;
                alert('Erro: ' + data.message);
            }
        } catch (error) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;
            alert('Erro ao cadastrar empresa. Tente novamente mais tarde.');
            console.error(error);
        }
    });

    // Password toggle functionality
    function togglePassword(inputId) {
        const input = document.getElementById(inputId);
        const icon = document.getElementById(inputId + '-icon');

        if (input.type === 'password') {
            input.type = 'text';
            icon.className = 'fas fa-eye-slash';
        } else {
            input.type = 'password';
            icon.className = 'fas fa-eye';
        }
    }

    // Initialize
    showStep(currentStep);
</script>
</body>
</html>
=======
<?php include 'partials/header.php'; ?>

<main class="main">
    <div class="form-container">
        <div class="form-header">
            <i class="fas fa-building"></i>
            <h2>Cadastro de Empresa</h2>
            <p>Junte-se ao nosso programa de fidelidade</p>
        </div>

        <div class="progress-indicator">
            <div class="progress-step active" id="step1">
                <i class="fas fa-info-circle"></i>
                Informações
            </div>
            <div class="progress-step" id="step2">
                <i class="fas fa-images"></i>
                Documentos
            </div>
            <div class="progress-step" id="step3">
                <i class="fas fa-check"></i>
                Finalizar
            </div>
        </div>

        <form id="companyRegistrationForm" enctype="multipart/form-data" novalidate>
            <input type="hidden" name="tipo" value="empresa" />

            <!-- Seção 1: Informações Básicas -->
            <div class="form-section" id="section1">
                <div class="section-title">
                    <i class="fas fa-info-circle"></i>
                    Informações Básicas
                </div>

                <div class="form-group">
                    <label for="nome">Nome da Empresa</label>
                    <input type="text" id="nome" name="nome" required maxlength="150" placeholder="Nome fantasia da empresa" />
                    <div class="error-message" id="nome-error"></div>
                </div>

                <div class="form-row">
                    <div class="form-group">
                        <label for="email">E-mail</label>
                        <input type="email" id="email" name="email" required maxlength="100" placeholder="contato@empresa.com" />
                        <div class="error-message" id="email-error"></div>
                    </div>

                    <div class="form-group">
                        <label for="telefone">Telefone</label>
                        <input type="tel" id="telefone" name="telefone" required maxlength="20" placeholder="(00) 00000-0000" />
                        <div class="error-message" id="telefone-error"></div>
                    </div>
                </div>

                <div class="form-row">
                    <div class="form-group">
                        <label for="cnpj">CNPJ</label>
                        <input type="text" id="cnpj" name="cnpj" required maxlength="18" placeholder="00.000.000/0000-00" />
                        <div class="error-message" id="cnpj-error"></div>
                    </div>

                    <div class="form-group">
                        <label for="categoria">Categoria</label>
                        <select id="categoria" name="categoria" required>
                            <option value="">Selecione uma categoria</option>
                            <option value="alimentacao">🍽️ Alimentação</option>
                            <option value="varejo">🛍️ Varejo</option>
                            <option value="servicos">🔧 Serviços</option>
                            <option value="saude">🏥 Saúde</option>
                            <option value="educacao">📚 Educação</option>
                            <option value="beleza">💄 Beleza</option>
                            <option value="entretenimento">🎬 Entretenimento</option>
                        </select>
                        <div class="error-message" id="categoria-error"></div>
                    </div>
                </div>

                <div class="form-group">
                    <label for="endereco">Endereço Completo</label>
                    <input type="text" id="endereco" name="endereco" required maxlength="200" placeholder="Rua, número, bairro, cidade - UF" />
                    <div class="error-message" id="endereco-error"></div>
                </div>

                <div class="form-group">
                    <label for="descricao">Descrição da Empresa</label>
                    <textarea id="descricao" name="descricao" rows="4" maxlength="1000" placeholder="Descreva sua empresa, serviços oferecidos, diferenciais..."></textarea>
                    <div class="error-message" id="descricao-error"></div>
                </div>
            </div>

            <!-- Seção 2: Documentos e Fotos -->
            <div class="form-section" id="section2" style="display: none;">
                <div class="section-title">
                    <i class="fas fa-images"></i>
                    Documentos e Fotos
                </div>

                <div class="form-group">
                    <label>Fotos da Empresa (até 5 imagens)</label>
                    <div class="file-upload-area" onclick="document.getElementById('fotos').click()">
                        <i class="fas fa-camera"></i>
                        <p>Clique para adicionar fotos</p>
                        <small>ou arraste e solte aqui (PNG, JPG, máximo 5MB cada)</small>
                    </div>
                    <input type="file" id="fotos" name="fotos" accept="image/*" multiple class="file-input" />
                    <div id="fotos-preview" class="file-preview"></div>
                </div>

                <div class="form-group">
                    <label>Documentos para Aprovação</label>
                    <div class="file-upload-area" onclick="document.getElementById('documentos').click()">
                        <i class="fas fa-file-alt"></i>
                        <p>Clique para adicionar documentos</p>
                        <small>ou arraste e solte aqui (PDF, PNG, JPG)</small>
                    </div>
                    <input type="file" id="documentos" name="documentos" accept="application/pdf,image/*" multiple class="file-input" />
                    <div id="documentos-preview" class="file-preview"></div>
                </div>
            </div>

            <!-- Seção 3: Conta e Finalização -->
            <div class="form-section" id="section3" style="display: none;">
                <div class="section-title">
                    <i class="fas fa-lock"></i>
                    Conta de Acesso
                </div>

                <div class="form-row">
                    <div class="form-group">
                        <label for="password">Senha</label>
                        <div class="password-input-container">
                            <input type="password" id="password" name="password" required minlength="6" placeholder="Mínimo 6 caracteres" />
                            <button type="button" class="password-toggle" onclick="togglePassword('password')">
                                <i class="fas fa-eye" id="password-icon"></i>
                            </button>
                        </div>
                        <div class="error-message" id="password-error"></div>
                    </div>

                    <div class="form-group">
                        <label for="passwordConfirm">Confirmar Senha</label>
                        <div class="password-input-container">
                            <input type="password" id="passwordConfirm" name="passwordConfirm" required minlength="6" placeholder="Repita a senha" />
                            <button type="button" class="password-toggle" onclick="togglePassword('passwordConfirm')">
                                <i class="fas fa-eye" id="passwordConfirm-icon"></i>
                            </button>
                        </div>
                        <div class="error-message" id="passwordConfirm-error"></div>
                    </div>
                </div>

                <div class="terms-group">
                    <input type="checkbox" id="terms" name="terms" required />
                    <label for="terms">
                        Concordo com os <a href="#" onclick="alert('Termos de uso em desenvolvimento')">Termos de Uso</a> e
                        <a href="#" onclick="alert('Política de privacidade em desenvolvimento')">Política de Privacidade</a>
                    </label>
                </div>
            </div>

            <div class="form-navigation" style="display: flex; gap: 1rem; margin-top: 2rem;">
                <button type="button" class="btn btn-secondary" id="prevBtn" style="display: none; flex: 1;">
                    <i class="fas fa-arrow-left"></i> Anterior
                </button>
                <button type="button" class="btn btn-primary" id="nextBtn" style="flex: 2;">
                    Próximo <i class="fas fa-arrow-right"></i>
                </button>
                <button type="submit" class="btn-submit" id="submitBtn" style="display: none; flex: 2;">
                    <i class="fas fa-building"></i> Cadastrar Empresa
                </button>
            </div>
        </form>

        <div class="login-link">
            <p>Já tem uma conta?</p>
            <a href="login.html">Faça login aqui</a>
        </div>
    </div>
</main>

<script>
    let currentStep = 1;
    const totalSteps = 3;

    // Máscaras e validações
    function formatCNPJ(value) {
        return value
            .replace(/\D/g, '')
            .replace(/(\d{2})(\d)/, '$1.$2')
            .replace(/(\d{3})(\d)/, '$1.$2')
            .replace(/(\d{3})(\d)/, '$1/$2')
            .replace(/(\d{4})(\d{1,2})$/, '$1-$2');
    }

    function formatPhone(value) {
        return value
            .replace(/\D/g, '')
            .replace(/(\d{2})(\d)/, '($1) $2')
            .replace(/(\d{5})(\d{4})$/, '$1-$2');
    }

    function validateCNPJ(cnpj) {
        cnpj = cnpj.replace(/[^\d]/g, '');
        if (cnpj.length !== 14) return false;

        // Verifica se todos os dígitos são iguais
        if (/^(\d)\1+$/.test(cnpj)) return false;

        // Calcula primeiro dígito verificador
        let sum = 0;
        let weight = 5;
        for (let i = 0; i < 12; i++) {
            sum += parseInt(cnpj[i]) * weight;
            weight = weight === 2 ? 9 : weight - 1;
        }
        let remainder = sum % 11;
        if (remainder < 2) remainder = 0;
        else remainder = 11 - remainder;
        if (remainder !== parseInt(cnpj[12])) return false;

        // Calcula segundo dígito verificador
        sum = 0;
        weight = 6;
        for (let i = 0; i < 13; i++) {
            sum += parseInt(cnpj[i]) * weight;
            weight = weight === 2 ? 9 : weight - 1;
        }
        remainder = sum % 11;
        if (remainder < 2) remainder = 0;
        else remainder = 11 - remainder;
        if (remainder !== parseInt(cnpj[13])) return false;

        return true;
    }

    function showError(input, message) {
        const errorElement = document.getElementById(input.id + '-error');
        input.classList.add('error');
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }

    function hideError(input) {
        const errorElement = document.getElementById(input.id + '-error');
        input.classList.remove('error');
        errorElement.style.display = 'none';
    }

    function updateProgress() {
        for (let i = 1; i <= totalSteps; i++) {
            const stepElement = document.getElementById('step' + i);
            if (i < currentStep) {
                stepElement.className = 'progress-step completed';
            } else if (i === currentStep) {
                stepElement.className = 'progress-step active';
            } else {
                stepElement.className = 'progress-step';
            }
        }
    }

    function showStep(step) {
        for (let i = 1; i <= totalSteps; i++) {
            const section = document.getElementById('section' + i);
            section.style.display = i === step ? 'block' : 'none';
        }

        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        const submitBtn = document.getElementById('submitBtn');

        prevBtn.style.display = step > 1 ? 'block' : 'none';
        nextBtn.style.display = step < totalSteps ? 'block' : 'none';
        submitBtn.style.display = step === totalSteps ? 'block' : 'none';

        updateProgress();
    }

    function validateStep(step) {
        let isValid = true;

        if (step === 1) {
            const nome = document.getElementById('nome');
            if (!nome.value.trim()) {
                showError(nome, 'Nome da empresa é obrigatório');
                isValid = false;
            } else if (nome.value.trim().length < 2) {
                showError(nome, 'Nome deve ter pelo menos 2 caracteres');
                isValid = false;
            } else {
                hideError(nome);
            }

            const email = document.getElementById('email');
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!email.value.trim()) {
                showError(email, 'E-mail é obrigatório');
                isValid = false;
            } else if (!emailRegex.test(email.value)) {
                showError(email, 'E-mail inválido');
                isValid = false;
            } else {
                hideError(email);
            }

            const cnpj = document.getElementById('cnpj');
            if (!cnpj.value) {
                showError(cnpj, 'CNPJ é obrigatório');
                isValid = false;
            } else if (!validateCNPJ(cnpj.value)) {
                showError(cnpj, 'CNPJ inválido');
                isValid = false;
            } else {
                hideError(cnpj);
            }

            const categoria = document.getElementById('categoria');
            if (!categoria.value) {
                showError(categoria, 'Categoria é obrigatória');
                isValid = false;
            } else {
                hideError(categoria);
            }

            const endereco = document.getElementById('endereco');
            if (!endereco.value.trim()) {
                showError(endereco, 'Endereço é obrigatório');
                isValid = false;
            } else {
                hideError(endereco);
            }

            const telefone = document.getElementById('telefone');
            const telefoneRegex = /^\(\d{2}\) \d{5}-\d{4}$/;
            if (!telefone.value) {
                showError(telefone, 'Telefone é obrigatório');
                isValid = false;
            } else if (!telefoneRegex.test(telefone.value)) {
                showError(telefone, 'Telefone inválido');
                isValid = false;
            } else {
                hideError(telefone);
            }
        }

        return isValid;
    }

    // File handling
    function handleFileSelect(input, previewId, maxFiles = 5) {
        const files = Array.from(input.files);
        const preview = document.getElementById(previewId);

        if (files.length > maxFiles) {
            alert(`Máximo de ${maxFiles} arquivos permitidos`);
            input.value = '';
            return;
        }

        preview.innerHTML = '';

        files.forEach((file, index) => {
            const reader = new FileReader();
            reader.onload = function(e) {
                const fileItem = document.createElement('div');
                fileItem.className = 'file-item';

                if (file.type.startsWith('image/')) {
                    fileItem.innerHTML = `
                        <img src="${e.target.result}" alt="${file.name}">
                        <button type="button" class="remove-file" onclick="removeFile('${previewId}', ${index})">&times;</button>
                    `;
                } else {
                    fileItem.innerHTML = `
                        <div class="file-info">
                            <i class="fas fa-file"></i><br>
                            ${file.name}
                        </div>
                        <button type="button" class="remove-file" onclick="removeFile('${previewId}', ${index})">&times;</button>
                    `;
                }

                preview.appendChild(fileItem);
            };
            reader.readAsDataURL(file);
        });
    }

    function removeFile(previewId, index) {
        const input = document.getElementById(previewId.replace('-preview', ''));
        const files = Array.from(input.files);
        files.splice(index, 1);

        // Create new FileList
        const dt = new

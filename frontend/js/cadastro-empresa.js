document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('companyRegisterForm');
    const packageCards = document.querySelectorAll('.package-card');
    const selectedPackageInput = document.getElementById('selectedPackage');

    // Handle package selection
    packageCards.forEach(card => {
        card.addEventListener('click', () => {
            packageCards.forEach(c => c.classList.remove('selected'));
            card.classList.add('selected');
            selectedPackageInput.value = card.getAttribute('data-package');
        });
    });

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Basic validation
        if (!selectedPackageInput.value) {
            alert('Por favor, selecione um plano de fidelidade.');
            return;
        }

        const password = form.companyPassword.value;
        const confirmPassword = form.companyConfirmPassword.value;
        if (password !== confirmPassword) {
            alert('As senhas não coincidem.');
            return;
        }

        // Prepare form data
        const formData = new FormData(form);

        try {
            const response = await fetch('/api/companies', {
                method: 'POST',
                body: formData
            });

            if (response.ok) {
                alert('Cadastro realizado com sucesso! Aguarde a aprovação.');
                window.location.href = 'index.html';
            } else {
                const errorData = await response.json();
                alert('Erro no cadastro: ' + (errorData.message || 'Tente novamente.'));
            }
        } catch (error) {
            alert('Erro ao enviar o formulário. Tente novamente.');
            console.error(error);
        }
    });
});

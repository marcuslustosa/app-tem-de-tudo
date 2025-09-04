document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('userRegisterForm');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const password = form.userPassword.value;
        const confirmPassword = form.userConfirmPassword.value;
        if (password !== confirmPassword) {
            alert('As senhas não coincidem.');
            return;
        }

        const data = {
            name: form.userName.value,
            email: form.userEmail.value,
            phone: form.userPhone.value,
            birthDate: form.userBirthDate.value,
            password: password,
            terms: form.termsAccept.checked,
            newsletter: form.newsletterAccept.checked
        };

        try {
            const response = await fetch('/api/users', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            });

            if (response.ok) {
                alert('Cadastro realizado com sucesso! Faça login para continuar.');
                window.location.href = 'login.html';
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

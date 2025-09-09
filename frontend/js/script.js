// Main JavaScript file for Tem de Tudo website

// Include HTML functionality (similar to w3-include-html)
function includeHTML() {
    const elements = document.querySelectorAll('[w3-include-html]');
    elements.forEach(element => {
        const file = element.getAttribute('w3-include-html');
        if (file) {
            fetch(file)
                .then(response => response.text())
                .then(data => {
                    element.innerHTML = data;
                    element.removeAttribute('w3-include-html');
                    // Re-run includeHTML in case the included file also has includes
                    includeHTML();
                })
                .catch(error => {
                    console.error('Error loading file:', file, error);
                    element.innerHTML = '<p>Error loading content</p>';
                });
        }
    });
}

// Smooth scrolling for anchor links
function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Navigation active state
function setActiveNavLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav a');

    navLinks.forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href');
        if (href === currentPage) {
            link.classList.add('active');
        }
    });
}

// Intersection Observer for animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
            }
        });
    }, observerOptions);

    // Observe all cards and sections
    document.querySelectorAll('.card, .section').forEach(element => {
        observer.observe(element);
    });
}

// Mobile menu toggle (if needed in the future)
function initMobileMenu() {
    // This can be expanded if a mobile menu is added later
    const nav = document.querySelector('.nav');
    if (nav) {
        // Add mobile menu functionality here if needed
    }
}

// Form validation helpers
function showFormError(input, message) {
    const formGroup = input.closest('.form-group');
    let errorElement = formGroup.querySelector('.error-message');

    if (!errorElement) {
        errorElement = document.createElement('div');
        errorElement.className = 'error-message';
        errorElement.style.cssText = 'color: #ff6b6b; font-size: 0.9rem; margin-top: 0.5rem;';
        formGroup.appendChild(errorElement);
    }

    errorElement.textContent = message;
    errorElement.style.display = 'block';
    input.style.borderColor = '#ff6b6b';
}

function hideFormError(input) {
    const formGroup = input.closest('.form-group');
    const errorElement = formGroup.querySelector('.error-message');

    if (errorElement) {
        errorElement.style.display = 'none';
    }
    input.style.borderColor = 'rgba(255, 215, 0, 0.3)';
}

// Generic form validation
function validateForm(form) {
    let isValid = true;
    const requiredInputs = form.querySelectorAll('input[required], textarea[required], select[required]');

    requiredInputs.forEach(input => {
        if (!input.value.trim()) {
            showFormError(input, 'Este campo é obrigatório');
            isValid = false;
        } else {
            hideFormError(input);
        }

        // Email validation
        if (input.type === 'email' && input.value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(input.value)) {
                showFormError(input, 'E-mail inválido');
                isValid = false;
            }
        }

        // Phone validation
        if (input.type === 'tel' && input.value) {
            const phoneRegex = /^\(\d{2}\)\s\d{4,5}-\d{4}$/;
            if (!phoneRegex.test(input.value)) {
                showFormError(input, 'Telefone deve estar no formato (11) 99999-9999');
                isValid = false;
            }
        }

        // Password validation
        if (input.type === 'password' && input.value) {
            if (input.value.length < 6) {
                showFormError(input, 'A senha deve ter pelo menos 6 caracteres');
                isValid = false;
            }
        }
    });

    return isValid;
}

// Loading state for buttons
function setLoadingState(button, loading = true) {
    if (loading) {
        button.disabled = true;
        button.setAttribute('data-original-text', button.innerHTML);
        button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
    } else {
        button.disabled = false;
        button.innerHTML = button.getAttribute('data-original-text') || 'Enviar';
    }
}

// Lightbox functionality
function initLightbox() {
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');

    if (!lightbox) return;

    // Close lightbox when clicking outside the image
    lightbox.addEventListener('click', function(e) {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    // Close lightbox with ESC key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && lightbox.classList.contains('active')) {
            closeLightbox();
        }
    });
}

function openLightbox(src, alt) {
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');

    if (lightbox && lightboxImg) {
        lightboxImg.src = src;
        lightboxImg.alt = alt;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    if (lightbox) {
        lightbox.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
}

// Points system functions
function addPoints(points) {
    const currentPoints = parseInt(localStorage.getItem('userPoints') || '0');
    const newPoints = currentPoints + points;
    localStorage.setItem('userPoints', newPoints.toString());

    // Update points display if element exists
    const pointsElement = document.getElementById('userPoints');
    if (pointsElement) {
        pointsElement.textContent = newPoints;
    }

    // Trigger points update event
    window.dispatchEvent(new CustomEvent('pointsUpdated', { detail: { points: newPoints } }));
}

function getUserPoints() {
    return parseInt(localStorage.getItem('userPoints') || '0');
}

// Reviews system functions
function saveReview(companyId, review) {
    const reviews = JSON.parse(localStorage.getItem(`reviews_${companyId}`) || '[]');
    reviews.push({
        ...review,
        date: new Date().toISOString(),
        id: Date.now()
    });
    localStorage.setItem(`reviews_${companyId}`, JSON.stringify(reviews));
    return reviews;
}

function getReviews(companyId) {
    return JSON.parse(localStorage.getItem(`reviews_${companyId}`) || '[]');
}

// User type selection for registration
function initUserTypeSelection() {
    const userTypeRadios = document.querySelectorAll('input[name="userType"]');
    const empresaFields = document.getElementById('empresaFields');
    const clienteFields = document.getElementById('clienteFields');

    if (userTypeRadios.length > 0) {
        userTypeRadios.forEach(radio => {
            radio.addEventListener('change', function() {
                if (empresaFields && clienteFields) {
                    if (this.value === 'empresa') {
                        empresaFields.style.display = 'block';
                        clienteFields.style.display = 'none';
                    } else {
                        empresaFields.style.display = 'none';
                        clienteFields.style.display = 'block';
                    }
                }
            });
        });
    }
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Include HTML files
    includeHTML();

    // Initialize features after a short delay to allow includes to load
    setTimeout(() => {
        initSmoothScrolling();
        setActiveNavLink();
        initScrollAnimations();
        initMobileMenu();
        initLightbox();
        initUserTypeSelection();
    }, 100);
});

// Global functions
window.validateForm = validateForm;
window.showFormError = showFormError;
window.hideFormError = hideFormError;
window.setLoadingState = setLoadingState;
window.openLightbox = openLightbox;
window.closeLightbox = closeLightbox;
window.addPoints = addPoints;
window.getUserPoints = getUserPoints;
window.saveReview = saveReview;
window.getReviews = getReviews;

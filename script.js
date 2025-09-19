document.addEventListener('DOMContentLoaded', function() {
    const form = document.querySelector('.contact-form');
    const firstName = document.getElementById('first-name');
    const lastName = document.getElementById('last-name');
    const email = document.getElementById('email');
    const queryType = document.getElementsByName('query-type');
    const message = document.getElementById('message');
    const consent = document.getElementById('consent');
    const submitBtn = form.querySelector('button[type="submit"]');

    function validateField(field) {
        if (!field.value.trim()) {
            return false;
        }
        return true;
    }

    function validateEmail(email) {
        const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return pattern.test(email.value.trim());
    }

    function validateRadio(radios) {
        for (const radio of radios) {
            if (radio.checked) {
                return true;
            }
        }
        return false;
    }

    function validateConsent(consent) {
        return consent.checked;
    }

    function showFeedback(element, message, isValid) {
        const feedbackContainer = element.parentElement;
        let feedbackElement = feedbackContainer.querySelector('.feedback-message');
        
        if (!feedbackElement) {
            feedbackElement = document.createElement('span');
            feedbackElement.classList.add('feedback-message');
            feedbackContainer.appendChild(feedbackElement);
        }

        if (isValid) {
            element.classList.remove('error');
            feedbackElement.textContent = '';
        } else {
            element.classList.add('error');
            feedbackElement.textContent = message;
        }
    }

    form.addEventListener('submit', function(event) {
        event.preventDefault();

        let isValid = true;

        // Validação dos campos de texto
        isValid = validateField(firstName) && isValid;
        showFeedback(firstName, 'Campo obrigatório', validateField(firstName));

        isValid = validateField(lastName) && isValid;
        showFeedback(lastName, 'Campo obrigatório', validateField(lastName));

        isValid = validateEmail(email) && isValid;
        showFeedback(email, 'Por favor, insira um e-mail válido', validateEmail(email));

        isValid = validateField(message) && isValid;
        showFeedback(message, 'Campo obrigatório', validateField(message));

        // Validação do tipo de consulta (rádio buttons)
        const queryWrapper = document.querySelector('.radio-group');
        const isQueryTypeValid = validateRadio(queryType);
        if (!isQueryTypeValid) {
            queryWrapper.classList.add('error');
            isValid = false;
        } else {
            queryWrapper.classList.remove('error');
        }

        // Validação do consentimento
        isValid = validateConsent(consent) && isValid;
        showFeedback(consent, 'Você deve consentir para prosseguir', validateConsent(consent));

        if (isValid) {
            // Se tudo estiver válido, você pode enviar o formulário
            // Neste exemplo, apenas exibimos uma mensagem
            alert('Formulário enviado com sucesso!');
            form.reset();
        }
    });
});
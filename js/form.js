/**
 * Form Validation and Submission
 */

export function initBookingForm() {
    const form = document.getElementById('booking-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        if (validateForm(form)) {
            const formData = new FormData(form);
            const name = form.querySelector('input[type="text"]').value;
            const phone = form.querySelector('input[type="tel"]').value;
            const email = form.querySelector('input[type="email"]').value;

            // Get Selects safely
            const interestSelect = form.querySelectorAll('select')[0];
            const interest = interestSelect.options[interestSelect.selectedIndex].text;

            const destSelect = form.querySelectorAll('select')[1];
            const dest = destSelect.options[destSelect.selectedIndex].text;

            const officeSelect = document.getElementById('office-select');
            const office = officeSelect.value ? officeSelect.options[officeSelect.selectedIndex].text : 'Não selecionado';

            const msg = form.querySelector('textarea').value;

            const whatsappMsg = `*Nova Solicitação de Reserva*%0A%0A*Nome:* ${name}%0A*Telefone:* ${phone}%0A*Email:* ${email}%0A*Interesse:* ${interest}%0A*Destino:* ${dest}%0A*Escritório:* ${office}%0A*Mensagem:* ${msg}`;

            // Button Feedback
            const btn = form.querySelector('button[type="submit"]');
            const originalText = btn.innerHTML;
            btn.innerHTML = '🔄 Redirecionando...';

            setTimeout(() => {
                window.open(`https://wa.me/244972097930?text=${whatsappMsg}`, '_blank');
                btn.innerHTML = originalText;
                form.reset();
            }, 1000);
        }
    });
}

function validateForm(form) {
    let isValid = true;
    const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');

    inputs.forEach(input => {
        if (!input.value.trim()) {
            showError(input, 'Este campo é obrigatório');
            isValid = false;
        } else {
            if (input.type === 'email' && !validateEmail(input.value)) {
                showError(input, 'Email inválido');
                isValid = false;
            } else {
                clearError(input);
            }
        }
    });

    return isValid;
}

function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function showError(input, message) {
    const group = input.parentElement;
    let error = group.querySelector('.error-msg');

    if (!error) {
        error = document.createElement('span');
        error.className = 'error-msg text-red-500 text-xs mt-1 block';
        group.appendChild(error);
    }

    error.textContent = message;
    input.classList.add('border-red-500');
}

function clearError(input) {
    const group = input.parentElement;
    const error = group.querySelector('.error-msg');

    if (error) {
        error.remove();
    }
    input.classList.remove('border-red-500');
}

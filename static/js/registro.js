document.addEventListener('DOMContentLoaded', function() {
        const strengthBars = [
        document.getElementById('strength-bar-1'),
        document.getElementById('strength-bar-2'),
        document.getElementById('strength-bar-3'),
        document.getElementById('strength-bar-4')
    ];
    const strengthText = document.getElementById('password-strength-text');
    initCarousel();

    function initCarousel() {
        const slides = document.querySelectorAll(".carousel img");
        let current = 0;
                setInterval(() => {
            slides[current].classList.remove("active");
            current = (current + 1) % slides.length;
            slides[current].classList.add("active");
        }, 5000);

        slides.forEach(img => {
            const newImg = new Image();
            newImg.src = img.src;
        });
    }

    function validateForm(formData) {
        let isValid = true;
        
        if (!validateName()) isValid = false;
        if (!validateEmail()) isValid = false;
        if (!validatePassword()) isValid = false;
        if (!validatePasswordMatch()) isValid = false;
        if (!validateTerms()) isValid = false;
        
        return isValid;
    }

    function validateName() {
        const name = nameInput.value.trim();
        
        if (!name) {
            setFieldError(nameInput, 'El nombre es requerido');
            return false;
        }
        
        if (name.length < 2) {
            setFieldError(nameInput, 'El nombre debe tener al menos 2 caracteres');
            return false;
        }
        
        if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(name)) {
            setFieldError(nameInput, 'El nombre solo puede contener letras');
            return false;
        }
        
        setFieldSuccess(nameInput);
        return true;
    }

    function validateEmail() {
        const email = emailInput.value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (!email) {
            setFieldError(emailInput, 'El email es requerido');
            return false;
        }
        
        if (!emailRegex.test(email)) {
            setFieldError(emailInput, 'Formato de email inválido');
            return false;
        }
        
        setFieldSuccess(emailInput);
        return true;
    }

    function validatePassword() {
        const password = passwordInput.value;
        
        if (!password) {
            setFieldError(passwordInput, 'La contraseña es requerida');
            return false;
        }
        
        if (password.length < 8) {
            setFieldError(passwordInput, 'La contraseña debe tener al menos 8 caracteres');
            return false;
        }
        
        if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(password)) {
            setFieldError(passwordInput, 'Debe incluir mayúscula, minúscula y número');
            return false;
        }
        
        setFieldSuccess(passwordInput);
        return true;
    }

    function validatePasswordMatch() {
        const password = passwordInput.value;
        const confirmPassword = confirmPasswordInput.value;
        
        if (!confirmPassword) {
            setFieldError(confirmPasswordInput, 'Confirma tu contraseña');
            return false;
        }
        
        if (password !== confirmPassword) {
            setFieldError(confirmPasswordInput, 'Las contraseñas no coinciden');
            return false;
        }
        
        setFieldSuccess(confirmPasswordInput);
        return true;
    }

    function validateTerms() {
        if (!termsCheckbox.checked) {
            showNotification('Debes aceptar los términos y condiciones', 'error');
            termsCheckbox.focus();
            return false;
        }
        return true;
    }

    function updatePasswordStrength() {
        const password = passwordInput.value;
        let strength = 0;
        let strengthText = '';
        let color = '';
        
        // Criterios de fortaleza de contrañsea
        if (password.length >= 8) strength++;
        if (/[a-z]/.test(password)) strength++;
        if (/[A-Z]/.test(password)) strength++;
        if (/\d/.test(password)) strength++;
        if (/[^a-zA-Z\d]/.test(password)) strength++;
        
        // Determinar color y texto
        switch (strength) {
            case 0:
            case 1:
                strengthText = 'Muy débil';
                color = '#ef4444'; // red
                break;
            case 2:
                strengthText = 'Débil';
                color = '#f97316'; // orange
                break;
            case 3:
                strengthText = 'Regular';
                color = '#eab308'; // yellow
                break;
            case 4:
                strengthText = 'Fuerte';
                color = '#22c55e'; // green
                break;
            case 5:
                strengthText = 'Muy fuerte';
                color = '#16a34a'; // dark green
                break;
        }

        strengthBars.forEach((bar, index) => {
            if (index < strength) {
                bar.style.backgroundColor = color;
            } else {
                bar.style.backgroundColor = '#d1d5db'; // gray
            }
        });

        document.getElementById('password-strength-text').textContent = password ? strengthText : '';
    }

    function resetPasswordStrength() {
        strengthBars.forEach(bar => {
            bar.style.backgroundColor = '#d1d5db';
        });
        strengthText.textContent = '';
    }

    function togglePasswordVisibility() {
        const isPassword = passwordInput.type === 'password';
        passwordInput.type = isPassword ? 'text' : 'password';
        
        // Cambiar ícono de contraseña
        const eyeIcon = togglePasswordBtn.querySelector('svg');
        if (isPassword) {
            // Ícono de ojo cerrado
            eyeIcon.innerHTML = `
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21" />
            `;
        } else {
            // Ícono de ojo abierto
            eyeIcon.innerHTML = `
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            `;
        }
    }

    function setFieldSuccess(input) {
        input.classList.remove('border-red-400', 'focus:ring-red-400');
        input.classList.add('border-green-400', 'focus:ring-green-400');
        removeFieldError(input);
    }

    function setFieldError(input, message) {
        input.classList.remove('border-green-400', 'focus:ring-green-400');
        input.classList.add('border-red-400', 'focus:ring-red-400');
        showFieldError(input, message);
    }

    function showFieldError(input, message) {
        removeFieldError(input);
        
        const errorDiv = document.createElement('div');
        errorDiv.className = 'field-error text-red-300 text-xs mt-1';
        errorDiv.textContent = message;
        
        input.parentNode.parentNode.appendChild(errorDiv);
    }

    function removeFieldError(input) {
        const existingError = input.parentNode.parentNode.querySelector('.field-error');
        if (existingError) {
            existingError.remove();
        }
    }

    function setLoadingState(loading) {
        if (loading) {
            registroButton.disabled = true;
            buttonText.classList.add('hidden');
            loadingSpinner.classList.remove('hidden');
            registroButton.classList.add('opacity-75', 'cursor-not-allowed');
        } else {
            registroButton.disabled = false;
            buttonText.classList.remove('hidden');
            loadingSpinner.classList.add('hidden');
            registroButton.classList.remove('opacity-75', 'cursor-not-allowed');
        }
    }
});
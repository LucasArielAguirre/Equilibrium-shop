document.addEventListener('DOMContentLoaded', function() {

    initCarousel();

    function initCarousel() {
        const slides = document.querySelectorAll(".carousel img");
        let current = 0;
        
        setInterval(() => {
            slides[current].classList.remove("active");
            current = (current + 1) % slides.length;
            slides[current].classList.add("active");
        }, 4000);

        slides.forEach(img => {
            const newImg = new Image();
            newImg.src = img.src;
        });
    }

    function validateForm(email, password) {
        let isValid = true;
        
        if (!validateEmail() || !validatePassword()) {
            isValid = false;
        }
        
        return isValid;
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

    function togglePasswordVisibility() {
        const isPassword = passwordInput.type === 'password';
        passwordInput.type = isPassword ? 'text' : 'password';
        
        // Cambiar ícono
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
            loginButton.disabled = true;
            buttonText.classList.add('hidden');
            loadingSpinner.classList.remove('hidden');
            loginButton.classList.add('opacity-75', 'cursor-not-allowed');
        } else {
            loginButton.disabled = false;
            buttonText.classList.remove('hidden');
            loadingSpinner.classList.add('hidden');
            loginButton.classList.remove('opacity-75', 'cursor-not-allowed');
        }
    }
});
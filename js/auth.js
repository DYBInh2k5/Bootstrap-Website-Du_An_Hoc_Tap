// Authentication JavaScript

// Toggle Password Visibility
const togglePassword = document.getElementById('togglePassword');
if (togglePassword) {
    togglePassword.addEventListener('click', function() {
        const password = document.getElementById('password');
        const icon = this.querySelector('i');
        
        if (password.type === 'password') {
            password.type = 'text';
            icon.classList.remove('bi-eye');
            icon.classList.add('bi-eye-slash');
        } else {
            password.type = 'password';
            icon.classList.remove('bi-eye-slash');
            icon.classList.add('bi-eye');
        }
    });
}

// Login Form Validation
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        
        // Simulate login
        if (email && password) {
            // Show loading
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Đang đăng nhập...';
            submitBtn.disabled = true;
            
            // Simulate API call
            setTimeout(() => {
                alert('Đăng nhập thành công!');
                window.location.href = 'index.html';
            }, 1500);
        }
    });
}

// Register Form Validation
const registerForm = document.getElementById('registerForm');
if (registerForm) {
    const regPassword = document.getElementById('regPassword');
    const confirmPassword = document.getElementById('confirmPassword');
    
    // Password Strength Indicator
    if (regPassword) {
        regPassword.addEventListener('input', function() {
            const strength = checkPasswordStrength(this.value);
            updatePasswordStrength(strength);
        });
    }
    
    registerForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Check if passwords match
        if (regPassword.value !== confirmPassword.value) {
            confirmPassword.classList.add('is-invalid');
            alert('Mật khẩu không khớp!');
            return;
        }
        
        confirmPassword.classList.remove('is-invalid');
        confirmPassword.classList.add('is-valid');
        
        // Show loading
        const submitBtn = this.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Đang đăng ký...';
        submitBtn.disabled = true;
        
        // Simulate API call
        setTimeout(() => {
            alert('Đăng ký thành công! Vui lòng đăng nhập.');
            window.location.href = 'login.html';
        }, 1500);
    });
}

// Password Strength Checker
function checkPasswordStrength(password) {
    let strength = 0;
    
    if (password.length >= 8) strength++;
    if (password.match(/[a-z]+/)) strength++;
    if (password.match(/[A-Z]+/)) strength++;
    if (password.match(/[0-9]+/)) strength++;
    if (password.match(/[$@#&!]+/)) strength++;
    
    return strength;
}

function updatePasswordStrength(strength) {
    const regPassword = document.getElementById('regPassword');
    let indicator = document.querySelector('.password-strength');
    
    if (!indicator) {
        indicator = document.createElement('div');
        indicator.className = 'password-strength';
        regPassword.parentElement.parentElement.appendChild(indicator);
    }
    
    indicator.className = 'password-strength';
    
    if (strength <= 2) {
        indicator.classList.add('weak');
    } else if (strength <= 4) {
        indicator.classList.add('medium');
    } else {
        indicator.classList.add('strong');
    }
}

// Real-time Email Validation
const emailInputs = document.querySelectorAll('input[type="email"]');
emailInputs.forEach(input => {
    input.addEventListener('blur', function() {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (this.value && !emailRegex.test(this.value)) {
            this.classList.add('is-invalid');
        } else if (this.value) {
            this.classList.remove('is-invalid');
            this.classList.add('is-valid');
        }
    });
});

console.log('Auth system initialized!');

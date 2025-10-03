// Authentication JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Initialize forms
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    
    // Login form handler
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    // Register form handler
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegister);
    }
    
    // Social login handlers
    const socialButtons = document.querySelectorAll('.social-btn');
    socialButtons.forEach(btn => {
        btn.addEventListener('click', handleSocialLogin);
    });
});

// Toggle password visibility
function togglePassword(fieldId) {
    const field = document.getElementById(fieldId);
    const toggleBtn = field.nextElementSibling;
    const icon = toggleBtn.querySelector('i');
    
    if (field.type === 'password') {
        field.type = 'text';
        icon.classList.remove('fa-eye');
        icon.classList.add('fa-eye-slash');
    } else {
        field.type = 'password';
        icon.classList.remove('fa-eye-slash');
        icon.classList.add('fa-eye');
    }
}

// Handle login form submission
function handleLogin(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const loginData = {
        email: formData.get('email'),
        password: formData.get('password'),
        remember: formData.get('remember') === 'on'
    };
    
    // Basic validation
    if (!validateEmail(loginData.email)) {
        showMessage('Please enter a valid email address', 'error');
        return;
    }
    
    if (loginData.password.length < 6) {
        showMessage('Password must be at least 6 characters long', 'error');
        return;
    }
    
    // Show loading state
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Signing In...';
    submitBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        // For demo purposes, accept any valid email/password
        const users = JSON.parse(localStorage.getItem('travelUsers') || '[]');
        const user = users.find(u => u.email === loginData.email && u.password === loginData.password);
        
        if (user) {
            // Store login session
            localStorage.setItem('currentUser', JSON.stringify(user));
            if (loginData.remember) {
                localStorage.setItem('rememberUser', 'true');
            }
            
            showMessage('Login successful! Redirecting...', 'success');
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1500);
        } else {
            showMessage('Invalid email or password', 'error');
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }
    }, 1500);
}

// Handle registration form submission
function handleRegister(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const registerData = {
        firstName: formData.get('firstName'),
        lastName: formData.get('lastName'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        password: formData.get('password'),
        confirmPassword: formData.get('confirmPassword'),
        travelPreference: formData.get('travelPreference'),
        terms: formData.get('terms') === 'on',
        newsletter: formData.get('newsletter') === 'on'
    };
    
    // Validation
    if (!validateRegistration(registerData)) {
        return;
    }
    
    // Show loading state
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Creating Account...';
    submitBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        // Check if user already exists
        const users = JSON.parse(localStorage.getItem('travelUsers') || '[]');
        const existingUser = users.find(u => u.email === registerData.email);
        
        if (existingUser) {
            showMessage('An account with this email already exists', 'error');
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
            return;
        }
        
        // Create new user
        const newUser = {
            id: Date.now(),
            firstName: registerData.firstName,
            lastName: registerData.lastName,
            email: registerData.email,
            phone: registerData.phone,
            password: registerData.password,
            travelPreference: registerData.travelPreference,
            newsletter: registerData.newsletter,
            joinDate: new Date().toISOString(),
            verified: false
        };
        
        users.push(newUser);
        localStorage.setItem('travelUsers', JSON.stringify(users));
        
        showMessage('Account created successfully! Please sign in.', 'success');
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 1500);
    }, 2000);
}

// Handle social login
function handleSocialLogin(e) {
    const provider = e.currentTarget.classList.contains('google') ? 'Google' : 'Facebook';
    showMessage(`${provider} login is not implemented in this demo`, 'info');
}

// Validation functions
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validatePhone(phone) {
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
}

function validateRegistration(data) {
    // Required fields
    if (!data.firstName.trim()) {
        showMessage('First name is required', 'error');
        return false;
    }
    
    if (!data.lastName.trim()) {
        showMessage('Last name is required', 'error');
        return false;
    }
    
    if (!validateEmail(data.email)) {
        showMessage('Please enter a valid email address', 'error');
        return false;
    }
    
    if (!validatePhone(data.phone)) {
        showMessage('Please enter a valid phone number', 'error');
        return false;
    }
    
    if (data.password.length < 6) {
        showMessage('Password must be at least 6 characters long', 'error');
        return false;
    }
    
    if (data.password !== data.confirmPassword) {
        showMessage('Passwords do not match', 'error');
        return false;
    }
    
    if (!data.travelPreference) {
        showMessage('Please select your travel preference', 'error');
        return false;
    }
    
    if (!data.terms) {
        showMessage('You must agree to the terms and conditions', 'error');
        return false;
    }
    
    return true;
}

// Show message to user
function showMessage(message, type) {
    // Remove existing messages
    const existingMessages = document.querySelectorAll('.auth-message');
    existingMessages.forEach(msg => msg.remove());
    
    // Create new message
    const messageDiv = document.createElement('div');
    messageDiv.className = `auth-message ${type}`;
    messageDiv.textContent = message;
    
    // Style the message
    messageDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 8px;
        color: white;
        font-weight: 500;
        z-index: 1000;
        max-width: 300px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        animation: slideIn 0.3s ease-out;
    `;
    
    // Set color based on type
    switch(type) {
        case 'success':
            messageDiv.style.background = '#10b981';
            break;
        case 'error':
            messageDiv.style.background = '#ef4444';
            break;
        case 'info':
            messageDiv.style.background = '#3b82f6';
            break;
        default:
            messageDiv.style.background = '#6b7280';
    }
    
    // Add slide-in animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(messageDiv);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (messageDiv.parentNode) {
            messageDiv.style.animation = 'slideIn 0.3s ease-out reverse';
            setTimeout(() => {
                if (messageDiv.parentNode) {
                    messageDiv.remove();
                }
            }, 300);
        }
    }, 5000);
}

// Auto-fill remember user
document.addEventListener('DOMContentLoaded', function() {
    if (localStorage.getItem('rememberUser') === 'true') {
        const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
        const emailField = document.getElementById('email');
        const rememberCheckbox = document.getElementById('remember');
        
        if (emailField && currentUser.email) {
            emailField.value = currentUser.email;
        }
        
        if (rememberCheckbox) {
            rememberCheckbox.checked = true;
        }
    }
});
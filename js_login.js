document.addEventListener('DOMContentLoaded', function() {
    // Login/Register Form Toggle
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    const btnSlider = document.getElementById('btn');
    
    // Only run this code if we're on the login page
    if (loginForm && registerForm && btnSlider) {
        // Form validation
        const loginUsername = document.getElementById('login-username');
        const loginPassword = document.getElementById('login-password');
        const registerUsername = document.getElementById('register-username');
        const registerEmail = document.getElementById('register-email');
        const registerPassword = document.getElementById('register-password');
        const registerConfirm = document.getElementById('register-confirm');
        
        // Login form validation
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            let isValid = true;
            
            // Reset error messages
            clearErrors();
            
            // Validate username
            if (loginUsername.value.trim() === '') {
                showError(loginUsername, 'Username cannot be empty');
                isValid = false;
            }
            
            // Validate password
            if (loginPassword.value.trim() === '') {
                showError(loginPassword, 'Password cannot be empty');
                isValid = false;
            }
            
            if (isValid) {
                // Simulate login success
                alert('Login successful!');
                loginForm.reset();
                window.location.href = 'index.html'; // Redirect to home page
            }
        });
        
        // Register form validation
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            let isValid = true;
            
            // Reset error messages
            clearErrors();
            
            // Validate username
            if (registerUsername.value.trim() === '') {
                showError(registerUsername, 'Username cannot be empty');
                isValid = false;
            } else if (registerUsername.value.length < 3) {
                showError(registerUsername, 'Username must be at least 3 characters');
                isValid = false;
            }
            
            // Validate email
            if (registerEmail.value.trim() === '') {
                showError(registerEmail, 'Email cannot be empty');
                isValid = false;
            } else if (!isValidEmail(registerEmail.value)) {
                showError(registerEmail, 'Please enter a valid email');
                isValid = false;
            }
            
            // Validate password
            if (registerPassword.value.trim() === '') {
                showError(registerPassword, 'Password cannot be empty');
                isValid = false;
            } else if (registerPassword.value.length < 6) {
                showError(registerPassword, 'Password must be at least 6 characters');
                isValid = false;
            }
            
            // Validate confirm password
            if (registerConfirm.value.trim() === '') {
                showError(registerConfirm, 'Please confirm your password');
                isValid = false;
            } else if (registerConfirm.value !== registerPassword.value) {
                showError(registerConfirm, 'Passwords do not match');
                isValid = false;
            }
            
            if (isValid) {
                // Simulate registration success
                alert('Registration successful! Please login.');
                registerForm.reset();
                login(); // Switch to login form
            }
        });
        
        // Helper functions
        function showError(input, message) {
            const formField = input.parentElement;
            const errorElement = formField.querySelector('.error-message');
            errorElement.innerText = message;
            input.classList.add('error');
        }
        
        function clearErrors() {
            document.querySelectorAll('.error-message').forEach(element => {
                element.innerText = '';
            });
            document.querySelectorAll('.input-box').forEach(input => {
                input.classList.remove('error');
            });
        }
        
        function isValidEmail(email) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return emailRegex.test(email);
        }
    }
});

// Login form toggle function
function login() {
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    const btnSlider = document.getElementById('btn');
    
    if (loginForm && registerForm && btnSlider) {
        btnSlider.style.left = '0';
        loginForm.style.left = '50px';
        registerForm.style.left = '450px';
    }
}

// Register form toggle function
function register() {
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    const btnSlider = document.getElementById('btn');
    
    if (loginForm && registerForm && btnSlider) {
        btnSlider.style.left = '110px';
        loginForm.style.left = '-400px';
        registerForm.style.left = '50px';
    }
}
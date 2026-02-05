// PHP API endpoints - adjust the path if your files are in a subdirectory
const API_URL = './api';

// Show signup form
document.getElementById('show-signup').addEventListener('click', function(e) {
    e.preventDefault();
    document.getElementById('login-form').classList.add('hidden');
    document.getElementById('signup-form').classList.remove('hidden');
    clearMessages();
});

// Show login form
document.getElementById('show-login').addEventListener('click', function(e) {
    e.preventDefault();
    document.getElementById('signup-form').classList.add('hidden');
    document.getElementById('login-form').classList.remove('hidden');
    clearMessages();
});

// Login form submission
document.getElementById('login').addEventListener('submit', async function(e) {
    e.preventDefault();
    const form = e.target;
    const email = form.querySelector('input[type="email"]').value;
    const password = form.querySelector('input[type="password"]').value;
    
    clearMessages();
    showMessage('Logging in...', 'info');
    
    try {
        const response = await fetch(`${API_URL}/login.php`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email, password })
        });
        
        const data = await response.json();
        
        if (data.success) {
            // Store user data in sessionStorage
            sessionStorage.setItem('user', JSON.stringify(data.user));
            showMessage('Login successful! Redirecting...', 'success');
            
            // Redirect to dashboard after a short delay
            setTimeout(() => {
                window.location.href = 'dashboard.html';
            }, 1000);
        } else {
            showMessage(data.message || 'Login failed', 'error');
        }
    } catch (error) {
        showMessage('Error connecting to server. Make sure the server is running!', 'error');
        console.error('Login error:', error);
    }
});

// Signup form submission
document.getElementById('signup').addEventListener('submit', async function(e) {
    e.preventDefault();
    const form = e.target;
    const fullName = form.querySelector('input[type="text"]').value;
    const email = form.querySelectorAll('input[type="email"]')[0].value;
    const password = form.querySelectorAll('input[type="password"]')[0].value;
    const confirmPassword = form.querySelectorAll('input[type="password"]')[1].value;
    
    clearMessages();
    
    if (password !== confirmPassword) {
        showMessage('Passwords do not match!', 'error');
        return;
    }
    
    showMessage('Creating account...', 'info');
    
    try {
        const response = await fetch(`${API_URL}/signup.php`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ fullName, email, password, confirmPassword })
        });
        
        const data = await response.json();
        
        if (data.success) {
            showMessage('Account created successfully! Please login.', 'success');
            // Switch to login form after 2 seconds
            setTimeout(() => {
                document.getElementById('signup-form').classList.add('hidden');
                document.getElementById('login-form').classList.remove('hidden');
                form.reset();
            }, 2000);
        } else {
            showMessage(data.message || 'Signup failed', 'error');
        }
    } catch (error) {
        showMessage('Error connecting to server. Make sure the server is running!', 'error');
        console.error('Signup error:', error);
    }
});

// Helper functions for messages
function showMessage(message, type) {
    clearMessages();
    const messageDiv = document.createElement('div');
    messageDiv.className = `message message-${type}`;
    messageDiv.textContent = message;
    
    const activeForm = document.querySelector('.form-container:not(.hidden)');
    activeForm.insertBefore(messageDiv, activeForm.querySelector('form'));
}

function clearMessages() {
    const messages = document.querySelectorAll('.message');
    messages.forEach(msg => msg.remove());
}

// PHP API endpoints - adjust the path if your files are in a subdirectory
const API_URL = './api';

// Check if user is logged in
window.addEventListener('DOMContentLoaded', () => {
    const userData = sessionStorage.getItem('user');
    
    if (!userData) {
        // Redirect to login if not authenticated
        window.location.href = 'index.html';
        return;
    }
    
    const user = JSON.parse(userData);
    displayUserInfo(user);
    setupLogout();
});

function displayUserInfo(user) {
    // Update user name
    document.getElementById('user-name').textContent = user.fullName;
    
    // Update role badge
    const roleBadge = document.getElementById('user-role');
    roleBadge.textContent = user.role.toUpperCase();
    roleBadge.classList.add(user.role);
    
    // Update welcome message
    document.getElementById('welcome-message').textContent = 
        `Welcome, ${user.fullName}!`;
    
    document.getElementById('user-details').textContent = 
        `Email: ${user.email} | Role: ${user.role.toUpperCase()}`;
    
    // Show/hide sections based on role
    if (user.role === 'admin') {
        document.getElementById('admin-section').classList.remove('hidden');
    } else {
        document.getElementById('admin-section').classList.add('hidden');
    }
    
    // User section is always visible
    document.getElementById('user-section').classList.remove('hidden');
}

function setupLogout() {
    document.getElementById('logout-btn').addEventListener('click', () => {
        sessionStorage.removeItem('user');
        window.location.href = 'index.html';
    });
}

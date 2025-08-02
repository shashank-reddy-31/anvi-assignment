// Helper: Save user to localStorage
function saveUser(username, password) {
    localStorage.setItem('notesAppUser', JSON.stringify({ username, password }));
}

// Helper: Get user from localStorage
function getUser() {
    return JSON.parse(localStorage.getItem('notesAppUser'));
}

// Registration logic
const registerForm = document.getElementById('registerForm');
if (registerForm) {
    registerForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const username = document.getElementById('regUsername').value;
        const password = document.getElementById('regPassword').value;
        saveUser(username, password);
        alert('Registration successful! Please login.');
        window.location.href = 'login.html';
    });
}

// Login logic
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        const user = getUser();
        if (user && user.username === username && user.password === password) {
            localStorage.setItem('notesAppLoggedIn', 'true');
            window.location.href = 'index.html';
        } else {
            alert('Invalid credentials. Please try again or register.');
        }
    });
}

// Redirect to login if not logged in (for index.html)
if (window.location.pathname.endsWith('index.html')) {
    if (localStorage.getItem('notesAppLoggedIn') !== 'true') {
        window.location.href = 'login.html';
    }
}

// Logout helper
function logout() {
    localStorage.removeItem('notesAppLoggedIn');
    window.location.href = 'login.html';
}
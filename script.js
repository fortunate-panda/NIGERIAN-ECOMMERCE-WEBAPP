// Wait for the DOM to load
document.addEventListener('DOMContentLoaded', () => {
    
    // Elements
    const registerForm = document.getElementById('registerForm');
    const loginForm = document.getElementById('loginForm');
    const logoutBtn = document.getElementById('logoutBtn');
    const errorMsg = document.getElementById('errorMsg');
    const welcomeText = document.getElementById('welcomeText');

    // Navigation UI updates based on login state
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    const guestLinks = document.getElementById('guestLinks');
    const userLinks = document.getElementById('userLinks');

    if (guestLinks && userLinks) {
        if (currentUser) {
            guestLinks.style.display = 'none';
            userLinks.style.display = 'block';
            if(welcomeText) welcomeText.innerText = `Welcome back, ${currentUser.name}!`;
        } else {
            guestLinks.style.display = 'block';
            userLinks.style.display = 'none';
        }
    }

    // --- REGISTRATION LOGIC ---
    if (registerForm) {
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;

            // Fetch existing users or create empty array
            let users = JSON.parse(localStorage.getItem('users')) || [];

            // Check if user exists
            if (users.find(u => u.email === email)) {
                errorMsg.innerText = "Email already registered. Try logging in.";
                errorMsg.style.display = 'block';
                return;
            }

            // Save new user
            users.push({ name, email, password });
            localStorage.setItem('users', JSON.stringify(users));
            
            alert('Registration successful! Please log in.');
            window.location.href = 'login.html';
        });
    }

    // --- LOGIN LOGIC ---
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;

            let users = JSON.parse(localStorage.getItem('users')) || [];
            const user = users.find(u => u.email === email && u.password === password);

            if (user) {
                // Set current active user session
                localStorage.setItem('currentUser', JSON.stringify({ name: user.name, email: user.email }));
                window.location.href = 'index.html';
            } else {
                errorMsg.innerText = "Invalid Email or Password.";
                errorMsg.style.display = 'block';
            }
        });
    }

    // --- LOGOUT LOGIC ---
    if (logoutBtn) {
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            localStorage.removeItem('currentUser'); // Clear session
            window.location.href = 'login.html'; // Redirect to login
        });
    }
});
let isLogin = true;

const authForm = document.getElementById('authForm');
const toggleAuth = document.getElementById('toggleAuth');

if (toggleAuth) {
    toggleAuth.addEventListener('click', (e) => {
        e.preventDefault();
        isLogin = !isLogin;
        
        document.getElementById('authTitle').innerText = isLogin ? 'Welcome Back' : 'Create Account';
        document.getElementById('authSubtitle').innerText = isLogin ? 'Please enter your details to login' : 'Join our learning community today';
        document.getElementById('nameGroup').style.display = isLogin ? 'none' : 'block';
        document.getElementById('authBtn').innerText = isLogin ? 'Sign In' : 'Sign Up';
        document.getElementById('toggleText').innerText = isLogin ? "Don't have an account?" : "Already have an account?";
        toggleAuth.innerText = isLogin ? 'Sign Up' : 'Sign In';
    });
}

if (authForm) {
    authForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value.trim();
        const name = !isLogin ? document.getElementById('name').value.trim() : '';

        if (!email || !password || (!isLogin && !name)) {
            return alert('Please fill in all required fields.');
        }

        const users = getStoredUsers();

        if (isLogin) {
            const user = users.find(u => u.email === email && u.password === password);
            if (!user) {
                return alert('Invalid email or password');
            }
            setUserCookie({ name: user.name, email: user.email });
            window.location.href = '/dashboard.html';
        } else {
            if (users.find(u => u.email === email)) {
                return alert('User already exists');
            }

            users.push({ name, email, password });
            saveStoredUsers(users);
            alert('Account created! Please log in.');
            isLogin = true;
            toggleAuth.click();
        }
    });
}

function logout() {
    clearUserCookie();
    window.location.href = '/login.html';
}

function getCookie(name) {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) {
        try {
            return JSON.parse(decodeURIComponent(parts.pop().split(';').shift()));
        } catch (e) {
            return null;
        }
    }
    return null;
}

// Global session check for protected pages
if (window.location.pathname === '/dashboard.html' || window.location.pathname === '/course-player.html') {
    const user = getCookie('user');
    if (!user) {
        window.location.href = '/login.html';
    }
}

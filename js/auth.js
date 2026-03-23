const Auth = {
    getUser() {
        const user = localStorage.getItem('user');
        return user ? JSON.parse(user) : null;
    },

    isLoggedIn() {
        return !!localStorage.getItem('user');
    },

    isAdmin() {
        const user = this.getUser();
        return user && (user.role === 'admin' || user.role === 'teacher');
    },

    logout() {
        localStorage.removeItem('user');
        window.location.href = '../index.html';
    },

    requireAuth() {
        if (!this.isLoggedIn()) {
            window.location.href = '../index.html';
            return false;
        }
        return true;
    },

    requireAdmin() {
        if (!this.requireAuth()) return false;
        if (!this.isAdmin()) {
            window.location.href = '../pages/student.html';
            return false;
        }
        return true;
    }
};

function injectComponent(containerId, filePath) {
    return fetch(filePath)
        .then(res => res.text())
        .then(html => {
            document.getElementById(containerId).innerHTML = html;
        })
        .catch(err => console.error(`Failed to load ${filePath}:`, err));
}

function loadComponents() {
    injectComponent('header-container', '../components/header.html');
    injectComponent('sidebar-container', '../components/sidebar.html');
    injectComponent('footer-container', '../components/footer.html');
}

function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    sidebar.classList.toggle('sidebar-hidden');
}

function setActiveNav(linkId) {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('bg-indigo-700', 'text-white');
        link.classList.add('text-indigo-100', 'hover:bg-indigo-700');
    });
    const activeLink = document.getElementById(linkId);
    if (activeLink) {
        activeLink.classList.add('bg-indigo-700', 'text-white');
        activeLink.classList.remove('text-indigo-100', 'hover:bg-indigo-700');
    }
}

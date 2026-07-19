/**
 * Router - Sahifalar navigatsiyasini boshqaradi.
 */
class Router {
    constructor() {
        this.currentPath = window.location.pathname;
    }

    // Sahifaga o'tish
    navigate(path) {
        window.location.href = path;
    }

    // Parametrlarni olish (?id=123)
    getParams() {
        const params = new URLSearchParams(window.location.search);
        return Object.fromEntries(params.entries());
    }

    // Joriy sahifa nomini olish
    getPageName() {
        const parts = this.currentPath.split('/');
        return parts[parts.length - 1].replace('.html', '');
    }
}

window.router = new Router();

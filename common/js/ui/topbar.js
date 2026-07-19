/**
 * AzLogistik - Topbar komponenti
 */

function loadTopbarContent() {
    const container = document.getElementById('topbar-container');
    if (!container) return;

    const username = localStorage.getItem('username') || 'Admin';
    const userRole = localStorage.getItem('role') || 'admin';
    const pageTitle = getCurrentPageTitle();

    const html = `
        <header class="topbar">
            <div class="topbar-left">
                <button class="mobile-menu-btn" onclick="toggleMobileSidebar()">
                    ☰
                </button>
                <h1 class="page-title">${pageTitle}</h1>
            </div>
            <div class="topbar-right">
                <div class="topbar-notification">
                    <span class="notification-icon">🔔</span>
                    <span class="notification-badge">3</span>
                </div>
                <div class="topbar-user">
                    <span class="user-name">${username}</span>
                    <span class="user-role">${userRole}</span>
                </div>
            </div>
        </header>
    `;

    container.innerHTML = html;
}

function getCurrentPageTitle() {
    const path = window.location.pathname;
    const filename = path.split('/').pop() || 'index.html';
    
    const titles = {
        // Admin
        'index.html': '📊 Dashboard',
        'orders.html': '📦 Buyurtmalar',
        'couriers.html': '🛵 Kuryerlar',
        'users.html': '👥 Foydalanuvchilar',
        'tariffs.html': '💰 Tariflar',
        'reports.html': '📈 Hisobotlar',
        'settings.html': '⚙️ Sozlamalar',
        'profile.html': '👤 Profil',
        'payments.html': '💳 To\'lovlar',
        'zones.html': '📍 Hududlar',
        'branches.html': '🏢 Filiallar',
        'dispatch.html': '🚚 Dispetcher',
        'issues.html': '⚠️ Muammolar',
        'audit.html': '📋 Audit',
        'revenue.html': '💰 Tushum',
        'support.html': '🆘 Yordam',
        'notifications.html': '🔔 Bildirishnomalar',
        'order-detail.html': '📄 Buyurtma tafsilotlari',
        'courier-detail.html': '👤 Kuryer tafsilotlari',
        
        // Client
        'client-index.html': '📦 Mening buyurtmalarim',
        'new-order.html': '➕ Yangi buyurtma',
        'tracking.html': '📍 Kuzatish',
        
        // Courier
        'courier-index.html': '🛵 Mening topshiriqlarim',
        'jobs.html': '📋 Topshiriqlar',
        'earnings.html': '💰 Daromadlar',
        
        // Public
        'landing.html': '🏠 Bosh sahifa',
        'track.html': '📍 Buyurtma kuzatish',
        'pricing.html': '💰 Narxlar',
        
        // Auth
        'login.html': '🔑 Tizimga kirish',
        'register.html': '📝 Ro\'yxatdan o\'tish'
    };
    
    return titles[filename] || '📊 Dashboard';
}

function toggleMobileSidebar() {
    document.body.classList.toggle('sidebar-open');
}

// Global qilish
window.loadTopbarContent = loadTopbarContent;
window.getCurrentPageTitle = getCurrentPageTitle;
window.toggleMobileSidebar = toggleMobileSidebar;
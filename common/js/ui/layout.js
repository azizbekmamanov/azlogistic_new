/**
 * Layout Manager - Rolga qarab Sidebar va Topbarni generatsiya qiladi
 */
class Layout {
    constructor() {
      this.user = JSON.parse(localStorage.getItem('user')) || { name: 'Mehmon', role: 'guest' };
      const r = localStorage.getItem('role');
      if (r) this.user.role = r;
      
      // AGAR user.name BO'LMASA, BOSHQA JOYDAN OLISH
      if (!this.user.name || this.user.name === 'Mehmon') {
          const adminSettings = JSON.parse(localStorage.getItem('admin_settings_admin_1')) || {};
          if (adminSettings.fullName) {
              this.user.name = adminSettings.fullName;
          }
      }
      
      this.currentPath = window.location.pathname;
    }

    init() {
      if (this.currentPath.includes('/auth/') || this.currentPath.includes('/public/')) return;
      this.renderSidebar();
      this.renderTopbar();
      this.highlightActiveMenu();
      this.startNotificationChecker(); // Bildirishnomalarni tekshirishni boshlash
    }

    // Rolga qarab menyu elementlarini olish
    getMenuByRole() {
        const role = this.user.role;

        // --- ADMIN MENYUSI ---
        if (role === 'admin' || role === 'sa') {
            return `
                <div style="padding:10px 20px;font-size:0.75rem;color:#64748b;font-weight:700;text-transform:uppercase;">
                    Boshqaruv
                </div>
                
                <a href="/admin/html/index.html" class="menu-item">
                    <span>📊</span> Dashboard
                </a>
                
                <a href="/admin/html/dispatch.html" class="menu-item">
                    <span>🚀</span> Dispetcher
                </a>
                
                <a href="/admin/html/orders.html" class="menu-item">
                    <span>📦</span> Buyurtmalar
                </a>
                
                <div style="padding:10px 20px;font-size:0.75rem;color:#64748b;font-weight:700;text-transform:uppercase;margin-top:10px;">
                    Resurslar
                </div>
                
                <a href="/admin/html/couriers.html" class="menu-item">
                    <span>🛵</span> Kuryerlar
                </a>
                
                <a href="/admin/html/users.html" class="menu-item">
                    <span>👥</span> Mijozlar
                </a>
                
                <a href="/admin/html/branches.html" class="menu-item">
                    <span>🏢</span> Filiallar
                </a>
                
                <div style="padding:10px 20px;font-size:0.75rem;color:#64748b;font-weight:700;text-transform:uppercase;margin-top:10px;">
                    Tizim
                </div>
                
                <a href="/admin/html/revenue.html" class="menu-item">
                    <span>💰</span> Tushum
                </a>
                
                <a href="/admin/html/reports.html" class="menu-item">
                    <span>📈</span> Hisobotlar
                </a>
                
                <a href="/admin/html/settings.html" class="menu-item">
                    <span>⚙️</span> Sozlamalar
                </a>
            `;
        }

        // --- KURYER MENYUSI ---
        if (role === 'courier') {
            return `
                <a href="/courier/html/index.html" class="menu-item"><span>📋</span> Topshiriqlar</a>
                <a href="/courier/html/earnings.html" class="menu-item"><span>💰</span> Daromad</a>
                <a href="/courier/html/profile.html" class="menu-item"><span>👤</span> Profil</a>
            `;
        }

        // --- MIJOZ (CLIENT) MENYUSI ---
        return `
            <a href="/client/html/index.html" class="menu-item"><span>📊</span> Dashboard</a>
            <a href="/client/html/new-order.html" class="menu-item"><span>➕</span> Yangi buyurtma</a>
            <a href="/client/html/orders.html" class="menu-item"><span>📦</span> Buyurtmalarim</a>
            <a href="/client/html/tracking.html" class="menu-item"><span>📍</span> Kuzatish</a>
            <a href="/client/html/addresses.html" class="menu-item"><span>🏠</span> Manzillar</a>
            <a href="/client/html/profile.html" class="menu-item"><span>👤</span> Profil</a>
            <a href="/client/html/settings.html" class="menu-item"><span>⚙️</span> Sozlamalar</a>
        `;
    }

    renderSidebar() {
        const sidebar = document.createElement('aside');
        sidebar.className = 'sidebar';
        
        let logoText = 'Logistics Pro';
        if (this.user.role === 'admin') logoText += ' <span style="font-size:0.7rem; background:red; padding:2px 5px; border-radius:4px; color:white;">ADMIN</span>';

        sidebar.innerHTML = `
            <div class="sidebar-header">${logoText}</div>
            <nav class="sidebar-menu">
                ${this.getMenuByRole()}
            </nav>
            <div class="sidebar-footer">
                <button onclick="window.auth.logout()" class="btn btn-outline w-full" style="color: #fff; border-color: #475569;">
                    Chiqish
                </button>
            </div>
        `;
        document.body.insertAdjacentElement('afterbegin', sidebar);
    }

    // Yangi bildirishnomalarni tekshirish
    startNotificationChecker() {
        // Faqat admin uchun
        if (this.user.role !== 'admin') return;
        
        // Har 5 sekundda tekshirish
        setInterval(() => {
            this.checkUnreadMessages();
        }, 5000);
    }

    // O'qilmagan xabarlarni tekshirish
    checkUnreadMessages() {
        if (this.user.role !== 'admin') return;
        
        const allChats = JSON.parse(localStorage.getItem('support_chats')) || {};
        let unreadCount = 0;
        
        // Barcha chatlardagi o'qilmagan xabarlarni hisoblash
        Object.values(allChats).forEach(chat => {
            if (chat.hasUnread) {
                unreadCount += chat.unreadCount || 1;
            }
        });
        
        // Topbardagi bildirishnoma iconini yangilash
        this.updateNotificationBadge(unreadCount);
    }

    // Bildirishnoma badge ni yangilash
    updateNotificationBadge(count) {
        const badge = document.getElementById('notification-badge');
        const icon = document.getElementById('notification-icon');
        
        if (!icon) return;
        
        if (count > 0) {
            if (!badge) {
                // Yangi badge yaratish
                const newBadge = document.createElement('span');
                newBadge.id = 'notification-badge';
                newBadge.style.cssText = `
                    position: absolute;
                    top: -5px;
                    right: -5px;
                    background: #ef4444;
                    color: white;
                    border-radius: 50%;
                    min-width: 18px;
                    height: 18px;
                    font-size: 0.7rem;
                    font-weight: 600;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    padding: 0 2px;
                    border: 2px solid white;
                `;
                newBadge.textContent = count > 9 ? '9+' : count;
                icon.style.position = 'relative';
                icon.appendChild(newBadge);
            } else {
                badge.textContent = count > 9 ? '9+' : count;
            }
        } else {
            if (badge) badge.remove();
        }
    }

    renderTopbar() {
        const topbar = document.createElement('header');
        topbar.className = 'topbar';
        
        // ===========================================
        // SAHIFA SARLAVHALARI
        // ===========================================
        const titles = {
            // Admin sahifalari
            'admin/html/index.html': '📊 Dashboard',
            'admin/html/orders.html': '📦 Buyurtmalar',
            'admin/html/couriers.html': '🛵 Kuryerlar',
            'admin/html/users.html': '👥 Foydalanuvchilar',
            'admin/html/tariffs.html': '💰 Tariflar',
            'admin/html/reports.html': '📈 Hisobotlar',
            'admin/html/settings.html': '⚙️ Sozlamalar',
            'admin/html/profile.html': '👤 Mening profilim',
            'admin/html/payments.html': '💰 To\'lovlar',
            'admin/html/zones.html': '📍 Hududlar',
            'admin/html/branches.html': '🏢 Filiallar',
            'admin/html/dispatch.html': '🚚 Dispetcher',
            'admin/html/issues.html': '⚠️ Muammolar',
            'admin/html/audit.html': '📋 Audit',
            'admin/html/revenue.html': '💰 Tushum',
            'admin/html/support.html': '🎧 Yordam',
            'admin/html/notifications.html': '🔔 Bildirishnomalar',
            'admin/html/order-detail.html': '📄 Buyurtma tafsilotlari',
            'admin/html/courier-detail.html': '👤 Kuryer tafsilotlari',
            'admin/html/integrations.html': '🔌 Integratsiyalar',
            'admin/html/reconciliation.html': '🔄 Solishtirish',
            
            // Client sahifalari
            'client/html/index.html': '📦 Mening buyurtmalarim',
            'client/html/new-order.html': '➕ Yangi buyurtma',
            'client/html/tracking.html': '📍 Kuzatish',
            'client/html/addresses.html': '🏠 Manzillarim',
            'client/html/orders.html': '📦 Buyurtmalarim',
            'client/html/payments.html': '💳 To\'lovlar',
            'client/html/profile.html': '👤 Mening profilim',
            'client/html/settings.html': '⚙️ Sozlamalar',
            'client/html/support.html': '🎧 Yordam',
            'client/html/notifications.html': '🔔 Bildirishnomalar',
            'client/html/order-detail.html': '📄 Buyurtma tafsilotlari',
            
            // Courier sahifalari
            'courier/html/index.html': '🛵 Mening topshiriqlarim',
            'courier/html/jobs.html': '📋 Topshiriqlar',
            'courier/html/earnings.html': '💰 Daromadlar',
            'courier/html/profile.html': '👤 Mening profilim',
            'courier/html/settings.html': '⚙️ Sozlamalar',
            'courier/html/support.html': '🎧 Yordam',
            'courier/html/job-detail.html': '📄 Topshiriq tafsilotlari',
            
            // Super Admin sahifalari
            'sa/html/index.html': '📊 Super Admin',
            'sa/html/tenants.html': '🏢 Tenantlar',
            'sa/html/users.html': '👥 Foydalanuvchilar',
            'sa/html/monitoring.html': '📈 Monitoring',
            'sa/html/audit.html': '📋 Audit',
            'sa/html/billing.html': '💰 Billing',
            'sa/html/security.html': '🔐 Xavfsizlik',
            'sa/html/settings.html': '⚙️ Sozlamalar',
            
            // Public sahifalar
            'public/html/landing.html': '🏠 Bosh sahifa',
            'public/html/track.html': '📍 Buyurtma kuzatish',
            'public/html/pricing.html': '💰 Narxlar',
            'public/html/branches.html': '🏢 Filiallar',
            'public/html/support.html': '🎧 Yordam',
            
            // Auth sahifalari
            'auth/html/login.html': '🔑 Tizimga kirish',
            'auth/html/register.html': '📝 Ro\'yxatdan o\'tish',
            'auth/html/forgot-password.html': '🔐 Parolni tiklash',
            'auth/html/reset-password.html': '🔐 Parolni tiklash'
        };

        // Joriy sahifa sarlavhasini aniqlash
        let title = '📊 Dashboard';
        
        // URL dan filename ni olish
        const filename = this.currentPath.split('/').pop() || 'index.html';
        const pathWithoutDomain = this.currentPath.replace(/^.*\/\/[^\/]+/, '');
        
        // To'liq path bo'yicha qidirish
        for (let [key, value] of Object.entries(titles)) {
            if (pathWithoutDomain.includes(key)) {
                title = value;
                break;
            }
        }
        
        // Agar topilmasa, filename bo'yicha qidirish
        if (title === '📊 Dashboard') {
            for (let [key, value] of Object.entries(titles)) {
                if (key.endsWith(filename)) {
                    title = value;
                    break;
                }
            }
        }

        // ISMNI TO'G'RI OLISH
        let displayName = this.user.name || 'Admin';
        
        // Agar name hali ham 'Mehmon' bo'lsa yoki bo'sh bo'lsa
        if (displayName === 'Mehmon' || displayName === 'Admin' || !displayName) {
            const userFromStorage = JSON.parse(localStorage.getItem('user')) || {};
            const adminSettings = JSON.parse(localStorage.getItem('admin_settings_admin_1')) || {};
            
            displayName = userFromStorage.fullName || 
                         userFromStorage.name || 
                         adminSettings.fullName || 
                         'Admin User';
        }
        
        // Rolni to'g'ri olish
        const displayRole = this.user.role ? this.user.role.toUpperCase() : 'ADMIN';
        
        // Profil URL
        const profileUrl = '/admin/html/profile.html';
        const notificationsUrl = '/admin/html/notifications.html';
        const supportUrl = '/admin/html/support.html';

        // ===========================================
        // YANGI QISM: BILDIRISHNOMALAR VA YORDAM ICONLARI QO'SHILDI
        // ===========================================
        topbar.innerHTML = `
            <div class="d-flex items-center" style="gap: 15px;">
                <button class="btn hidden menu-toggle" style="margin-right: 10px;">☰</button>
                <h2 class="page-title">${title}</h2>
            </div>
            <div class="d-flex items-center" style="gap: 20px;">
                <!-- YORDAM ICONI -->
                <a href="${supportUrl}" style="text-decoration: none; color: inherit;" title="Yordam">
                    <div style="font-size: 1.3rem; cursor: pointer;">🎧</div>
                </a>
                
                <!-- BILDIRISHNOMALAR ICONI (o'qilmagan xabarlar bilan) -->
                <a href="${notificationsUrl}" style="text-decoration: none; color: inherit; position: relative;" 
                   id="notification-icon" title="Bildirishnomalar">
                    <div style="font-size: 1.3rem; cursor: pointer;">🔔</div>
                </a>
                
                <!-- USER PROFILE -->
                <div class="user-profile" onclick="window.location.href='${profileUrl}'" style="cursor: pointer;">
                    <div class="text-right" style="margin-right: 10px;">
                        <div style="font-weight: 500;">${displayName}</div>
                        <div style="font-size: 0.75rem; color: var(--text-muted);">${displayRole}</div>
                    </div>
                    <div class="user-avatar">${displayName.charAt(0).toUpperCase()}</div>
                </div>
            </div>
        `;

        const mainContent = document.querySelector('.main-content');
        if (mainContent) {
            mainContent.insertAdjacentElement('afterbegin', topbar);
        } else {
            document.body.insertAdjacentElement('afterbegin', topbar);
        }

        // Bildirishnomalarni tekshirish
        if (this.user.role === 'admin') {
            this.checkUnreadMessages();
        }
    }

    highlightActiveMenu() {
      const links = document.querySelectorAll('.menu-item');
      const path = window.location.pathname;

      links.forEach(link => {
        const href = link.getAttribute('href');
        if (!href) return;

        if (href.startsWith('/') && href === path) {
          link.classList.add('active');
          return;
        }

        if (!href.startsWith('/') && path.endsWith('/' + href)) {
          link.classList.add('active');
        }
      });
    }
}

window.layout = new Layout();
document.addEventListener('DOMContentLoaded', () => { window.layout.init(); });
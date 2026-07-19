/**
 * AzLogistik - Admin Notifications
 * admin/js/notifications.js
 */

// Mock bildirishnomalar ma'lumotlari
const notifications = [
    {
        id: 1,
        type: 'order',
        title: '🆕 Yangi buyurtma',
        message: 'Buyurtma #ORD-1248 qabul qilindi. Mijoz: Akmal Karimov, Manzil: Chilonzor 5',
        time: '2 daqiqa oldin',
        isRead: false,
        isImportant: false,
        icon: '📦',
        iconBg: '#dbeafe',
        iconColor: '#1e40af',
        action: 'viewOrder',
        actionId: '1248'
    },
    {
        id: 2,
        type: 'courier',
        title: '🛵 Kuryer tayinlandi',
        message: 'Kuryer Jasur buyurtma #ORD-1245 ga tayinlandi. Yetkazish vaqti: 30 daqiqa',
        time: '15 daqiqa oldin',
        isRead: false,
        isImportant: false,
        icon: '🛵',
        iconBg: '#dcfce7',
        iconColor: '#166534',
        action: 'viewCourier',
        actionId: '3'
    },
    {
        id: 3,
        type: 'payment',
        title: '💰 To\'lov qabul qilindi',
        message: 'Buyurtma #ORD-1244 uchun 45,000 so\'m Click orqali to\'landi',
        time: '25 daqiqa oldin',
        isRead: true,
        isImportant: false,
        icon: '💰',
        iconBg: '#fef3c7',
        iconColor: '#92400e',
        action: 'viewPayment',
        actionId: '1244'
    },
    {
        id: 4,
        type: 'system',
        title: '⚙️ Tizim yangilanishi',
        message: 'Tizim 18:00 da texnik ishlar uchun 10 daqiqa to\'xtatiladi',
        time: '1 soat oldin',
        isRead: false,
        isImportant: true,
        icon: '⚙️',
        iconBg: '#f1f5f9',
        iconColor: '#475569',
        action: 'viewSystem'
    },
    {
        id: 5,
        type: 'issue',
        title: '⚠️ Muammo haqida xabar',
        message: 'Buyurtma #ORD-1243 yetkazishda muammo yuz berdi. Kuryer bilan bog\'laning',
        time: '2 soat oldin',
        isRead: true,
        isImportant: true,
        icon: '⚠️',
        iconBg: '#fee2e2',
        iconColor: '#991b1b',
        action: 'viewIssue',
        actionId: '1243'
    },
    {
        id: 6,
        type: 'order',
        title: '✅ Buyurtma yetkazildi',
        message: 'Buyurtma #ORD-1242 muvaffaqiyatli yetkazildi. Mijoz: Malika Azizova',
        time: '3 soat oldin',
        isRead: true,
        isImportant: false,
        icon: '✅',
        iconBg: '#dcfce7',
        iconColor: '#166534',
        action: 'viewOrder',
        actionId: '1242'
    },
    {
        id: 7,
        type: 'courier',
        title: '⭐ Kuryer reytingi',
        message: 'Kuryer Azizbek 5 yulduzli reyting oldi. Mijoz fikri: "Juda tez va ehtiyotkor"',
        time: '5 soat oldin',
        isRead: false,
        isImportant: false,
        icon: '⭐',
        iconBg: '#fef9c3',
        iconColor: '#854d0e',
        action: 'viewCourier',
        actionId: '1'
    },
    {
        id: 8,
        type: 'system',
        title: '🔐 Xavfsizlik xabari',
        message: 'Yangi qurilmadan tizimga kirish: Chrome, Toshkent, 15:30',
        time: '6 soat oldin',
        isRead: true,
        isImportant: true,
        icon: '🔐',
        iconBg: '#f1f5f9',
        iconColor: '#475569',
        action: 'viewSecurity'
    },
    {
        id: 9,
        type: 'promo',
        title: '🎉 Aksiya!',
        message: 'Yangi mijozlar uchun 20% chegirma. Tafsilotlarni ko\'ring',
        time: '1 kun oldin',
        isRead: true,
        isImportant: false,
        icon: '🎉',
        iconBg: '#fce7f3',
        iconColor: '#9d174d',
        action: 'viewPromo'
    }
];

let currentFilter = 'all';
let displayedCount = 5;

document.addEventListener('DOMContentLoaded', function() {
    // Layout yuklash
    if (typeof loadSidebar === 'function') loadSidebar('admin');
    if (typeof loadTopbar === 'function') loadTopbar();
    
    // Bildirishnomalarni yuklash
    loadNotifications();
    updateCounts();
    
    // Yangi bildirishnomalarni tekshirish (har 30 sek)
    setInterval(checkNewNotifications, 30000);
});

/**
 * Bildirishnomalarni yuklash
 */
function loadNotifications() {
    const container = document.getElementById('notifications-list');
    if (!container) return;
    
    // Filtrlash
    let filtered = notifications;
    if (currentFilter === 'unread') {
        filtered = notifications.filter(n => !n.isRead);
    } else if (currentFilter === 'important') {
        filtered = notifications.filter(n => n.isImportant);
    } else if (currentFilter === 'orders') {
        filtered = notifications.filter(n => n.type === 'order' || n.type === 'delivery');
    } else if (currentFilter === 'system') {
        filtered = notifications.filter(n => n.type === 'system' || n.type === 'security');
    }
    
    // Limit
    const displayNotifications = filtered.slice(0, displayedCount);
    
    if (displayNotifications.length === 0) {
        showEmptyState(container);
        return;
    }
    
    let html = '';
    displayNotifications.forEach(notif => {
        html += createNotificationHTML(notif);
    });
    
    container.innerHTML = html;
    
    // Load more tugmasini ko'rsatish/yashirish
    const loadMore = document.getElementById('load-more');
    if (loadMore) {
        if (filtered.length > displayedCount) {
            loadMore.style.display = 'block';
        } else {
            loadMore.style.display = 'none';
        }
    }
}

/**
 * Bildirishnoma HTML yaratish
 */
function createNotificationHTML(notif) {
    const unreadClass = !notif.isRead ? 'unread' : '';
    
    return `
        <div class="notification-item ${unreadClass}" onclick="handleNotificationClick(${notif.id})">
            <div class="notification-icon" style="background: ${notif.iconBg}; color: ${notif.iconColor};">
                ${notif.icon}
            </div>
            <div class="notification-content">
                <div class="notification-header">
                    <span class="notification-title">${notif.title}</span>
                    ${notif.isImportant ? '<span class="notification-badge important">⭐ Muhim</span>' : ''}
                    ${!notif.isRead ? '<span class="notification-badge new">🆕 Yangi</span>' : ''}
                </div>
                <div class="notification-message">
                    ${notif.message}
                </div>
                <div class="notification-footer">
                    <span class="notification-time">
                        <span>⏱️</span> ${notif.time}
                    </span>
                    <div class="notification-actions">
                        <button class="action-btn" onclick="markAsRead(${notif.id}, event)">✅ O'qildi</button>
                        <button class="action-btn" onclick="deleteNotification(${notif.id}, event)">🗑️ O'chirish</button>
                    </div>
                </div>
            </div>
        </div>
    `;
}

/**
 * Bo'sh holatni ko'rsatish
 */
function showEmptyState(container) {
    container.innerHTML = `
        <div class="empty-state">
            <div class="empty-state-icon">📭</div>
            <h3>Bildirishnomalar yo'q</h3>
            <p>Hozircha siz uchun yangi xabarlar mavjud emas</p>
            <button class="btn-primary" onclick="refreshNotifications()">
                🔄 Yangilash
            </button>
        </div>
    `;
}

/**
 * Sonlarni yangilash
 */
function updateCounts() {
    const total = notifications.length;
    const unread = notifications.filter(n => !n.isRead).length;
    const important = notifications.filter(n => n.isImportant).length;
    const orders = notifications.filter(n => n.type === 'order').length;
    const system = notifications.filter(n => n.type === 'system').length;
    
    setText('count-all', total);
    setText('count-unread', unread);
    setText('count-important', important);
    setText('count-orders', orders);
    setText('count-system', system);
    
    // Title ni yangilash
    if (unread > 0) {
        document.title = `(${unread}) Bildirishnomalar | AzLogistik`;
    } else {
        document.title = 'Bildirishnomalar | AzLogistik';
    }
}

/**
 * Filtr qilish
 */
function filterNotifications(filter) {
    currentFilter = filter;
    displayedCount = 5;
    
    // Tablarni yangilash
    document.querySelectorAll('.filter-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    document.getElementById(`tab-${filter}`).classList.add('active');
    
    loadNotifications();
}

/**
 * Ko'proq yuklash
 */
function loadMoreNotifications() {
    displayedCount += 5;
    loadNotifications();
}

/**
 * Bildirishnomani o'qildi deb belgilash
 */
function markAsRead(id, event) {
    if (event) event.stopPropagation();
    
    const notif = notifications.find(n => n.id === id);
    if (notif) {
        notif.isRead = true;
        loadNotifications();
        updateCounts();
        showToast('Bildirishnoma o\'qildi deb belgilandi', 'success');
    }
}

/**
 * Hammasini o'qildi deb belgilash
 */
function markAllAsRead() {
    notifications.forEach(n => n.isRead = true);
    loadNotifications();
    updateCounts();
    showToast('✅ Hammasi o\'qildi deb belgilandi', 'success');
}

/**
 * Bildirishnomani o'chirish
 */
function deleteNotification(id, event) {
    if (event) event.stopPropagation();
    
    const index = notifications.findIndex(n => n.id === id);
    if (index !== -1) {
        notifications.splice(index, 1);
        loadNotifications();
        updateCounts();
        showToast('🗑️ Bildirishnoma o\'chirildi', 'info');
    }
}

/**
 * Bildirishnomani yangilash
 */
function refreshNotifications() {
    // Yangi bildirishnomalarni tekshirish
    checkNewNotifications();
    loadNotifications();
    showToast('🔄 Bildirishnomalar yangilandi', 'info');
}

/**
 * Yangi bildirishnomalarni tekshirish
 */
function checkNewNotifications() {
    // Mock - yangi bildirishnoma qo'shish
    const hasNew = Math.random() > 0.7; // 30% chance
    
    if (hasNew) {
        const newNotif = {
            id: Date.now(),
            type: 'order',
            title: '🆕 Yangi buyurtma',
            message: `Buyurtma #ORD-${Math.floor(Math.random() * 1000)} qabul qilindi`,
            time: 'Hozir',
            isRead: false,
            isImportant: false,
            icon: '📦',
            iconBg: '#dbeafe',
            iconColor: '#1e40af'
        };
        
        notifications.unshift(newNotif);
        loadNotifications();
        updateCounts();
        
        // Toast ko'rsatish
        showToast('🆕 Yangi bildirishnoma bor!', 'info');
    }
}

/**
 * Bildirishnoma ustiga bosilganda
 */
function handleNotificationClick(id) {
    const notif = notifications.find(n => n.id === id);
    if (!notif) return;
    
    // O'qilmagan bo'lsa, o'qildi deb belgilash
    if (!notif.isRead) {
        notif.isRead = true;
        loadNotifications();
        updateCounts();
    }
    
    // Action bo'yicha yo'naltirish
    switch(notif.action) {
        case 'viewOrder':
            window.location.href = `order-detail.html?id=${notif.actionId}`;
            break;
        case 'viewCourier':
            window.location.href = `courier-detail.html?id=${notif.actionId}`;
            break;
        case 'viewPayment':
            window.location.href = `payments.html?id=${notif.actionId}`;
            break;
        case 'viewIssue':
            window.location.href = `issues.html?id=${notif.actionId}`;
            break;
        default:
            // Oddiy modal ko'rsatish
            showNotificationDetail(notif);
    }
}

/**
 * Bildirishnoma tafsilotlarini ko'rsatish
 */
function showNotificationDetail(notif) {
    const modal = document.createElement('div');
    modal.className = 'notification-detail-modal';
    modal.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: white;
        padding: 30px;
        border-radius: 20px;
        box-shadow: 0 20px 40px rgba(0,0,0,0.2);
        z-index: 1000;
        max-width: 400px;
        width: 90%;
    `;
    
    modal.innerHTML = `
        <div style="text-align: center; margin-bottom: 20px;">
            <div style="font-size: 3rem; margin-bottom: 10px;">${notif.icon}</div>
            <h3 style="font-size: 1.3rem; font-weight: 700;">${notif.title}</h3>
        </div>
        <p style="color: #475569; margin-bottom: 20px;">${notif.message}</p>
        <div style="color: #94a3b8; font-size: 0.8rem; margin-bottom: 20px;">${notif.time}</div>
        <button class="btn-primary" style="width: 100%;" onclick="this.closest('.notification-detail-modal').remove()">
            Yopish
        </button>
    `;
    
    document.body.appendChild(modal);
    
    // Overlay
    const overlay = document.createElement('div');
    overlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.5);
        z-index: 999;
    `;
    overlay.onclick = () => {
        modal.remove();
        overlay.remove();
    };
    
    document.body.appendChild(overlay);
}

/**
 * Sozlamalarni ochish
 */
function openSettings() {
    window.location.href = 'settings.html?tab=notifications';
}

/**
 * Toast xabar ko'rsatish
 */
function showToast(message, type = 'info') {
    if (typeof window.showToast === 'function') {
        window.showToast(message, type);
    } else {
        const toast = document.createElement('div');
        toast.className = 'toast-message';
        toast.innerHTML = `
            <span>${message}</span>
            <button onclick="this.parentElement.remove()" style="background: none; border: none; color: white; cursor: pointer;">✕</button>
        `;
        document.body.appendChild(toast);
        
        setTimeout(() => {
            toast.remove();
        }, 3000);
    }
}

/**
 * Elementga text qo'yish
 */
function setText(id, text) {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
}

// Global funksiyalar
window.filterNotifications = filterNotifications;
window.markAsRead = markAsRead;
window.markAllAsRead = markAllAsRead;
window.deleteNotification = deleteNotification;
window.refreshNotifications = refreshNotifications;
window.loadMoreNotifications = loadMoreNotifications;
window.handleNotificationClick = handleNotificationClick;
window.openSettings = openSettings;
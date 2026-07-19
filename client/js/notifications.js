/**
 * AzLogistic - Client Notifications
 * client/js/notifications.js
 */

document.addEventListener('DOMContentLoaded', () => {
    // Elementlarni olish
    const tabs = document.querySelectorAll('.client-tab');
    const notificationsList = document.getElementById('notifications-list');

    // Bildirishnomalarni yuklash
    loadNotifications();

    // Tab click event
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Active tabni yangilash
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            // Filtrlash
            const filter = tab.getAttribute('data-filter');
            filterNotifications(filter);
        });
    });

    // Har 30 sekundda yangi bildirishnomalarni tekshirish
    setInterval(checkNewNotifications, 30000);
});

// Bildirishnomalar ma'lumotlari
let notifications = [
    {
        id: 1,
        type: 'order',
        title: '✅ Buyurtma yetkazildi',
        message: 'Buyurtma #ORD-1248 muvaffaqiyatli yetkazildi. Xizmatdan foydalanganingiz uchun tashakkur!',
        time: '5 daqiqa oldin',
        isRead: false,
        icon: '📦',
        action: 'view_order',
        actionId: 'ORD-1248'
    },
    {
        id: 2,
        type: 'courier',
        title: '🛵 Kuryer yo\'lda',
        message: 'Kuryer Azizbek buyurtma #ORD-1245 bilan manzilga ketmoqda. 15 daqiqada yetib boradi.',
        time: '15 daqiqa oldin',
        isRead: false,
        icon: '🛵',
        action: 'track_order',
        actionId: 'ORD-1245'
    },
    {
        id: 3,
        type: 'payment',
        title: '💰 To\'lov qabul qilindi',
        message: 'Buyurtma #ORD-1243 uchun 42,000 so\'m Click orqali to\'landi.',
        time: '1 soat oldin',
        isRead: true,
        icon: '💰',
        action: 'view_payment',
        actionId: 'ORD-1243'
    },
    {
        id: 4,
        type: 'promo',
        title: '🎉 Yangi aksiya!',
        message: 'Barcha buyurtmalarga 20% chegirma. Faqat 3 kun! PRO20 kodi orqali.',
        time: '3 soat oldin',
        isRead: false,
        icon: '🎉',
        action: 'view_promo',
        actionId: 'PRO20'
    },
    {
        id: 5,
        type: 'system',
        title: '⚙️ Tizim yangilanishi',
        message: 'Ilova versiyasi 2.0.0 ga yangilandi. Yangi imkoniyatlar bilan tanishing.',
        time: '1 kun oldin',
        isRead: true,
        icon: '⚙️',
        action: null
    },
    {
        id: 6,
        type: 'order',
        title: '🆕 Yangi buyurtma',
        message: 'Buyurtma #ORD-1250 qabul qilindi. Kuryer tayinlanmoqda.',
        time: '1 kun oldin',
        isRead: true,
        icon: '📦',
        action: 'view_order',
        actionId: 'ORD-1250'
    }
];

// Hozirgi filter
let currentFilter = 'all';

function loadNotifications() {
    const container = document.getElementById('notifications-list');

    // O'qilmaganlar sonini hisoblash
    const unreadCount = notifications.filter(n => !n.isRead).length;

    // Subtitleni yangilash
    const subtitle = document.getElementById('notification-subtitle');
    if (subtitle) {
        if (unreadCount > 0) {
            subtitle.textContent = `${unreadCount} ta o'qilmagan`;
        } else {
            subtitle.textContent = 'Barcha bildirishnomalar o\'qilgan';
        }
    }

    // Filtrlash
    let filtered = notifications;
    if (currentFilter === 'unread') {
        filtered = notifications.filter(n => !n.isRead);
    } else if (currentFilter === 'orders') {
        filtered = notifications.filter(n => n.type === 'order');
    } else if (currentFilter === 'promo') {
        filtered = notifications.filter(n => n.type === 'promo');
    }

    if (filtered.length === 0) {
        showEmptyState(container);
        return;
    }

    let html = '';
    filtered.forEach(notif => {
        html += createNotificationHTML(notif);
    });

    container.innerHTML = html;

    // Click event qo'shish
    document.querySelectorAll('.client-notification-item').forEach(item => {
        item.addEventListener('click', (e) => {
            const id = parseInt(item.getAttribute('data-id'));
            handleNotificationClick(id);
        });
    });
}

function createNotificationHTML(notif) {
    const unreadClass = !notif.isRead ? 'unread' : '';
    const iconClass = getIconClass(notif.type);

    return `
    <div class="client-notification-item ${unreadClass}" data-id="${notif.id}">
      <div class="client-notif-icon ${iconClass}">
        ${notif.icon}
      </div>
      <div class="client-notif-content">
        <div class="client-notif-header">
          <span class="client-notif-title">${notif.title}</span>
          <span class="client-notif-time">${notif.time}</span>
        </div>
        <div class="client-notif-message">
          ${notif.message}
        </div>
        <div class="client-notif-footer">
          <span class="client-notif-tag">${getTypeText(notif.type)}</span>
          ${!notif.isRead ? '<span class="client-notif-badge"></span>' : ''}
        </div>
      </div>
    </div>
  `;
}

function getIconClass(type) {
    switch (type) {
        case 'order': return 'order';
        case 'courier': return 'courier';
        case 'payment': return 'payment';
        case 'promo': return 'promo';
        default: return 'system';
    }
}

function getTypeText(type) {
    switch (type) {
        case 'order': return 'Buyurtma';
        case 'courier': return 'Kuryer';
        case 'payment': return 'To\'lov';
        case 'promo': return 'Aksiya';
        case 'system': return 'Tizim';
        default: return type;
    }
}

function filterNotifications(filter) {
    currentFilter = filter;
    loadNotifications();
}

function handleNotificationClick(id) {
    const notif = notifications.find(n => n.id === id);
    if (!notif) return;

    // O'qilmagan bo'lsa, o'qildi deb belgilash
    if (!notif.isRead) {
        notif.isRead = true;
        loadNotifications();

        // Subtitleni yangilash
        const unreadCount = notifications.filter(n => !n.isRead).length;
        const subtitle = document.getElementById('notification-subtitle');
        if (subtitle) {
            if (unreadCount > 0) {
                subtitle.textContent = `${unreadCount} ta o'qilmagan`;
            } else {
                subtitle.textContent = 'Barcha bildirishnomalar o\'qilgan';
            }
        }
    }

    // Agar action bo'lsa, bajarish
    if (notif.action) {
        handleAction(notif);
    } else {
        // Action bo'lmasa, modal orqali to'liq ko'rsatish
        showNotificationDetail(notif);
    }
}

function handleAction(notif) {
    switch (notif.action) {
        case 'view_order':
        case 'track_order':
            window.location.href = `order-detail.html?id=${notif.actionId}`;
            break;
        case 'view_payment':
            window.location.href = `payments.html?id=${notif.actionId}`;
            break;
        case 'view_promo':
            window.location.href = `promo.html?code=${notif.actionId}`;
            break;
        default:
            showNotificationDetail(notif);
    }
}

function showNotificationDetail(notif) {
    const modal = document.createElement('div');
    modal.className = 'client-notif-modal active';

    modal.innerHTML = `
    <div class="client-notif-sheet">
      <div class="sheet-handle"></div>
      <div style="text-align: center; margin-bottom: 1.5rem;">
        <div style="font-size: 3rem; margin-bottom: 0.5rem;">${notif.icon}</div>
        <h3 style="font-size: 1.2rem; font-weight: 700;">${notif.title}</h3>
        <p style="color: var(--client-text-light); font-size: 0.8rem;">${notif.time}</p>
      </div>
      <p style="color: var(--client-text); line-height: 1.6; margin-bottom: 2rem;">
        ${notif.message}
      </p>
      <button class="client-btn-primary" style="width: 100%;" onclick="this.closest('.client-notif-modal').remove()">
        Yopish
      </button>
    </div>
  `;

    // Overlay click bilan yopish
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });

    document.body.appendChild(modal);
}

function showEmptyState(container) {
    container.innerHTML = `
    <div class="client-notif-empty">
      <div class="client-notif-empty-icon">📭</div>
      <h3>Bildirishnomalar yo'q</h3>
      <p>Hozircha siz uchun yangi xabarlar mavjud emas</p>
      <button class="btn btn-primary" onclick="refreshNotifications()">
        🔄 Yangilash
      </button>
    </div>
  `;
}

function checkNewNotifications() {
    // Mock - yangi bildirishnoma qo'shish (30% chance)
    const hasNew = Math.random() > 0.7;

    if (hasNew && currentFilter === 'all') {
        const newNotif = {
            id: Date.now(),
            type: 'order',
            title: '🆕 Yangi buyurtma',
            message: `Buyurtma #ORD-${Math.floor(Math.random() * 1000)} qabul qilindi`,
            time: 'Hozir',
            isRead: false,
            icon: '📦',
            action: 'view_order',
            actionId: `ORD-${Math.floor(Math.random() * 1000)}`
        };

        notifications.unshift(newNotif);
        loadNotifications();

        // Toast ko'rsatish
        showToast('🆕 Yangi bildirishnoma bor!', 'info');
    }
}

function refreshNotifications() {
    loadNotifications();
    showToast('🔄 Bildirishnomalar yangilandi', 'success');
}

function markAllAsRead() {
    notifications.forEach(n => n.isRead = true);
    loadNotifications();
    showToast('✅ Hammasi o\'qildi deb belgilandi', 'success');
}

function showToast(message, type = 'info') {
    if (typeof window.showToast === 'function') {
        window.showToast(message, type);
    } else {
        alert(message);
    }
}

// Global funksiyalar
window.refreshNotifications = refreshNotifications;
window.markAllAsRead = markAllAsRead;
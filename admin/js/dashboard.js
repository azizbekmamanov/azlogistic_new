/**
 * AzLogistik - Admin Dashboard
 * admin/js/dashboard.js
 */

document.addEventListener('DOMContentLoaded', async () => {
    // Layout yuklash
    if (typeof loadSidebar === 'function') loadSidebar('admin');
    if (typeof loadTopbar === 'function') loadTopbar();

    // --- Statistika elementlari ---
    const els = {
        orders: document.getElementById('stat-orders'),
        couriers: document.getElementById('stat-couriers'),
        completed: document.getElementById('stat-completed'),
        active: document.getElementById('stat-active'),
        activity: document.getElementById('recent-activity'),
        recentOrders: document.getElementById('recent-orders'),
        onlineCount: document.getElementById('online-count')
    };

    // Ma'lumotlarni yuklash
    await loadDashboardData();
});

// ===========================================
// BILDIRISHNOMALAR (notifications dan olingan)
// ===========================================
const recentNotifications = [
    {
        id: 1,
        type: 'order',
        title: '🆕 Yangi buyurtma',
        message: 'Buyurtma #ORD-1248 qabul qilindi. Mijoz: Akmal Karimov',
        time: '2 daqiqa oldin',
        icon: '📦',
        iconBg: '#dbeafe',
        iconColor: '#1e40af'
    },
    {
        id: 2,
        type: 'courier',
        title: '🛵 Kuryer tayinlandi',
        message: 'Kuryer Jasur buyurtma #ORD-1245 ga tayinlandi',
        time: '15 daqiqa oldin',
        icon: '🛵',
        iconBg: '#dcfce7',
        iconColor: '#166534'
    },
    {
        id: 3,
        type: 'payment',
        title: '💰 To\'lov qabul qilindi',
        message: 'Buyurtma #ORD-1244 uchun 45,000 so\'m to\'landi',
        time: '25 daqiqa oldin',
        icon: '💰',
        iconBg: '#fef3c7',
        iconColor: '#92400e'
    },
    {
        id: 4,
        type: 'delivery',
        title: '✅ Buyurtma yetkazildi',
        message: 'Buyurtma #ORD-1242 muvaffaqiyatli yetkazildi',
        time: '1 soat oldin',
        icon: '✅',
        iconBg: '#dcfce7',
        iconColor: '#166534'
    },
    {
        id: 5,
        type: 'issue',
        title: '⚠️ Muammo yuz berdi',
        message: 'Buyurtma #ORD-1243 yetkazishda muammo bor',
        time: '2 soat oldin',
        icon: '⚠️',
        iconBg: '#fee2e2',
        iconColor: '#991b1b'
    }
];

// ===========================================
// DASHBOARD MA'LUMOTLARI
// ===========================================
async function loadDashboardData() {
    try {
        // Mock ma'lumotlar
        await new Promise(r => setTimeout(r, 300));

        const stats = {
            totalOrders: 1248,
            completedOrders: 876,
            activeOrders: 124,
            couriersOnline: 18,
            couriersTotal: 24
        };

        const recentOrdersList = [
            { id: '7790', customer: 'Akmal Karimov', address: 'Chilonzor 5', status: 'new', courier: '-' },
            { id: '7789', customer: 'Dilnoza Rahimova', address: 'Yunusobod 19', status: 'active', courier: 'Jasur' },
            { id: '7788', customer: 'Shoxrux Ergashev', address: 'Qibray', status: 'delivered', courier: 'Bobur' },
            { id: '7787', customer: 'Malika Azizova', address: 'Sergeli 8', status: 'active', courier: 'Akmal' }
        ];

        // Statistikalarni chiqarish
        setText('stat-orders', stats.totalOrders);
        setText('stat-completed', stats.completedOrders);
        setText('stat-active', stats.activeOrders);
        setText('stat-couriers', `${stats.couriersOnline}/${stats.couriersTotal}`);
        setText('online-count', `${stats.couriersOnline} ta kuryer online`);

        // So'nggi voqealarni chiqarish (notifications dan)
        renderRecentActivities();

        // Oxirgi buyurtmalarni chiqarish
        renderRecentOrders(recentOrdersList);

    } catch (error) {
        console.error("Dashboard xatosi:", error);
    }
}

// ===========================================
// SO'NGI VOQEALAR (notifications dan)
// ===========================================
function renderRecentActivities() {
    const container = document.getElementById('recent-activity');
    if (!container) return;

    // Oxirgi 4 ta bildirishnomani olish
    const recent = recentNotifications.slice(0, 4);

    let html = '';
    recent.forEach(item => {
        html += `
            <div class="activity-item" onclick="window.location.href='notifications.html'" style="cursor: pointer;">
                <div style="display: flex; align-items: flex-start; gap: 12px; padding: 12px; border-bottom: 1px solid #f1f5f9; transition: background 0.2s;">
                    <div style="width: 36px; height: 36px; background: ${item.iconBg}; border-radius: 10px; display: flex; align-items: center; justify-content: center; font-size: 18px; color: ${item.iconColor}; flex-shrink: 0;">
                        ${item.icon}
                    </div>
                    <div style="flex: 1;">
                        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px;">
                            <span style="font-weight: 600; font-size: 0.9rem; color: #0f172a;">${item.title}</span>
                            <span style="font-size: 0.7rem; color: #94a3b8;">${item.time}</span>
                        </div>
                        <p style="font-size: 0.8rem; color: #475569; margin: 0; line-height: 1.4;">${item.message}</p>
                    </div>
                </div>
            </div>
        `;
    });

    // "Barchasini ko'rish" linki
    html += `
        <div style="padding: 12px; text-align: center;">
            <a href="notifications.html" style="color: #3b82f6; text-decoration: none; font-size: 0.85rem; font-weight: 500;">
                🔔 Barcha bildirishnomalarni ko'rish →
            </a>
        </div>
    `;

    container.innerHTML = html;
}

// ===========================================
// OXIRGI BUYURTMALAR
// ===========================================
function renderRecentOrders(orders) {
    const container = document.getElementById('recent-orders');
    if (!container) return;

    let html = '';
    orders.forEach(order => {
        let statusBadge = '';
        if (order.status === 'new') {
            statusBadge = '<span class="badge badge-primary">Yangi</span>';
        } else if (order.status === 'active') {
            statusBadge = '<span class="badge badge-warning">Yo\'lda</span>';
        } else if (order.status === 'delivered') {
            statusBadge = '<span class="badge badge-success">Yetkazildi</span>';
        }

        html += `
            <tr onclick="window.location.href='order-detail.html?id=${order.id}'" style="cursor: pointer;">
                <td><strong>#${order.id}</strong></td>
                <td>${order.customer}</td>
                <td>${order.address}</td>
                <td>${statusBadge}</td>
                <td>${order.courier}</td>
            </tr>
        `;
    });

    container.innerHTML = html;
}

// ===========================================
// YORDAMCHI FUNKSIYALAR
// ===========================================
function setText(id, text) {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
}
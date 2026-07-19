/**
 * AzLogistic - Client Orders
 * client/js/orders.js
 */

document.addEventListener('DOMContentLoaded', () => {
    // Elementlarni olish
    const searchInput = document.getElementById('search-input');
    const statusFilter = document.getElementById('status-filter');

    // Buyurtmalarni yuklash
    loadOrders();

    // Filter hodisalari
    searchInput.addEventListener('input', filterOrders);
    statusFilter.addEventListener('change', filterOrders);
});

// Barcha buyurtmalar
let allOrders = [];

function loadOrders() {
    // Mock ma'lumotlar (localStorage dan yoki API dan olinishi kerak)
    allOrders = getMockOrders();

    renderOrders(allOrders);
}

function getMockOrders() {
    // LocalStorage dan olish
    const savedOrders = JSON.parse(localStorage.getItem('client_orders')) || [];

    // Agar localStorage da bo'lmasa, mock ma'lumotlar
    if (savedOrders.length === 0) {
        return [
            {
                id: 'ORD-1248',
                date: '2025-02-25',
                time: '14:30',
                from: 'Chilonzor 5, 17-uy',
                to: 'Yunusobod 19, 24-uy',
                price: '35 000',
                status: 'active',
                fullPrice: '35 000 so\'m'
            },
            {
                id: 'ORD-1245',
                date: '2025-02-24',
                time: '10:15',
                from: 'Qibray, Mustaqillik 12',
                to: 'Sergeli 8, 5-uy',
                price: '28 000',
                status: 'completed',
                fullPrice: '28 000 so\'m'
            },
            {
                id: 'ORD-1243',
                date: '2025-02-23',
                time: '16:45',
                from: 'Mirobod, Navoiy 45',
                to: 'Yakkasaroy, 7-mavze',
                price: '42 000',
                status: 'completed',
                fullPrice: '42 000 so\'m'
            },
            {
                id: 'ORD-1242',
                date: '2025-02-22',
                time: '09:30',
                from: 'Chilonzor 2, 3-uy',
                to: 'Qibray, Yangi hayot',
                price: '15 000',
                status: 'cancelled',
                fullPrice: '15 000 so\'m'
            },
            {
                id: 'ORD-1240',
                date: '2025-02-20',
                time: '11:20',
                from: 'Yunusobod 5, 12-uy',
                to: 'Sergeli 3, 8-uy',
                price: '32 000',
                status: 'new',
                fullPrice: '32 000 so\'m'
            }
        ];
    }

    // LocalStorage dagi buyurtmalarni formatlash
    return savedOrders.map(order => ({
        id: order.id,
        date: order.createdAt ? order.createdAt.split('T')[0] : '2025-02-25',
        time: order.createdAt ? order.createdAt.split('T')[1]?.substring(0, 5) : '14:30',
        from: order.pickupAddress || 'Manzil',
        to: order.deliveryAddress || 'Manzil',
        price: order.price ? order.price.replace(' so\'m', '').replace(/\s/g, '') : '0',
        status: order.status || 'new',
        fullPrice: order.price || '0 so\'m'
    }));
}

function renderOrders(orders) {
    // Mobile view (cards)
    renderMobileView(orders);

    // Desktop view (table)
    renderTableView(orders);
}

function renderMobileView(orders) {
    const container = document.getElementById('orders-mobile-list');

    if (orders.length === 0) {
        container.innerHTML = `
      <div class="client-orders-empty">
        <div class="client-orders-empty-icon">📭</div>
        <h3>Buyurtmalar yo'q</h3>
        <p>Hozircha hech qanday buyurtma qilmagansiz</p>
        <a href="new-order.html" class="btn btn-primary">+ Birinchi buyurtma</a>
      </div>
    `;
        return;
    }

    let html = '';
    orders.forEach(order => {
        const statusClass = getStatusClass(order.status);
        const statusText = getStatusText(order.status);

        html += `
      <div class="client-order-card" data-id="${order.id}">
        <div class="client-order-card-header">
          <span class="client-order-id">#${order.id}</span>
          <span class="client-order-date">${formatDate(order.date)} ${order.time}</span>
        </div>
        <div class="client-order-route">
          <span>📍</span> <span title="${order.from}">${truncate(order.from, 25)}</span>
          <span>→</span>
          <span>🏁</span> <span title="${order.to}">${truncate(order.to, 25)}</span>
        </div>
        <div class="client-order-footer">
          <span class="client-order-price">${order.fullPrice}</span>
          <span class="client-order-status ${statusClass}">${statusText}</span>
        </div>
      </div>
    `;
    });

    container.innerHTML = html;

    // Click event qo'shish
    document.querySelectorAll('.client-order-card').forEach(card => {
        card.addEventListener('click', () => {
            const orderId = card.getAttribute('data-id');
            window.location.href = `order-detail.html?id=${orderId}`;
        });
    });
}

function renderTableView(orders) {
    const tbody = document.getElementById('orders-table-body');

    if (orders.length === 0) {
        tbody.innerHTML = `
      <tr>
        <td colspan="7" style="text-align: center; padding: 2rem; color: #64748b;">
          Buyurtmalar yo'q
        </td>
      </tr>
    `;
        return;
    }

    let html = '';
    orders.forEach(order => {
        const statusClass = getStatusClass(order.status);
        const statusText = getStatusText(order.status);

        html += `
      <tr data-id="${order.id}">
        <td><strong>#${order.id}</strong></td>
        <td>${formatDate(order.date)}<br><small style="color: #64748b;">${order.time}</small></td>
        <td class="address-cell" title="${order.from}">${truncate(order.from, 30)}</td>
        <td class="address-cell" title="${order.to}">${truncate(order.to, 30)}</td>
        <td class="price-cell">${order.fullPrice}</td>
        <td><span class="client-order-status ${statusClass}">${statusText}</span></td>
        <td class="action-cell">
          <button class="client-view-btn" onclick="viewOrder('${order.id}')">Ko'rish</button>
        </td>
      </tr>
    `;
    });

    tbody.innerHTML = html;

    // Row click event
    document.querySelectorAll('#orders-table-body tr').forEach(row => {
        row.addEventListener('click', (e) => {
            // Agar tugma bosilgan bo'lsa, row click ishlamasin
            if (e.target.tagName === 'BUTTON') return;
            const orderId = row.getAttribute('data-id');
            window.location.href = `order-detail.html?id=${orderId}`;
        });
    });
}

function filterOrders() {
    const searchTerm = document.getElementById('search-input').value.toLowerCase();
    const status = document.getElementById('status-filter').value;

    const filtered = allOrders.filter(order => {
        // Qidiruv bo'yicha filter
        const matchesSearch =
            order.id.toLowerCase().includes(searchTerm) ||
            order.from.toLowerCase().includes(searchTerm) ||
            order.to.toLowerCase().includes(searchTerm);

        // Status bo'yicha filter
        const matchesStatus = status === 'all' || order.status === status;

        return matchesSearch && matchesStatus;
    });

    renderOrders(filtered);
}

function getStatusClass(status) {
    switch (status) {
        case 'new': return 'new';
        case 'active': return 'active';
        case 'completed': return 'completed';
        case 'cancelled': return 'cancelled';
        default: return '';
    }
}

function getStatusText(status) {
    switch (status) {
        case 'new': return '🆕 Yangi';
        case 'active': return '🔄 Faol';
        case 'completed': return '✅ Yetkazilgan';
        case 'cancelled': return '❌ Bekor qilingan';
        default: return status;
    }
}

function formatDate(dateStr) {
    const date = new Date(dateStr);
    const now = new Date();
    const diff = now - date;
    const oneDay = 24 * 60 * 60 * 1000;

    if (diff < oneDay && date.getDate() === now.getDate()) {
        return 'Bugun';
    } else if (diff < 2 * oneDay && date.getDate() === now.getDate() - 1) {
        return 'Kecha';
    }

    return dateStr;
}

function truncate(str, length) {
    if (str.length <= length) return str;
    return str.substring(0, length) + '...';
}

function viewOrder(orderId) {
    window.location.href = `order-detail.html?id=${orderId}`;
}

// Global funksiya
window.viewOrder = viewOrder;
/**
 * AzLogistic - Super Admin Dashboard
 * sa/js/dashboard.js
 */

document.addEventListener('DOMContentLoaded', () => {
    // Layout yuklash
    if (typeof loadSidebar === 'function') loadSidebar('sa');
    if (typeof loadTopbar === 'function') loadTopbar();

    // Ma'lumotlarni yuklash
    loadDashboardData();

    // Har 30 sekundda yangilash
    setInterval(loadDashboardData, 30000);
});

function loadDashboardData() {
    // Statistika ma'lumotlari
    loadStatistics();

    // Oxirgi tenantlar
    loadRecentTenants();

    // Kuryer so'rovlari
    loadCourierRequests();

    // So'nggi amallar
    loadRecentActivities();

    // Tizim holati
    loadSystemStatus();
}

function loadStatistics() {
    // Mock ma'lumotlar
    const stats = {
        tenants: 12,
        users: 2847,
        orders: 15243,
        revenue: 45678000
    };

    document.getElementById('stat-tenants').textContent = stats.tenants;
    document.getElementById('stat-users').textContent = stats.users.toLocaleString();
    document.getElementById('stat-orders').textContent = stats.orders.toLocaleString();
    document.getElementById('stat-revenue').textContent = formatMoney(stats.revenue) + ' so\'m';

    // Quick stats
    document.getElementById('quick-active-tenants').textContent = '8';
    document.getElementById('quick-pending-requests').textContent = '12';
    document.getElementById('quick-online-admins').textContent = '5';
}

function loadRecentTenants() {
    const tenants = [
        { id: 1, name: 'AzLogistic Toshkent', admin: 'Akmal Karimov', status: 'active', orders: 1245 },
        { id: 2, name: 'AzLogistic Samarqand', admin: 'Bobur Tursunov', status: 'active', orders: 876 },
        { id: 3, name: 'AzLogistic Buxoro', admin: 'Jasur Aliyev', status: 'pending', orders: 543 },
        { id: 4, name: 'AzLogistic Farg\'ona', admin: 'Sardor Umarov', status: 'active', orders: 2341 }
    ];

    const tbody = document.getElementById('recent-tenants');

    let html = '';
    tenants.forEach(tenant => {
        const statusClass = tenant.status === 'active' ? 'sa-status-active' : 'sa-status-pending';
        const statusText = tenant.status === 'active' ? 'Faol' : 'Kutilmoqda';

        html += `
      <tr onclick="window.location.href='tenant-detail.html?id=${tenant.id}'" style="cursor: pointer;">
        <td>
          <div class="sa-tenant-info">
            <div class="sa-tenant-avatar">${tenant.name.charAt(0)}</div>
            <div>
              <div style="font-weight: 600;">${tenant.name}</div>
              <div style="font-size: 0.8rem; color: var(--sa-text-light);">ID: TN-${tenant.id}</div>
            </div>
          </div>
        </td>
        <td>${tenant.admin}</td>
        <td><span class="sa-status-badge ${statusClass}">${statusText}</span></td>
        <td>${tenant.orders.toLocaleString()}</td>
        <td style="text-align: right;">
          <span style="color: var(--sa-primary);">→</span>
        </td>
      </tr>
    `;
    });

    tbody.innerHTML = html;
}

function loadCourierRequests() {
    const requests = [
        { id: 1, name: 'Azizbek Rahimov', tenant: 'AzLogistic Toshkent', time: '5 daqiqa oldin' },
        { id: 2, name: 'Sardor Kamilov', tenant: 'AzLogistic Samarqand', time: '15 daqiqa oldin' },
        { id: 3, name: 'Jasur Bek', tenant: 'AzLogistic Buxoro', time: '1 soat oldin' }
    ];

    const container = document.getElementById('courier-requests');

    let html = '';
    requests.forEach(req => {
        html += `
      <div class="sa-request-item">
        <div class="sa-request-info">
          <div class="sa-request-avatar">🛵</div>
          <div class="sa-request-details">
            <h4>${req.name}</h4>
            <p>${req.tenant} • ${req.time}</p>
          </div>
        </div>
        <div class="sa-request-actions">
          <button class="sa-request-action sa-action-approve" onclick="approveRequest(${req.id})">✓</button>
          <button class="sa-request-action sa-action-reject" onclick="rejectRequest(${req.id})">✕</button>
        </div>
      </div>
    `;
    });

    container.innerHTML = html;
}

function loadRecentActivities() {
    const activities = [
        { icon: '➕', text: 'Yangi tenant qo\'shildi: AzLogistic Nukus', time: '2 daqiqa oldin' },
        { icon: '✅', text: 'Kuryer so\'rovi tasdiqlandi: Azizbek Rahimov', time: '10 daqiqa oldin' },
        { icon: '💰', text: 'To\'lov qabul qilindi: 5 400 000 so\'m', time: '25 daqiqa oldin' },
        { icon: '⚙️', text: 'Tizim yangilanishi o\'rnatildi v2.1.0', time: '1 soat oldin' }
    ];

    const container = document.getElementById('recent-activities');

    let html = '';
    activities.forEach(act => {
        html += `
      <div class="sa-activity-item">
        <div class="sa-activity-icon">${act.icon}</div>
        <div class="sa-activity-content">
          <div class="sa-activity-text">${act.text}</div>
          <div class="sa-activity-time">${act.time}</div>
        </div>
      </div>
    `;
    });

    container.innerHTML = html;
}

function loadSystemStatus() {
    // Mock tizim holati
    document.getElementById('cpu-usage').textContent = '45%';
    document.getElementById('cpu-progress').style.width = '45%';

    document.getElementById('ram-usage').textContent = '62%';
    document.getElementById('ram-progress').style.width = '62%';

    document.getElementById('disk-usage').textContent = '38%';
    document.getElementById('disk-progress').style.width = '38%';
}

function approveRequest(id) {
    if (confirm('Kuryer so\'rovini tasdiqlaysizmi?')) {
        showToast('✅ Kuryer so\'rovi tasdiqlandi', 'success');
        loadCourierRequests();
    }
}

function rejectRequest(id) {
    if (confirm('Kuryer so\'rovini rad etasizmi?')) {
        showToast('❌ Kuryer so\'rovi rad etildi', 'error');
        loadCourierRequests();
    }
}

function formatMoney(amount) {
    return amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

function showToast(message, type) {
    if (typeof window.showToast === 'function') {
        window.showToast(message, type);
    } else {
        alert(message);
    }
}

// Global funksiyalar
window.approveRequest = approveRequest;
window.rejectRequest = rejectRequest;
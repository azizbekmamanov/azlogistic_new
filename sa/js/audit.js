/**
 * AzLogistic - Super Admin Audit
 * sa/js/audit.js
 */

document.addEventListener('DOMContentLoaded', () => {
    // Layout yuklash
    if (typeof loadSidebar === 'function') loadSidebar('sa');
    if (typeof loadTopbar === 'function') loadTopbar();

    // Audit ma'lumotlarini yuklash
    loadAuditData();

    // Har 60 sekundda yangilash
    setInterval(loadAuditData, 60000);
});

// Audit ma'lumotlari
let auditLogs = [];
let currentPage = 1;
const itemsPerPage = 15;
let filteredLogs = [];

// Mock audit ma'lumotlar
const mockAuditLogs = [
    {
        id: 1,
        timestamp: '2025-02-28 09:23:45',
        user: {
            name: 'Bobur Tursunov',
            email: 'super@azlogistic.uz',
            role: 'sa'
        },
        action: 'login',
        object: 'Tizim',
        details: 'Super Admin tizimga kirdi',
        ip: '192.168.1.100',
        changes: null
    },
    {
        id: 2,
        timestamp: '2025-02-28 09:15:22',
        user: {
            name: 'Akmal Karimov',
            email: 'admin@azlogistic.uz',
            role: 'admin'
        },
        action: 'create',
        object: 'Kuryer',
        details: 'Yangi kuryer qo\'shildi: Azizbek Rahimov',
        ip: '192.168.1.105',
        changes: {
            before: null,
            after: {
                name: 'Azizbek Rahimov',
                phone: '+998901234567',
                car: 'Nexia 3'
            }
        }
    },
    {
        id: 3,
        timestamp: '2025-02-28 08:45:10',
        user: {
            name: 'Jasur Tursunov',
            email: 'client@azlogistic.uz',
            role: 'client'
        },
        action: 'create',
        object: 'Buyurtma',
        details: 'Yangi buyurtma yaratildi #ORD-1248',
        ip: '192.168.1.110',
        changes: null
    },
    {
        id: 4,
        timestamp: '2025-02-28 08:30:55',
        user: {
            name: 'Azizbek Rahimov',
            email: 'courier@azlogistic.uz',
            role: 'courier'
        },
        action: 'update',
        object: 'Holat',
        details: 'Buyurtma #ORD-1245 holati o\'zgartirildi: Yo\'lda',
        ip: '192.168.1.115',
        changes: {
            before: { status: 'Yangi' },
            after: { status: 'Yo\'lda' }
        }
    },
    {
        id: 5,
        timestamp: '2025-02-28 07:55:33',
        user: {
            name: 'Akmal Karimov',
            email: 'admin@azlogistic.uz',
            role: 'admin'
        },
        action: 'payment',
        object: 'To\'lov',
        details: 'To\'lov qabul qilindi: 45 000 so\'m',
        ip: '192.168.1.105',
        changes: null
    },
    {
        id: 6,
        timestamp: '2025-02-27 23:15:20',
        user: {
            name: 'Sardor Kamilov',
            email: 'courier2@azlogistic.uz',
            role: 'courier'
        },
        action: 'logout',
        object: 'Tizim',
        details: 'Kuryer tizimdan chiqdi',
        ip: '192.168.1.120',
        changes: null
    },
    {
        id: 7,
        timestamp: '2025-02-27 22:40:15',
        user: {
            name: 'Dilnoza Rahimova',
            email: 'client2@azlogistic.uz',
            role: 'client'
        },
        action: 'delete',
        object: 'Manzil',
        details: 'Manzil o\'chirildi: Chilonzor 5',
        ip: '192.168.1.125',
        changes: {
            before: { address: 'Chilonzor 5' },
            after: null
        }
    },
    {
        id: 8,
        timestamp: '2025-02-27 21:30:45',
        user: {
            name: 'Bobur Tursunov',
            email: 'super@azlogistic.uz',
            role: 'sa'
        },
        action: 'update',
        object: 'Tenant',
        details: 'Tenant sozlamalari o\'zgartirildi: AzLogistic Toshkent',
        ip: '192.168.1.100',
        changes: {
            before: { commission: '15%', status: 'pending' },
            after: { commission: '12%', status: 'active' }
        }
    }
];

function loadAuditData() {
    // Mock ma'lumotlarni yuklash
    auditLogs = [...mockAuditLogs];
    filteredLogs = [...auditLogs];

    // Statistikani yangilash
    updateStats();

    // Jadvalni render qilish
    renderAuditTable();

    // Pagination ni yangilash
    updatePagination();
}

function updateStats() {
    const total = auditLogs.length;
    const today = auditLogs.filter(log => {
        const logDate = log.timestamp.split(' ')[0];
        const todayDate = new Date().toISOString().split('T')[0];
        return logDate === todayDate;
    }).length;

    const uniqueUsers = new Set(auditLogs.map(log => log.user.email)).size;
    const critical = auditLogs.filter(log =>
        ['delete', 'payment'].includes(log.action)
    ).length;

    document.getElementById('total-actions').textContent = total;
    document.getElementById('today-actions').textContent = today;
    document.getElementById('unique-users').textContent = uniqueUsers;
    document.getElementById('critical-actions').textContent = critical;
    document.getElementById('results-count').textContent = `${filteredLogs.length} ta amal`;
}

function renderAuditTable() {
    const tbody = document.getElementById('audit-table-body');

    if (filteredLogs.length === 0) {
        tbody.innerHTML = `
      <tr>
        <td colspan="8" class="sa-table-empty">
          <div class="sa-empty-state">
            <div class="sa-empty-icon">📭</div>
            <h3>Ma'lumotlar yo'q</h3>
            <p>Hozircha hech qanday amal qayd etilmagan</p>
            <button class="sa-btn sa-btn-primary" onclick="resetFilters()">
              Filtrlarni tozalash
            </button>
          </div>
        </td>
      </tr>
    `;
        return;
    }

    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    const pageLogs = filteredLogs.slice(start, end);

    let html = '';
    pageLogs.forEach(log => {
        const actionClass = getActionClass(log.action);
        const actionText = getActionText(log.action);
        const roleClass = getRoleClass(log.user.role);
        const roleText = getRoleText(log.user.role);

        html += `
      <tr>
        <td>
          <div style="white-space: nowrap;">
            <div style="font-weight: 500;">${log.timestamp.split(' ')[1]}</div>
            <div style="font-size: 0.7rem; color: var(--sa-text-light);">${log.timestamp.split(' ')[0]}</div>
          </div>
        </td>
        <td>
          <div class="sa-user-info">
            <div class="sa-user-avatar-small">${log.user.name.charAt(0)}</div>
            <div>
              <div class="sa-user-name">${log.user.name}</div>
              <div class="sa-user-email">${log.user.email}</div>
            </div>
          </div>
        </td>
        <td><span class="sa-role-badge ${roleClass}">${roleText}</span></td>
        <td><span class="sa-action-badge ${actionClass}">${actionText}</span></td>
        <td>${log.object}</td>
        <td>${log.details}</td>
        <td>${log.ip}</td>
        <td>
          <button class="sa-detail-btn" onclick="showDetail(${log.id})">👁️</button>
        </td>
      </tr>
    `;
    });

    tbody.innerHTML = html;
}

function getActionClass(action) {
    switch (action) {
        case 'create': return 'sa-action-create';
        case 'update': return 'sa-action-update';
        case 'delete': return 'sa-action-delete';
        case 'login': return 'sa-action-login';
        case 'logout': return 'sa-action-logout';
        case 'payment': return 'sa-action-payment';
        default: return '';
    }
}

function getActionText(action) {
    switch (action) {
        case 'create': return '➕ Yaratish';
        case 'update': return '✏️ Tahrirlash';
        case 'delete': return '🗑️ O\'chirish';
        case 'login': return '🔑 Kirish';
        case 'logout': return '🚪 Chiqish';
        case 'payment': return '💰 To\'lov';
        default: return action;
    }
}

function getRoleClass(role) {
    switch (role) {
        case 'sa': return 'sa-role-sa';
        case 'admin': return 'sa-role-admin';
        case 'courier': return 'sa-role-courier';
        case 'client': return 'sa-role-client';
        default: return '';
    }
}

function getRoleText(role) {
    switch (role) {
        case 'sa': return 'Super Admin';
        case 'admin': return 'Admin';
        case 'courier': return 'Kuryer';
        case 'client': return 'Mijoz';
        default: return role;
    }
}

function applyFilters() {
    const dateFrom = document.getElementById('date-from').value;
    const dateTo = document.getElementById('date-to').value;
    const actionType = document.getElementById('action-type').value;
    const userFilter = document.getElementById('user-filter').value;
    const searchTerm = document.getElementById('search-input').value.toLowerCase();

    filteredLogs = auditLogs.filter(log => {
        // Sana filtri
        const logDate = log.timestamp.split(' ')[0];
        if (dateFrom && logDate < dateFrom) return false;
        if (dateTo && logDate > dateTo) return false;

        // Amal turi filtri
        if (actionType !== 'all' && log.action !== actionType) return false;

        // Foydalanuvchi filtri
        if (userFilter !== 'all' && log.user.role !== userFilter) return false;

        // Qidiruv
        if (searchTerm) {
            const matches =
                log.user.name.toLowerCase().includes(searchTerm) ||
                log.user.email.toLowerCase().includes(searchTerm) ||
                log.details.toLowerCase().includes(searchTerm) ||
                log.object.toLowerCase().includes(searchTerm) ||
                log.ip.includes(searchTerm);
            if (!matches) return false;
        }

        return true;
    });

    currentPage = 1;
    renderAuditTable();
    updatePagination();
    document.getElementById('results-count').textContent = `${filteredLogs.length} ta amal`;
}

function resetFilters() {
    document.getElementById('date-from').value = '2025-02-01';
    document.getElementById('date-to').value = '2025-02-28';
    document.getElementById('action-type').value = 'all';
    document.getElementById('user-filter').value = 'all';
    document.getElementById('search-input').value = '';

    filteredLogs = [...auditLogs];
    currentPage = 1;
    renderAuditTable();
    updatePagination();
    document.getElementById('results-count').textContent = `${filteredLogs.length} ta amal`;
}

function updatePagination() {
    const totalPages = Math.ceil(filteredLogs.length / itemsPerPage);
    document.getElementById('page-info').textContent = `${currentPage} / ${totalPages || 1}`;

    document.getElementById('prev-page').disabled = currentPage === 1;
    document.getElementById('next-page').disabled = currentPage === totalPages || totalPages === 0;
}

function changePage(direction) {
    const totalPages = Math.ceil(filteredLogs.length / itemsPerPage);

    if (direction === 'prev' && currentPage > 1) {
        currentPage--;
    } else if (direction === 'next' && currentPage < totalPages) {
        currentPage++;
    }

    renderAuditTable();
    updatePagination();
}

function showDetail(id) {
    const log = auditLogs.find(l => l.id === id);
    if (!log) return;

    const modal = document.getElementById('audit-detail-modal');
    const content = document.getElementById('audit-detail-content');

    let changesHtml = '';
    if (log.changes) {
        changesHtml = `
      <div class="sa-detail-item sa-detail-full">
        <div class="sa-detail-label">O'zgarishlar</div>
        <div class="sa-diff-viewer">
          ${JSON.stringify(log.changes, null, 2)}
        </div>
      </div>
    `;
    }

    content.innerHTML = `
    <div class="sa-detail-grid">
      <div class="sa-detail-item">
        <div class="sa-detail-label">Amal ID</div>
        <div class="sa-detail-value">#${log.id}</div>
      </div>
      <div class="sa-detail-item">
        <div class="sa-detail-label">Vaqt</div>
        <div class="sa-detail-value">${log.timestamp}</div>
      </div>
      <div class="sa-detail-item">
        <div class="sa-detail-label">Foydalanuvchi</div>
        <div class="sa-detail-value">${log.user.name}</div>
      </div>
      <div class="sa-detail-item">
        <div class="sa-detail-label">Email</div>
        <div class="sa-detail-value">${log.user.email}</div>
      </div>
      <div class="sa-detail-item">
        <div class="sa-detail-label">Rol</div>
        <div class="sa-detail-value">
          <span class="sa-role-badge ${getRoleClass(log.user.role)}">${getRoleText(log.user.role)}</span>
        </div>
      </div>
      <div class="sa-detail-item">
        <div class="sa-detail-label">IP manzil</div>
        <div class="sa-detail-value">${log.ip}</div>
      </div>
      <div class="sa-detail-item">
        <div class="sa-detail-label">Amal turi</div>
        <div class="sa-detail-value">
          <span class="sa-action-badge ${getActionClass(log.action)}">${getActionText(log.action)}</span>
        </div>
      </div>
      <div class="sa-detail-item">
        <div class="sa-detail-label">Obʼekt</div>
        <div class="sa-detail-value">${log.object}</div>
      </div>
      <div class="sa-detail-item sa-detail-full">
        <div class="sa-detail-label">Tavsif</div>
        <div class="sa-detail-value">${log.details}</div>
      </div>
      ${changesHtml}
    </div>
  `;

    modal.classList.add('active');
}

function closeDetailModal() {
    document.getElementById('audit-detail-modal').classList.remove('active');
}

function exportAudit() {
    // CSV eksport
    const headers = ['Vaqt', 'Foydalanuvchi', 'Email', 'Rol', 'Amal', 'Obʼekt', 'Detallar', 'IP'];
    const rows = filteredLogs.map(log => [
        log.timestamp,
        log.user.name,
        log.user.email,
        log.user.role,
        log.action,
        log.object,
        log.details,
        log.ip
    ]);

    let csv = headers.join(',') + '\n';
    rows.forEach(row => {
        csv += row.map(cell => `"${cell}"`).join(',') + '\n';
    });

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `audit-log-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();

    showToast('📥 Audit log eksport qilindi', 'success');
}

function refreshAudit() {
    loadAuditData();
    showToast('🔄 Audit log yangilandi', 'success');
}

function showToast(message, type) {
    if (typeof window.showToast === 'function') {
        window.showToast(message, type);
    } else {
        alert(message);
    }
}

// Global funksiyalar
window.applyFilters = applyFilters;
window.resetFilters = resetFilters;
window.changePage = changePage;
window.showDetail = showDetail;
window.closeDetailModal = closeDetailModal;
window.exportAudit = exportAudit;
window.refreshAudit = refreshAudit;
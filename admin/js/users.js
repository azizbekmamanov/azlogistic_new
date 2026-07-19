document.addEventListener('DOMContentLoaded', async () => {
    
    const tableBody = document.getElementById('users-list');
    const searchInput = document.getElementById('search-input');
    const roleFilter = document.getElementById('role-filter');

    let allUsers = [];

    // 1. Ma'lumotlarni yuklash
    async function loadUsers() {
        try {
            await new Promise(r => setTimeout(r, 600)); // Imitatsiya

            allUsers = [
                { id: 1, name: 'Akmal Tursunov', phone: '+998 90 123 45 67', company: 'Shaxsiy', orders: 12, date: '10.01.2026', status: 'active' },
                { id: 2, name: 'Malika Karimova', phone: '+998 93 555 11 22', company: 'Beauty Shop', orders: 45, date: '12.01.2026', status: 'active' },
                { id: 3, name: 'Botir Zokirov', phone: '+998 99 888 99 00', company: 'Texno Mart', orders: 120, date: '05.02.2026', status: 'active' },
                { id: 4, name: 'Noma\'lum Foydalanuvchi', phone: '+998 91 111 22 33', company: '-', orders: 0, date: '14.02.2026', status: 'blocked' },
            ];

            renderUsers(allUsers);

        } catch (error) {
            console.error(error);
        }
    }

    // 2. Jadvalni chizish
    function renderUsers(list) {
        if (list.length === 0) {
            tableBody.innerHTML = `<tr><td colspan="7" class="text-center" style="padding: 3rem; color: #94a3b8;">Mijozlar topilmadi</td></tr>`;
            return;
        }

        tableBody.innerHTML = list.map(user => `
            <tr>
                <td>
                    <div class="d-flex items-center" style="gap: 10px;">
                        <div class="table-avatar">${user.name.charAt(0)}</div>
                        <div>
                            <div style="font-weight: 600;">${user.name}</div>
                            <div style="font-size: 0.75rem; color: #64748b;">ID: #${user.id}</div>
                        </div>
                    </div>
                </td>
                <td style="font-family: monospace;">${user.phone}</td>
                <td>${user.company}</td>
                <td>
                    <span style="font-weight: 700; color: var(--primary-color);">${user.orders} ta</span>
                </td>
                <td style="color: #64748b; font-size: 0.85rem;">${user.date}</td>
                <td>${getStatusBadge(user.status)}</td>
                <td style="text-align: right;">
                    <div class="actions-cell">
                        <button class="btn-icon" title="Tahrirlash">✏️</button>
                        ${user.status === 'active' 
                            ? `<button class="btn-icon" title="Bloklash" style="color: red; border-color: #fee2e2; background: #fef2f2;">🚫</button>`
                            : `<button class="btn-icon" title="Ochish" style="color: green; border-color: #dcfce7; background: #f0fdf4;">✅</button>`
                        }
                    </div>
                </td>
            </tr>
        `).join('');
    }

    // Status rangi
    function getStatusBadge(status) {
        if (status === 'active') return `<span class="badge badge-online">Faol</span>`;
        if (status === 'blocked') return `<span class="badge badge-busy">Bloklangan</span>`;
        return status;
    }

    // Filtr
    function filterData() {
        const term = searchInput.value.toLowerCase();
        const status = roleFilter.value;

        const filtered = allUsers.filter(item => {
            const matchSearch = item.name.toLowerCase().includes(term) || 
                                item.phone.includes(term) || 
                                item.company.toLowerCase().includes(term);
            const matchStatus = status === 'all' || item.status === status;
            
            return matchSearch && matchStatus;
        });

        renderUsers(filtered);
    }

    searchInput.addEventListener('input', filterData);
    roleFilter.addEventListener('change', filterData);

    loadUsers();
});
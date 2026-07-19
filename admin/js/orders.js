document.addEventListener('DOMContentLoaded', async () => {
    
    // HTML elementlarni topib olish
    const tableBody = document.getElementById('orders-list');
    const searchInput = document.getElementById('search-input');
    const tabButtons = document.querySelectorAll('.tab-btn');

    let allOrders = [];
    let currentTab = 'new'; // Boshlang'ich tab: 'new' (Yangi buyurtmalar)

    // 1. Ma'lumotlarni yuklash (Mock Data)
    async function loadOrders() {
        try {
            // Yuklanmoqda...
            tableBody.innerHTML = `<tr><td colspan="7" class="text-center p-4">Yuklanmoqda...</td></tr>`;
            
            // 0.5 sekund kutish (Serverni imitatsiya qilish)
            await new Promise(r => setTimeout(r, 500)); 

            allOrders = [
                { id: 'ORD-7785', client: 'Akmal Tursunov', from: 'Chilonzor', to: 'Yunusobod', price: 25000, date: '15.02.2026 14:20', status: 'new' },
                { id: 'ORD-7784', client: 'Malika Karimova', from: 'Sergeli', to: 'Oloy bozori', price: 30000, date: '15.02.2026 13:50', status: 'new' },
                { id: 'ORD-7783', client: 'Bekzod Aliyev', from: 'Samarqand', to: 'Toshkent', price: 150000, date: '15.02.2026 10:00', status: 'active' },
                { id: 'ORD-7782', client: 'Azizbek Rahimov', from: 'Buxoro', to: 'Navoiy', price: 80000, date: '14.02.2026 18:30', status: 'completed' },
                { id: 'ORD-7781', client: 'Test User', from: 'Andijon', to: 'Farg\'ona', price: 45000, date: '14.02.2026 09:15', status: 'canceled' },
                { id: 'ORD-7780', client: 'Jasur Bek', from: 'Xorazm', to: 'Urganch', price: 12000, date: '14.02.2026 08:00', status: 'new' },
            ];

            renderOrders();

        } catch (error) {
            console.error(error);
            tableBody.innerHTML = `<tr><td colspan="7" class="text-center" style="color: red;">Xatolik yuz berdi</td></tr>`;
        }
    }

    // 2. Jadvalni chizish
    function renderOrders() {
        const term = searchInput.value.toLowerCase();
        
        // Filtrlash (Tab + Qidiruv)
        const filtered = allOrders.filter(order => {
            // 1. Tab bo'yicha filtr
            let matchTab = false;
            if (currentTab === 'new' && order.status === 'new') matchTab = true;
            if (currentTab === 'active' && order.status === 'active') matchTab = true;
            if (currentTab === 'history' && (order.status === 'completed' || order.status === 'canceled')) matchTab = true;

            // 2. Qidiruv bo'yicha filtr
            const matchSearch = order.id.toLowerCase().includes(term) || 
                                order.client.toLowerCase().includes(term) ||
                                order.to.toLowerCase().includes(term);

            return matchTab && matchSearch;
        });

        // Agar ma'lumot topilmasa
        if (filtered.length === 0) {
            tableBody.innerHTML = `<tr><td colspan="7" class="text-center" style="padding: 3rem; color: #94a3b8;">Buyurtmalar yo'q</td></tr>`;
            return;
        }

        // Jadvalni to'ldirish
        tableBody.innerHTML = filtered.map(order => `
            <tr>
                <td style="font-weight: 600;">#${order.id}</td>
                <td>
                    <div style="font-weight: 500;">${order.client}</div>
                    <div style="font-size: 0.75rem; color: #64748b;">Mijoz</div>
                </td>
                <td>
                    <div style="font-size: 0.9rem;">${order.from} ➝ ${order.to}</div>
                </td>
                <td style="font-weight: 700; color: #0f172a;">${formatMoney(order.price)}</td>
                <td style="font-family: monospace; color: #64748b;">${order.date}</td>
                <td>${getStatusBadge(order.status)}</td>
                <td style="text-align: right;">
                    <div style="display: flex; gap: 8px; justify-content: flex-end;">
                        ${getActionButtons(order.status, order.id)}
                    </div>
                </td>
            </tr>
        `).join('');
    }

    // Yordamchi: Tugmalar (Action Buttons) - LINK VARIANTI (ISHONCHLI)
    function getActionButtons(status, id) {
        // 1. Agar yangi buyurtma bo'lsa -> "Kuryer biriktirish" tugmasi
        if (status === 'new') {
            // <button> emas, <a href="..."> ishlatamiz
            return `<a href="order-detail.html?id=${id}" class="btn btn-primary btn-sm" style="text-decoration: none; display: inline-flex; align-items: center;">Kuryer biriktirish</a>`;
        }
        
        // 2. Boshqa holatlarda -> "Ko'rish" tugmasi
        return `<a href="order-detail.html?id=${id}" class="btn-icon" title="Ko'rish" style="text-decoration: none; display: inline-flex;">👁️</a>`;
    }

    // Yordamchi: Status Rangi
    function getStatusBadge(status) {
        const labels = { 'new': 'Yangi', 'active': 'Yo\'lda', 'completed': 'Yetkazildi', 'canceled': 'Bekor' };
        const classes = { 'new': 'badge-new', 'active': 'badge-active', 'completed': 'badge-completed', 'canceled': 'badge-canceled' };
        
        return `<span class="badge ${classes[status]}">${labels[status]}</span>`;
    }

    // Yordamchi: Pul formati
    function formatMoney(num) {
        return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " so'm";
    }

    // 3. Tablarni boshqarish (Global funksiya)
    window.filterByTab = function(tabName) {
        currentTab = tabName;
        
        // Barcha tugmalardan 'active' klassini olib tashlash
        tabButtons.forEach(btn => btn.classList.remove('active'));
        
        // Bosilgan tugmaga 'active' qo'shish
        // (event.target ishlamasligi mumkin, shuning uchun loop ichida tekshiramiz)
        tabButtons.forEach(btn => {
            if(btn.getAttribute('onclick').includes(tabName)) {
                btn.classList.add('active');
            }
        });

        renderOrders();
    };

    // Qidiruvda yozganda ishga tushsin
    searchInput.addEventListener('input', renderOrders);

    // Dasturni boshlash
    loadOrders();
});
document.addEventListener('DOMContentLoaded', () => {
    
    // 1. URL dan ID ni o'qib olish (masalan: ?id=ORD-7785)
    const params = new URLSearchParams(window.location.search);
    const orderId = params.get('id') || 'ORD-TEST'; // Agar ID yo'q bo'lsa, test uchun

    // 2. Elementlarni topish
    const els = {
        id: document.getElementById('order-id'),
        status: document.getElementById('order-status'),
        from: document.getElementById('from-address'),
        to: document.getElementById('to-address'),
        clientName: document.getElementById('client-name'),
        clientPhone: document.getElementById('client-phone'),
        price: document.getElementById('order-price'),
        courierSelect: document.getElementById('courier-select'),
        statusSelect: document.getElementById('status-select')
    };

    // ID ni sarlavhaga qo'yish
    els.id.textContent = '#' + orderId;

    // 3. Ma'lumotlarni yuklash (Imitatsiya)
    setTimeout(() => {
        // Mock Data
        const data = {
            from: 'Chilonzor',
            to: 'Yunusobod',
            client: 'Akmal Tursunov',
            phone: '+998 90 123 45 67',
            price: '25 000 so\'m',
            status: 'new'
        };

        // Ekranga chiqarish
        els.from.textContent = data.from;
        els.to.textContent = data.to;
        els.clientName.textContent = data.client;
        els.clientPhone.textContent = data.phone;
        els.price.textContent = data.price;

        // Select va Badgelarni to'g'rilash
        els.statusSelect.value = data.status;
        updateStatusBadge(data.status);

    }, 300);

    // Status o'zgarganda rangni o'zgartirish
    els.statusSelect.addEventListener('change', (e) => {
        updateStatusBadge(e.target.value);
    });

    function updateStatusBadge(status) {
        const labels = { 'new': 'Yangi', 'active': 'Yo\'lda', 'completed': 'Yetkazildi', 'canceled': 'Bekor' };
        const classes = { 'new': 'badge-new', 'active': 'badge-active', 'completed': 'badge-completed', 'canceled': 'badge-canceled' };
        
        // Eskisini tozalash
        els.status.className = 'badge';
        // Yangisini qo'shish
        els.status.classList.add(classes[status] || 'badge-offline');
        els.status.textContent = labels[status] || status;
    }

    // Saqlash tugmasi uchun funksiya
    window.saveChanges = function() {
        // Bu yerda API ga so'rov ketadi...
        alert("O'zgarishlar saqlandi! \nKuryer: " + els.courierSelect.options[els.courierSelect.selectedIndex].text);
    };
});
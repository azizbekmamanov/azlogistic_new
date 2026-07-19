/**
 * AzLogistic - Client Order Detail
 * client/js/order-detail.js
 */

document.addEventListener('DOMContentLoaded', () => {
    // URL dan order ID ni olish
    const urlParams = new URLSearchParams(window.location.search);
    const orderId = urlParams.get('id');

    if (!orderId) {
        showError('Buyurtma ID si topilmadi');
        return;
    }

    // Buyurtma ma'lumotlarini yuklash
    loadOrderDetail(orderId);

    // PDF yuklash tugmasi
    document.getElementById('download-pdf-btn').addEventListener('click', () => {
        downloadPDF(orderId);
    });
});

function loadOrderDetail(orderId) {
    // Mock ma'lumotlar (API dan kelishi kerak)
    const order = getMockOrder(orderId);

    if (!order) {
        showError('Buyurtma topilmadi');
        return;
    }

    // Asosiy ma'lumotlar
    document.getElementById('order-id-display').textContent = `#${order.id}`;
    document.getElementById('order-id').textContent = order.id.replace('ORD-', '');

    // Status badge
    updateStatusBadge(order.status);

    // Yo'nalish
    document.getElementById('sender-address').textContent = order.sender.address;
    document.getElementById('sender-phone').textContent = order.sender.phone;
    document.getElementById('receiver-address').textContent = order.receiver.address;
    document.getElementById('receiver-phone').textContent = order.receiver.phone;

    // Yuk ma'lumotlari
    document.getElementById('cargo-type').textContent = order.cargo.type;
    document.getElementById('cargo-weight').textContent = order.cargo.weight;
    document.getElementById('order-price').textContent = order.price;
    document.getElementById('payment-type').textContent = order.paymentType;

    // Izoh (agar bo'lsa)
    if (order.comment) {
        document.getElementById('additional-info').style.display = 'block';
        document.getElementById('order-comment').innerHTML = `
      <div class="client-cargo-label">Izoh</div>
      <div class="client-cargo-value">${order.comment}</div>
    `;
    }

    // Timeline
    renderTimeline(order.timeline);

    // Kuryer (agar tayinlangan bo'lsa)
    if (order.courier) {
        document.getElementById('courier-card').classList.remove('client-hidden');
        document.getElementById('courier-name').textContent = order.courier.name;
        document.getElementById('courier-phone').textContent = order.courier.phone;
        document.getElementById('courier-phone').href = `tel:${order.courier.phone.replace(/\s/g, '')}`;
    }

    // Sahifa sarlavhasini yangilash
    document.getElementById('order-subtitle').textContent = `#${order.id}`;
}

function getMockOrder(orderId) {
    // Mock buyurtmalar
    const orders = {
        'ORD-1248': {
            id: 'ORD-1248',
            status: 'active',
            sender: {
                address: 'Chilonzor 5, 17-uy',
                phone: '+998 90 123 45 67'
            },
            receiver: {
                address: 'Yunusobod 19, 24-uy',
                phone: '+998 91 234 56 78'
            },
            cargo: {
                type: 'Kichik quti',
                weight: '2.5 kg'
            },
            price: '35 000 so\'m',
            paymentType: 'Naqd',
            comment: 'Ehtiyotkorlik bilan, sinuvchan buyum',
            courier: {
                name: 'Azizbek',
                phone: '+998 90 123 45 67'
            },
            timeline: [
                { time: '14:30', title: 'Buyurtma yaratildi', desc: 'Buyurtma qabul qilindi', active: false },
                { time: '14:45', title: 'Kuryer tayinlandi', desc: 'Azizbek kuryer buyurtmani oldi', active: true },
                { time: '15:10', title: 'Yo\'lda', desc: 'Kuryer manzilga ketmoqda', active: false },
                { time: 'Kutilmoqda', title: 'Yetkaziladi', desc: 'Buyurtma yetkazilishi kutilmoqda', active: false }
            ]
        },
        'ORD-1245': {
            id: 'ORD-1245',
            status: 'completed',
            sender: {
                address: 'Qibray, Mustaqillik 12',
                phone: '+998 93 345 67 89'
            },
            receiver: {
                address: 'Sergeli 8, 5-uy',
                phone: '+998 94 456 78 90'
            },
            cargo: {
                type: 'Hujjat',
                weight: '0.2 kg'
            },
            price: '28 000 so\'m',
            paymentType: 'Click',
            comment: '',
            courier: {
                name: 'Sardor',
                phone: '+998 91 234 56 78'
            },
            timeline: [
                { time: '10:15', title: 'Buyurtma yaratildi', desc: 'Buyurtma qabul qilindi', active: false },
                { time: '10:30', title: 'Kuryer tayinlandi', desc: 'Sardor kuryer buyurtmani oldi', active: false },
                { time: '11:00', title: 'Yo\'lda', desc: 'Kuryer manzilga ketmoqda', active: false },
                { time: '11:45', title: 'Yetkazildi', desc: 'Buyurtma muvaffaqiyatli yetkazildi', active: true }
            ]
        }
    };

    return orders[orderId] || null;
}

function updateStatusBadge(status) {
    const badge = document.getElementById('order-status-badge');
    badge.className = 'client-order-badge';

    switch (status) {
        case 'new':
            badge.classList.add('client-order-badge-new');
            badge.textContent = 'Yangi';
            break;
        case 'active':
            badge.classList.add('client-order-badge-active');
            badge.textContent = 'Faol';
            break;
        case 'completed':
            badge.classList.add('client-order-badge-completed');
            badge.textContent = 'Yetkazilgan';
            break;
        case 'cancelled':
            badge.classList.add('client-order-badge-canceled');
            badge.textContent = 'Bekor qilingan';
            break;
        default:
            badge.textContent = status;
    }
}

function renderTimeline(timeline) {
    const container = document.getElementById('timeline-container');

    if (!timeline || timeline.length === 0) {
        container.innerHTML = '<div class="client-empty-state">Tarix mavjud emas</div>';
        return;
    }

    let html = '';
    timeline.forEach(item => {
        const activeClass = item.active ? 'active' : '';
        html += `
      <div class="client-timeline-item ${activeClass}">
        <div class="client-timeline-dot"></div>
        <div class="client-timeline-time">${item.time}</div>
        <div class="client-timeline-title">${item.title}</div>
        <div class="client-timeline-desc">${item.desc}</div>
      </div>
    `;
    });

    container.innerHTML = html;
}

function downloadPDF(orderId) {
    // Mock PDF yuklash
    showToast(`📥 Chek yuklanmoqda: ${orderId}`, 'info');

    // 2 sekunddan keyin muvaffaqiyatli xabar
    setTimeout(() => {
        showToast('✅ Chek yuklandi', 'success');
    }, 2000);
}

function showError(message) {
    const container = document.querySelector('.client-order-detail');
    if (container) {
        container.innerHTML = `
      <div class="client-error-state">
        <div style="font-size: 3rem; margin-bottom: 1rem;">❌</div>
        <h3>Xatolik</h3>
        <p>${message}</p>
        <button class="btn btn-primary" onclick="history.back()" style="margin-top: 1rem;">
          Orqaga qaytish
        </button>
      </div>
    `;
    }
}

function showToast(message, type = 'info') {
    if (typeof window.showToast === 'function') {
        window.showToast(message, type);
    } else {
        alert(message);
    }
}
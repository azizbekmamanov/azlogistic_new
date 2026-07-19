/**
 * AzLogistik - Admin Payments
 * admin/js/payments.js
 */

// Mock ma'lumotlar (to'lovlar uchun, lekin jadval olib tashlandi)
const mockPayments = [
    {
        id: 'PAY-001',
        date: '2025-02-18 14:30',
        customer: 'Akmal Karimov',
        orderId: 'ORD-1245',
        method: 'click',
        amount: 45000,
        status: 'paid',
        courier: 'Jasur'
    }
    // Bu ma'lumotlar faqat statistika uchun qoldi
];

// Pul yechish so'rovlari (faqat admin o'ziniki)
let withdrawRequests = JSON.parse(localStorage.getItem('withdraw_requests')) || [
    {
        id: 'WDR-001',
        date: '2025-02-17 09:30',
        amount: 500000,
        cardName: 'Jasur Tursunov',
        cardNumber: '8600 **** **** 1234',
        status: 'approved',
        responseDate: '2025-02-18 10:30'
    },
    {
        id: 'WDR-002',
        date: '2025-02-17 14:20',
        amount: 1200000,
        cardName: 'Jasur Tursunov',
        cardNumber: '8600 **** **** 1234',
        status: 'pending'
    },
    {
        id: 'WDR-003',
        date: '2025-02-16 11:45',
        amount: 300000,
        cardName: 'Jasur Tursunov',
        cardNumber: '8600 **** **** 1234',
        status: 'rejected',
        responseDate: '2025-02-17 09:15',
        comment: 'Karta ma\'lumotlari noto\'g\'ri'
    }
];

document.addEventListener('DOMContentLoaded', function() {
    console.log('Payments page loaded');
    
    // Layout yuklash
    if (typeof loadSidebar === 'function') loadSidebar('admin');
    if (typeof loadTopbar === 'function') loadTopbar();
    
    // Ma'lumotlarni yuklash
    loadWithdrawHistory();
    updateBalance();
});

// ===========================================
// PUL YECHISH MODALI
// ===========================================
function openWithdrawModal() {
    console.log('Opening withdraw modal');
    
    const modal = document.getElementById('withdraw-modal');
    if (!modal) {
        console.error('Modal element topilmadi!');
        alert('Modal oynasi topilmadi. Sahifani yangilab qayta urinib ko\'ring.');
        return;
    }
    
    modal.style.display = 'flex';
    modal.classList.add('active');
    
    // Profil ma'lumotlarini yuklash
    try {
        const user = JSON.parse(localStorage.getItem('user')) || {};
        const adminSettings = JSON.parse(localStorage.getItem('admin_settings_admin_1')) || {};
        const fullName = user.fullName || adminSettings.fullName || 'Admin User';
        
        const cardNameInput = document.getElementById('card-name');
        if (cardNameInput) {
            cardNameInput.value = fullName;
        }
        
        updateCardPreview();
    } catch (error) {
        console.error('Error loading user data:', error);
    }
}

function closeWithdrawModal() {
    console.log('Closing withdraw modal');
    
    const modal = document.getElementById('withdraw-modal');
    if (modal) {
        modal.style.display = 'none';
        modal.classList.remove('active');
    }
    
    const form = document.getElementById('withdraw-form');
    if (form) form.reset();
}

function formatCardNumber(input) {
    let value = input.value.replace(/\D/g, '');
    let formatted = '';
    
    for (let i = 0; i < value.length; i++) {
        if (i > 0 && i % 4 === 0) {
            formatted += ' ';
        }
        formatted += value[i];
    }
    
    input.value = formatted;
    updateCardPreview();
}

function formatExpiry(input) {
    let value = input.value.replace(/\D/g, '');
    if (value.length >= 2) {
        input.value = value.slice(0, 2) + '/' + value.slice(2, 4);
    }
}

function updateCardPreview() {
    const cardNameInput = document.getElementById('card-name');
    const cardNumberInput = document.getElementById('card-number');
    
    const cardName = cardNameInput ? cardNameInput.value : 'Ism Familiya';
    const cardNumber = cardNumberInput ? cardNumberInput.value : '•••• •••• •••• ••••';
    
    const nameDisplay = document.getElementById('card-name-display');
    const numberDisplay = document.getElementById('card-number-display');
    
    if (nameDisplay) nameDisplay.textContent = cardName || 'Ism Familiya';
    if (numberDisplay) numberDisplay.textContent = cardNumber || '•••• •••• •••• ••••';
}

function submitWithdrawRequest(event) {
    event.preventDefault();
    console.log('Submitting withdraw request');
    
    const cardName = document.getElementById('card-name')?.value;
    const cardNumber = document.getElementById('card-number')?.value;
    const cardExpiry = document.getElementById('card-expiry')?.value;
    const amount = parseInt(document.getElementById('withdraw-amount')?.value);
    
    // Validatsiya
    if (!cardName || !cardNumber || !cardExpiry || !amount) {
        alert('Barcha maydonlarni to\'ldiring');
        return;
    }
    
    if (amount < 100000) {
        alert('Minimal yechish miqdori 100 000 so\'m');
        return;
    }
    
    // Karta raqamini tekshirish
    const cleanNumber = cardNumber.replace(/\s/g, '');
    if (cleanNumber.length !== 16) {
        alert('Karta raqami 16 xonadan iborat bo\'lishi kerak');
        return;
    }
    
    // Amal qilish muddatini tekshirish
    if (!cardExpiry.match(/^\d{2}\/\d{2}$/)) {
        alert('Amal qilish muddati MM/YY formatida bo\'lishi kerak');
        return;
    }
    
    // Yangi so'rov yaratish
    const newRequest = {
        id: 'WDR-' + Date.now().toString().slice(-6),
        date: new Date().toLocaleString('uz-UZ'),
        amount: amount,
        cardName: cardName,
        cardNumber: maskCardNumber(cardNumber),
        status: 'pending'
    };
    
    withdrawRequests.unshift(newRequest);
    localStorage.setItem('withdraw_requests', JSON.stringify(withdrawRequests));
    
    // Modalni yopish
    closeWithdrawModal();
    
    // Toast xabar
    if (typeof showToast === 'function') {
        showToast('✅ So\'rovingiz yuborildi. 24 soat ichida javob keladi.', 'success');
    } else {
        alert('✅ So\'rovingiz yuborildi. 24 soat ichida javob keladi.');
    }
    
    // Tarixni yangilash
    loadWithdrawHistory();
    updateBalance();
}

function maskCardNumber(number) {
    const clean = number.replace(/\s/g, '');
    return clean.slice(0, 4) + ' **** **** ' + clean.slice(-4);
}

// ===========================================
// PUL YECHISH TARIXI (faqat o'ziniki)
// ===========================================
function loadWithdrawHistory() {
    const historyList = document.getElementById('withdraw-history-list');
    if (!historyList) return;
    
    if (withdrawRequests.length === 0) {
        historyList.innerHTML = '<div style="text-align: center; color: #64748b; padding: 20px;">Hali yechishlar yo\'q</div>';
        return;
    }
    
    let html = '';
    withdrawRequests.slice(0, 5).forEach(req => {
        const statusClass = getWithdrawStatusClass(req.status);
        const statusText = getWithdrawStatusText(req.status);
        
        html += `
            <div class="history-item">
                <div>
                    <div><strong>${formatMoney(req.amount)} so'm</strong></div>
                    <div style="font-size: 0.8rem; color: #64748b;">${req.date}</div>
                </div>
                <div>
                    <span class="history-status ${statusClass}">${statusText}</span>
                </div>
            </div>
        `;
    });
    
    historyList.innerHTML = html;
}

function getWithdrawStatusClass(status) {
    switch(status) {
        case 'approved': return 'status-approved';
        case 'rejected': return 'status-rejected';
        default: return 'status-pending';
    }
}

function getWithdrawStatusText(status) {
    switch(status) {
        case 'approved': return '✅ Tasdiqlangan';
        case 'rejected': return '❌ Bekor qilingan';
        default: return '⏳ Kutilmoqda';
    }
}

// ===========================================
// BALANS VA STATISTIKA
// ===========================================
function updateBalance() {
    // Jami tushum (statistika uchun mock)
    const totalRevenue = 45678000; // 45.6 mln so'm
    
    // Yechilgan pullar
    const withdrawn = withdrawRequests
        .filter(r => r.status === 'approved')
        .reduce((sum, r) => sum + r.amount, 0);
    
    // Kutilayotgan
    const pending = withdrawRequests
        .filter(r => r.status === 'pending')
        .reduce((sum, r) => sum + r.amount, 0);
    
    // Mavjud balans (jami - yechilgan - kutilayotgan)
    const available = totalRevenue - withdrawn - pending;
    
    setText('total-revenue', formatMoney(totalRevenue) + ' so\'m');
    setText('total-withdrawn', formatMoney(withdrawn) + ' so\'m');
    setText('pending-withdraw', formatMoney(pending) + ' so\'m');
    setText('available-balance', formatMoney(available) + ' so\'m');
    setText('current-balance', formatMoney(available) + ' so\'m');
}

function formatMoney(amount) {
    return new Intl.NumberFormat('uz-UZ').format(amount);
}

function setText(id, text) {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
}

// Global funksiyalar
window.openWithdrawModal = openWithdrawModal;
window.closeWithdrawModal = closeWithdrawModal;
window.submitWithdrawRequest = submitWithdrawRequest;
window.formatCardNumber = formatCardNumber;
window.formatExpiry = formatExpiry;
window.updateCardPreview = updateCardPreview;
document.addEventListener('DOMContentLoaded', async () => {
    
    // URL dan ID ni olish
    const params = new URLSearchParams(window.location.search);
    const orderId = params.get('id') || 'ORD-7782'; // Agar ID bo'lmasa, test uchun default

    // Elementlarni topish
    const els = {
        id: document.getElementById('order-id'),
        status: document.getElementById('order-status'),
        from: document.getElementById('from-address'),
        to: document.getElementById('to-address'),
        clientName: document.getElementById('client-name'),
        clientPhone: document.getElementById('client-phone')
    };

    els.id.textContent = orderId;

    // Mock Data yuklash
    setTimeout(() => {
        // Ma'lumotlarni to'ldirish
        els.from.textContent = 'Toshkent, Chilonzor';
        els.to.textContent = 'Samarqand shahri';
        els.clientName.textContent = 'Akmal Tursunov';
        els.clientPhone.textContent = '+998 90 123 45 67';
        
        // Statusni bo'yash
        els.status.className = 'badge badge-active';
        els.status.textContent = "Yo'lda";
    }, 500);

});
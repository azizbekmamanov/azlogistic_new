/**
 * AzLogistic - Client Dashboard
 * client/js/dashboard.js
 */

document.addEventListener('DOMContentLoaded', () => {
	// User ma'lumotlarini yuklash
	loadUserData();

	// Statistikani yuklash
	loadStatistics();

	// Oxirgi buyurtmalarni yuklash
	loadRecentOrders();

	// Faol buyurtmani tekshirish
	checkActiveOrder();
});

function loadUserData() {
	const user = JSON.parse(localStorage.getItem('user')) || {};
	const fullName = user.fullName || user.name || 'Mijoz';

	// Ismni qisqartirish (agar uzun bo'lsa)
	const shortName = fullName.length > 25 ? fullName.substring(0, 22) + '...' : fullName;
	document.getElementById('user-name').textContent = shortName;
}

function loadStatistics() {
	// LocalStorage dan buyurtmalarni olish
	const orders = JSON.parse(localStorage.getItem('client_orders')) || [];

	// Statistikani hisoblash
	const totalOrders = orders.length || 12;
	const activeOrders = orders.filter(o => o.status === 'active' || o.status === 'new').length || 1;
	const completedOrders = orders.filter(o => o.status === 'completed').length || 9;

	// Umumiy xarajat
	let totalSpent = 0;
	orders.forEach(order => {
		const price = parseInt(order.price?.toString().replace(/\D/g, '')) || 0;
		totalSpent += price;
	});

	// Agar buyurtmalar bo'lmasa, mock ma'lumotlar
	const finalTotal = totalSpent || 450000;

	document.getElementById('stat-total-orders').textContent = totalOrders;
	document.getElementById('stat-active-orders').textContent = activeOrders;
	document.getElementById('stat-completed-orders').textContent = completedOrders;
	document.getElementById('stat-total-spent').textContent = formatMoneyShort(finalTotal);
}

function loadRecentOrders() {
	// LocalStorage dan buyurtmalarni olish
	const savedOrders = JSON.parse(localStorage.getItem('client_orders')) || [];

	// Agar localStorage da bo'lmasa, mock ma'lumotlar
	const orders = savedOrders.length > 0 ? savedOrders : [
		{ id: 'ORD-1248', from: 'Chilonzor 5, 17-uy', to: 'Yunusobod 19, 24-uy', status: 'active', price: '35 000' },
		{ id: 'ORD-1245', from: 'Qibray, Mustaqillik 12', to: 'Sergeli 8, 5-uy', status: 'completed', price: '28 000' },
		{ id: 'ORD-1243', from: 'Mirobod, Navoiy 45', to: 'Yakkasaroy, 7-mavze', status: 'completed', price: '42 000' }
	];

	const container = document.getElementById('recent-orders-list');

	if (!container) return;

	if (orders.length === 0) {
		container.innerHTML = `
      <div class="client-empty-state">
        <div class="client-empty-icon">📭</div>
        <p>Hozircha buyurtmalar yo'q</p>
        <a href="new-order.html" class="btn btn-primary" style="margin-top: 1rem;">+ Birinchi buyurtma</a>
      </div>
    `;
		return;
	}

	let html = '';
	orders.slice(0, 3).forEach(order => {
		let statusClass = '';
		let statusText = '';

		switch (order.status) {
			case 'active':
			case 'new':
				statusClass = 'client-badge-active';
				statusText = 'Faol';
				break;
			case 'completed':
				statusClass = 'client-badge-completed';
				statusText = 'Yetkazilgan';
				break;
			default:
				statusClass = 'client-badge-canceled';
				statusText = 'Bekor qilingan';
		}

		// Manzillarni qisqartirish
		const fromShort = order.from.length > 20 ? order.from.substring(0, 18) + '...' : order.from;
		const toShort = order.to.length > 20 ? order.to.substring(0, 18) + '...' : order.to;

		html += `
      <div class="client-order-item" onclick="window.location.href='order-detail.html?id=${order.id}'">
        <div class="client-order-info">
          <h4>#${order.id}</h4>
          <div class="client-order-address">
            <span>📍 ${fromShort}</span>
            <span>→</span>
            <span>🏁 ${toShort}</span>
          </div>
        </div>
        <div class="client-order-status">
          <span class="client-badge ${statusClass}">${statusText}</span>
          <div class="client-order-price">${order.price} so'm</div>
        </div>
      </div>
    `;
	});

	container.innerHTML = html;
}

function checkActiveOrder() {
	// LocalStorage dan faol buyurtmani tekshirish
	const orders = JSON.parse(localStorage.getItem('client_orders')) || [];
	const activeOrder = orders.find(o => o.status === 'active' || o.status === 'new');

	if (activeOrder) {
		document.getElementById('active-order-section').style.display = 'block';

		// Active order ma'lumotlarini to'ldirish
		document.getElementById('active-order-id').textContent = `#${activeOrder.id}`;
		document.getElementById('active-order-from').textContent = activeOrder.from || 'Manzil';
		document.getElementById('active-order-to').textContent = activeOrder.to || 'Manzil';
		document.getElementById('active-order-courier').textContent = activeOrder.courier || 'Kuryer';
		document.getElementById('active-order-time').textContent = '15 daqiqa';
	}
}

function formatMoneyShort(amount) {
	if (amount >= 1000000) {
		return (amount / 1000000).toFixed(1) + 'M';
	} else if (amount >= 1000) {
		return (amount / 1000).toFixed(0) + 'K';
	}
	return amount.toString();
}
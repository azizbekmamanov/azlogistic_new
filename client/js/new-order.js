/**
 * AzLogistic - Client New Order
 * client/js/new-order.js
 */

document.addEventListener('DOMContentLoaded', () => {
	// Form elementlarini olish
	const form = document.getElementById('new-order-form');
	const inputs = {
		pickupAddress: document.getElementById('pickup-address'),
		pickupPhone: document.getElementById('pickup-phone'),
		deliveryAddress: document.getElementById('delivery-address'),
		deliveryPhone: document.getElementById('delivery-phone'),
		cargoType: document.getElementById('cargo-type'),
		cargoWeight: document.getElementById('cargo-weight'),
		declaredValue: document.getElementById('declared-value'),
		comment: document.getElementById('comment')
	};

	// Narxni hisoblash
	calculatePrice(inputs);

	// Input o'zgarganda narxni qayta hisoblash
	Object.values(inputs).forEach(input => {
		if (input) {
			input.addEventListener('input', () => calculatePrice(inputs));
			input.addEventListener('change', () => calculatePrice(inputs));
		}
	});

	// Form yuborilganda
	form.addEventListener('submit', (e) => handleSubmit(e, inputs));

	// Telefon raqam formatlash
	formatPhoneNumber(inputs.pickupPhone);
	formatPhoneNumber(inputs.deliveryPhone);
});

/**
 * Narxni hisoblash
 */
function calculatePrice(inputs) {
	const basePrice = 15000; // Minimal narx
	const perKmPrice = 2500; // 1 km uchun narx
	const perKgPrice = 1000; // 1 kg uchun qo'shimcha

	let totalPrice = basePrice;

	// Masofaga qarab hisoblash (mock)
	const distance = 5.2; // km - API dan olinishi kerak
	totalPrice += distance * perKmPrice;

	// Og'irlikka qarab hisoblash
	if (inputs.cargoWeight && inputs.cargoWeight.value) {
		const weight = parseFloat(inputs.cargoWeight.value) || 0;
		totalPrice += weight * perKgPrice;
	}

	// Yuk turiga qarab qo'shimcha
	if (inputs.cargoType && inputs.cargoType.value) {
		switch (inputs.cargoType.value) {
			case 'Katta quti':
				totalPrice += 5000;
				break;
			case 'Maxsus':
				totalPrice += 10000;
				break;
		}
	}

	// Narxni formatlash va ko'rsatish
	document.getElementById('estimated-price').textContent = formatMoney(totalPrice) + ' so\'m';
}

/**
 * Telefon raqamni formatlash
 */
function formatPhoneNumber(input) {
	if (!input) return;

	input.addEventListener('input', (e) => {
		let value = e.target.value.replace(/\D/g, '');

		if (value.length > 0) {
			if (value.length <= 2) {
				value = `+998 ${value}`;
			} else if (value.length <= 5) {
				value = `+998 ${value.slice(0, 2)} ${value.slice(2)}`;
			} else if (value.length <= 8) {
				value = `+998 ${value.slice(0, 2)} ${value.slice(2, 5)} ${value.slice(5)}`;
			} else {
				value = `+998 ${value.slice(0, 2)} ${value.slice(2, 5)} ${value.slice(5, 8)} ${value.slice(8, 10)}`;
			}
		}

		e.target.value = value;
	});
}

/**
 * Formani tekshirish
 */
function validateForm(inputs) {
	let isValid = true;

	// Manzillarni tekshirish
	if (!inputs.pickupAddress.value.trim()) {
		showError('pickup-address-error', 'Manzilni kiriting');
		isValid = false;
	} else {
		clearError('pickup-address-error');
	}

	if (!inputs.deliveryAddress.value.trim()) {
		showError('delivery-address-error', 'Manzilni kiriting');
		isValid = false;
	} else {
		clearError('delivery-address-error');
	}

	// Telefon raqamlarni tekshirish
	if (!validatePhone(inputs.pickupPhone.value)) {
		showError('pickup-phone-error', 'Telefon raqam noto\'g\'ri');
		isValid = false;
	} else {
		clearError('pickup-phone-error');
	}

	if (!validatePhone(inputs.deliveryPhone.value)) {
		showError('delivery-phone-error', 'Telefon raqam noto\'g\'ri');
		isValid = false;
	} else {
		clearError('delivery-phone-error');
	}

	// Yuk turini tekshirish
	if (!inputs.cargoType.value) {
		showError('cargo-type-error', 'Yuk turini tanlang');
		isValid = false;
	} else {
		clearError('cargo-type-error');
	}

	// Og'irlikni tekshirish
	if (!inputs.cargoWeight.value || parseFloat(inputs.cargoWeight.value) <= 0) {
		showError('cargo-weight-error', 'Og\'irlikni kiriting');
		isValid = false;
	} else {
		clearError('cargo-weight-error');
	}

	return isValid;
}

/**
 * Telefon raqamni tekshirish
 */
function validatePhone(phone) {
	const clean = phone.replace(/\D/g, '');
	return clean.length === 12; // +998 XX XXX XX XX
}

/**
 * Xatolikni ko'rsatish
 */
function showError(elementId, message) {
	const errorEl = document.getElementById(elementId);
	if (errorEl) {
		errorEl.textContent = message;
	}
}

/**
 * Xatolikni tozalash
 */
function clearError(elementId) {
	const errorEl = document.getElementById(elementId);
	if (errorEl) {
		errorEl.textContent = '';
	}
}

/**
 * Formani yuborish
 */
function handleSubmit(event, inputs) {
	event.preventDefault();

	// Validatsiya
	if (!validateForm(inputs)) {
		showToast('Iltimos, barcha maydonlarni to\'g\'ri to\'ldiring', 'error');
		return;
	}

	// Submit tugmasini disable qilish
	const submitBtn = document.getElementById('submit-btn');
	submitBtn.disabled = true;
	submitBtn.innerHTML = '<span class="client-loading"></span> Yuborilmoqda...';

	// Yangi buyurtma yaratish
	const newOrder = {
		id: 'ORD-' + Date.now().toString().slice(-4),
		pickupAddress: inputs.pickupAddress.value,
		pickupPhone: inputs.pickupPhone.value,
		deliveryAddress: inputs.deliveryAddress.value,
		deliveryPhone: inputs.deliveryPhone.value,
		cargoType: inputs.cargoType.value,
		cargoWeight: inputs.cargoWeight.value,
		declaredValue: inputs.declaredValue.value || 0,
		comment: inputs.comment.value,
		price: document.getElementById('estimated-price').textContent,
		status: 'new',
		createdAt: new Date().toISOString(),
		updatedAt: new Date().toISOString()
	};

	// Buyurtmani localStorage ga saqlash
	saveOrder(newOrder);
}

/**
 * Buyurtmani saqlash
 */
function saveOrder(order) {
	// Mavjud buyurtmalarni olish
	const orders = JSON.parse(localStorage.getItem('client_orders')) || [];

	// Yangi buyurtmani qo'shish
	orders.unshift(order);

	// Saqlash
	localStorage.setItem('client_orders', JSON.stringify(orders));

	// Muvaffaqiyatli xabar
	showToast('✅ Buyurtma qabul qilindi', 'success');

	// 2 sekunddan keyin buyurtmalar sahifasiga o'tish
	setTimeout(() => {
		window.location.href = 'orders.html';
	}, 2000);
}

/**
 * Manzil tanlash modalini ochish
 */
function openAddressModal(type) {
	const modal = document.getElementById('address-modal');
	const addressList = document.getElementById('address-list');

	// Mock manzillar
	const addresses = [
		'Chilonzor 5, 17-uy',
		'Yunusobod 19, 24-uy',
		'Qibray, Mustaqillik 12',
		'Sergeli 8, 5-uy',
		'Mirobod, Navoiy 45'
	];

	let html = '';
	addresses.forEach(addr => {
		html += `
      <div class="client-address-item" onclick="selectAddress('${type}', '${addr}')">
        📍 ${addr}
      </div>
    `;
	});

	addressList.innerHTML = html;
	modal.classList.add('active');
}

/**
 * Manzilni tanlash
 */
function selectAddress(type, address) {
	const inputId = type === 'pickup' ? 'pickup-address' : 'delivery-address';
	document.getElementById(inputId).value = address;
	closeAddressModal();
	calculatePrice({
		pickupAddress: document.getElementById('pickup-address'),
		deliveryAddress: document.getElementById('delivery-address'),
		cargoType: document.getElementById('cargo-type'),
		cargoWeight: document.getElementById('cargo-weight')
	});
}

/**
 * Modalni yopish
 */
function closeAddressModal() {
	const modal = document.getElementById('address-modal');
	modal.classList.remove('active');
}

/**
 * Toast xabar ko'rsatish
 */
function showToast(message, type = 'info') {
	if (typeof window.showToast === 'function') {
		window.showToast(message, type);
	} else {
		alert(message);
	}
}

/**
 * Pulni formatlash
 */
function formatMoney(amount) {
	return amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

// Global funksiyalar
window.openAddressModal = openAddressModal;
window.selectAddress = selectAddress;
window.closeAddressModal = closeAddressModal;
/**
 * AzLogistic - Client Profile
 * client/js/profile.js
 */

document.addEventListener('DOMContentLoaded', () => {
    // Elementlarni olish
    const form = document.getElementById('profile-form');
    const firstName = document.getElementById('first-name');
    const lastName = document.getElementById('last-name');
    const email = document.getElementById('email');
    const phone = document.getElementById('phone');
    const avatar = document.getElementById('profile-avatar');
    const avatarBtn = document.getElementById('change-avatar-btn');
    const avatarInput = document.getElementById('avatar-input');
    const passwordToggle = document.getElementById('password-toggle');
    const passwordFields = document.getElementById('password-fields');

    // User ma'lumotlarini yuklash
    loadUserData();

    // Statistika ma'lumotlarini yuklash
    loadUserStats();

    // Form submit
    form.addEventListener('submit', handleSubmit);

    // Avatar o'zgartirish
    avatarBtn.addEventListener('click', () => {
        avatarInput.click();
    });

    avatarInput.addEventListener('change', handleAvatarChange);

    // Parol o'zgartirishni settings sahifasida ochish
    passwordToggle.addEventListener('click', () => {
        window.location.href = 'settings.html#password-form';
    });

    // Telefon raqamni formatlash
    formatPhoneInput(phone);
});

function loadUserData() {
    // User ma'lumotlarini localStorage dan olish
    const user = JSON.parse(localStorage.getItem('user')) || {};
    const savedProfile = JSON.parse(localStorage.getItem('client_profile')) || {};

    // Ism va familiya
    const fullName = user.fullName || savedProfile.fullName || 'Mijoz';
    const nameParts = fullName.split(' ');

    firstName.value = nameParts[0] || '';
    lastName.value = nameParts.slice(1).join(' ') || '';

    // Email
    email.value = user.email || savedProfile.email || 'client@azlogistic.uz';

    // Telefon
    phone.value = user.phone || savedProfile.phone || '+998 90 123 45 67';

    // Avatar
    if (user.avatar || savedProfile.avatar) {
        avatar.textContent = '👤';
        avatar.style.background = '#64748b';
    } else {
        updateAvatarInitials(fullName);
    }
}

function loadUserStats() {
    // Mock statistika
    const orders = JSON.parse(localStorage.getItem('client_orders')) || [];

    const totalOrders = orders.length || 12;
    const totalSpent = orders.reduce((sum, order) => {
        const price = parseInt(order.price?.replace(/\D/g, '')) || 0;
        return sum + price;
    }, 450000);

    // Tizimdagi vaqt
    const registeredDate = localStorage.getItem('registered_date');
    let daysInSystem = 124;

    if (registeredDate) {
        const days = Math.floor((new Date() - new Date(registeredDate)) / (1000 * 60 * 60 * 24));
        daysInSystem = days;
    }

    document.getElementById('stat-orders').textContent = totalOrders;
    document.getElementById('stat-spent').textContent = formatMoneyShort(totalSpent);
    document.getElementById('stat-days').textContent = daysInSystem;
}

function handleSubmit(e) {
    e.preventDefault();

    // Ma'lumotlarni yig'ish
    const profileData = {
        fullName: `${firstName.value} ${lastName.value}`.trim(),
        phone: phone.value,
        email: email.value,
        updatedAt: new Date().toISOString()
    };

    // Parolni tekshirish (agar kiritilgan bo'lsa)
    const currentPass = document.getElementById('current-password')?.value;
    const newPass = document.getElementById('new-password')?.value;
    const confirmPass = document.getElementById('confirm-password')?.value;

    if (newPass || confirmPass || currentPass) {
        if (!validatePassword(currentPass, newPass, confirmPass)) {
            return;
        }
        // Parolni saqlash logikasi (API call)
        profileData.passwordChanged = true;
    }

    // User ma'lumotlarini yangilash
    const user = JSON.parse(localStorage.getItem('user')) || {};
    const updatedUser = {
        ...user,
        fullName: profileData.fullName,
        name: profileData.fullName,
        phone: profileData.phone,
        email: profileData.email
    };

    localStorage.setItem('user', JSON.stringify(updatedUser));
    localStorage.setItem('client_profile', JSON.stringify(profileData));

    // Avatar ni yangilash
    updateAvatarInitials(profileData.fullName);

    // Muvaffaqiyatli xabar
    showSuccessMessage();

    // Toast
    if (typeof window.showToast === 'function') {
        window.showToast('✅ Ma\'lumotlar saqlandi', 'success');
    }

    // Parol maydonlarini tozalash va yopish
    clearPasswordFields();
}

function validatePassword(current, newPass, confirm) {
    if (!current) {
        alert('Joriy parolni kiriting');
        return false;
    }

    if (newPass.length < 8) {
        alert('Yangi parol kamida 8 belgidan iborat bo\'lishi kerak');
        return false;
    }

    if (newPass !== confirm) {
        alert('Yangi parollar mos kelmadi');
        return false;
    }

    return true;
}

function handleAvatarChange(e) {
    const file = e.target.files[0];
    if (!file) return;

    // Fayl hajmini tekshirish (2MB)
    if (file.size > 2 * 1024 * 1024) {
        alert('Fayl hajmi 2MB dan oshmasligi kerak');
        return;
    }

    // Rasmni preview qilish
    const reader = new FileReader();
    reader.onload = (e) => {
        const avatar = document.getElementById('profile-avatar');
        avatar.textContent = '👤';
        avatar.style.background = '#64748b';

        // Rasmni localStorage ga saqlash (base64)
        const user = JSON.parse(localStorage.getItem('user')) || {};
        user.avatar = e.target.result;
        localStorage.setItem('user', JSON.stringify(user));
    };
    reader.readAsDataURL(file);
}

function togglePasswordFields() {
    passwordFields.classList.toggle('visible');

    // Toggle text
    const toggle = document.getElementById('password-toggle');
    if (passwordFields.classList.contains('visible')) {
        toggle.innerHTML = '<span>🔐</span> Parolni o\'zgartirishni bekor qilish';
    } else {
        toggle.innerHTML = '<span>🔐</span> Parolni o\'zgartirish';
    }
}

function clearPasswordFields() {
    document.getElementById('current-password').value = '';
    document.getElementById('new-password').value = '';
    document.getElementById('confirm-password').value = '';
    passwordFields.classList.remove('visible');
    document.getElementById('password-toggle').innerHTML = '<span>🔐</span> Parolni o\'zgartirish';
}

function formatPhoneInput(input) {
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

function updateAvatarInitials(fullName) {
    const avatar = document.getElementById('profile-avatar');
    const firstChar = fullName.charAt(0).toUpperCase();
    avatar.textContent = firstChar;
    avatar.style.background = '#3b82f6';
}

function showSuccessMessage() {
    const msg = document.getElementById('success-message');
    msg.style.display = 'flex';

    setTimeout(() => {
        msg.style.display = 'none';
    }, 3000);
}

function formatMoneyShort(amount) {
    if (amount >= 1000000) {
        return (amount / 1000000).toFixed(1) + 'M';
    } else if (amount >= 1000) {
        return (amount / 1000).toFixed(0) + 'K';
    }
    return amount.toString();
}
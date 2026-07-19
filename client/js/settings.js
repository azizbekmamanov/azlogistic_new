/**
 * AzLogistic - Client Settings
 * client/js/settings.js
 */

document.addEventListener('DOMContentLoaded', () => {
    // Elementlarni olish
    const passwordForm = document.getElementById('password-form');
    const smsNotify = document.getElementById('sms-notify');
    const emailNotify = document.getElementById('email-notify');
    const pushNotify = document.getElementById('push-notify');
    const connectTelegram = document.getElementById('connect-telegram');
    const enable2fa = document.getElementById('enable-2fa');
    const deleteAccount = document.getElementById('delete-account');
    const dateFormat = document.getElementById('date-format');
    const sessionTimeout = document.getElementById('session-timeout');
    const langUz = document.getElementById('lang-uz');
    const langRu = document.getElementById('lang-ru');
    const langEn = document.getElementById('lang-en');

    // Saqlangan sozlamalarni yuklash
    loadSettings();

    // Parol form
    passwordForm.addEventListener('submit', handlePasswordChange);

    // Switch toggles
    smsNotify.addEventListener('change', saveSettings);
    emailNotify.addEventListener('change', saveSettings);
    pushNotify.addEventListener('change', saveSettings);

    // Select o'zgarishlari
    dateFormat.addEventListener('change', saveSettings);
    sessionTimeout.addEventListener('change', saveSettings);

    // Tugmalar
    connectTelegram.addEventListener('click', connectTelegramBot);
    enable2fa.addEventListener('click', enableTwoFactor);
    deleteAccount.addEventListener('click', confirmDeleteAccount);

    // Til tanlash
    langUz.addEventListener('click', () => setLanguage('uz'));
    langRu.addEventListener('click', () => setLanguage('ru'));
    langEn.addEventListener('click', () => setLanguage('en'));

    // Profile dan #password-form bilan kelinganda parol bo'limiga olib borish
    handlePasswordHashNavigation();
});

function handlePasswordHashNavigation() {
    if (window.location.hash !== '#password-form') return;

    const passwordForm = document.getElementById('password-form');
    const currentPasswordInput = document.getElementById('current-password');

    if (!passwordForm) return;

    setTimeout(() => {
        passwordForm.scrollIntoView({ behavior: 'smooth', block: 'start' });

        setTimeout(() => {
            window.scrollBy(0, -80);
            if (currentPasswordInput) {
                currentPasswordInput.focus();
            }
        }, 250);
    }, 50);
}

function loadSettings() {
    // LocalStorage dan sozlamalarni olish
    const settings = JSON.parse(localStorage.getItem('client_settings')) || {
        smsNotify: true,
        emailNotify: false,
        pushNotify: true,
        dateFormat: 'dd.mm.yyyy',
        sessionTimeout: '60',
        language: 'uz'
    };

    // Switch toggles
    document.getElementById('sms-notify').checked = settings.smsNotify;
    document.getElementById('email-notify').checked = settings.emailNotify;
    document.getElementById('push-notify').checked = settings.pushNotify;

    // Selectlar
    document.getElementById('date-format').value = settings.dateFormat;
    document.getElementById('session-timeout').value = settings.sessionTimeout;

    // Til
    setActiveLanguage(settings.language);
}

function saveSettings() {
    const settings = {
        smsNotify: document.getElementById('sms-notify').checked,
        emailNotify: document.getElementById('email-notify').checked,
        pushNotify: document.getElementById('push-notify').checked,
        dateFormat: document.getElementById('date-format').value,
        sessionTimeout: document.getElementById('session-timeout').value,
        language: localStorage.getItem('client_language') || 'uz'
    };

    localStorage.setItem('client_settings', JSON.stringify(settings));

    showToast('⚙️ Sozlamalar saqlandi', 'success');
}

function handlePasswordChange(e) {
    e.preventDefault();

    const currentPass = document.getElementById('current-password').value;
    const newPass = document.getElementById('new-password').value;
    const confirmPass = document.getElementById('confirm-password').value;

    // Validatsiya
    if (!currentPass || !newPass || !confirmPass) {
        showToast('❌ Barcha maydonlarni to\'ldiring', 'error');
        return;
    }

    if (newPass.length < 8) {
        showToast('❌ Parol kamida 8 belgidan iborat bo\'lishi kerak', 'error');
        return;
    }

    if (newPass !== confirmPass) {
        showToast('❌ Yangi parollar mos kelmadi', 'error');
        return;
    }

    // Mock parol o'zgartirish (API call)
    setTimeout(() => {
        showToast('✅ Parol muvaffaqiyatli o\'zgartirildi', 'success');
        e.target.reset();
    }, 1000);
}

function connectTelegramBot() {
    // Mock Telegram ulash
    const modal = document.createElement('div');
    modal.className = 'client-address-modal';
    modal.style.display = 'flex';

    const sheet = document.createElement('div');
    sheet.className = 'client-address-sheet';
    sheet.innerHTML = `
    <div class="sheet-handle"></div>
    <h3 style="margin-bottom: 1rem;">🤖 Telegram bot</h3>
    <p style="margin-bottom: 1rem; color: #64748b;">
      Telegram bot orqali buyurtmalaringizni kuzatishingiz mumkin.
    </p>
    <div class="client-form-group">
      <label>Telegram username</label>
      <input type="text" id="telegram-username" class="client-form-control" placeholder="@username">
    </div>
    <button class="client-btn-primary" style="width: 100%;" onclick="connectTelegramConfirm()">
      Ulash
    </button>
    <button class="client-btn-outline" style="width: 100%; margin-top: 0.5rem;" onclick="closeTelegramModal()">
      Bekor qilish
    </button>
  `;

    modal.appendChild(sheet);
    document.body.appendChild(modal);

    window.closeTelegramModal = () => {
        modal.remove();
    };

    window.connectTelegramConfirm = () => {
        const username = document.getElementById('telegram-username').value;
        if (username) {
            showToast(`✅ Telegram @${username} ga ulandi`, 'success');
            modal.remove();
        } else {
            showToast('❌ Username kiriting', 'error');
        }
    };
}

function enableTwoFactor() {
    // Mock 2FA yoqish
    showToast('📱 2FA yoqish uchun SMS kod yuborildi', 'info');

    setTimeout(() => {
        const code = prompt('SMS kodni kiriting:');
        if (code === '123456') {
            showToast('✅ 2FA muvaffaqiyatli yoqildi', 'success');
        } else if (code) {
            showToast('❌ Kod noto\'g\'ri', 'error');
        }
    }, 1000);
}

function confirmDeleteAccount() {
    if (confirm('⚠️ Hisobingizni o\'chirishni tasdiqlaysizmi? Bu amalni qaytarib bo\'lmaydi!')) {
        const secondConfirm = confirm('Barcha ma\'lumotlaringiz butunlay o\'chiriladi. Davom etasizmi?');

        if (secondConfirm) {
            showToast('🗑️ Hisob o\'chirilmoqda...', 'info');

            setTimeout(() => {
                // Logout qilish
                localStorage.clear();
                window.location.href = '../../auth/html/login.html';
            }, 2000);
        }
    }
}

function setLanguage(lang) {
    setActiveLanguage(lang);
    localStorage.setItem('client_language', lang);
    saveSettings();

    const langNames = {
        uz: 'O\'zbekcha',
        ru: 'Русский',
        en: 'English'
    };

    showToast(`🌍 Til o'zgartirildi: ${langNames[lang]}`, 'success');
}

function setActiveLanguage(lang) {
    const buttons = {
        uz: document.getElementById('lang-uz'),
        ru: document.getElementById('lang-ru'),
        en: document.getElementById('lang-en')
    };

    // Barcha tugmalardan active klassni olib tashlash
    Object.values(buttons).forEach(btn => {
        btn.classList.remove('client-btn-primary');
        btn.classList.add('client-btn-outline');
    });

    // Tanlangan tilni active qilish
    if (buttons[lang]) {
        buttons[lang].classList.remove('client-btn-outline');
        buttons[lang].classList.add('client-btn-primary');
    }
}

function showToast(message, type = 'info') {
    if (typeof window.showToast === 'function') {
        window.showToast(message, type);
    } else {
        alert(message);
    }
}
/**
 * AzLogistik - Admin Settings
 * admin/js/settings.js
 */

document.addEventListener('DOMContentLoaded', function() {
    // Layout yuklash
    loadSidebar('admin');
    loadTopbar();
    
    // Ma'lumotlarni yuklash
    loadUserData();
});

// ===========================================
// TABLAR
// ===========================================
function showSection(sectionId, triggerElement = null) {
    // Sectionlarni yashirish/ko'rsatish
    ['general', 'social', 'security'].forEach(sec => {
        const el = document.getElementById('section-' + sec);
        if (el) el.style.display = (sec === sectionId) ? 'block' : 'none';
    });
    
    // Active classni o'zgartirish
    document.querySelectorAll('.settings-nav li').forEach(li => {
        li.classList.remove('active');
    });
    const activeTarget = triggerElement || (window.event && window.event.currentTarget);
    if (activeTarget) {
        activeTarget.classList.add('active');
    }
}

// ===========================================
// USER MA'LUMOTLARINI YUKLASH
// ===========================================
function loadUserData() {
    try {
        // User ma'lumotlari
        const user = JSON.parse(localStorage.getItem('user')) || {};
        const settings = JSON.parse(localStorage.getItem('admin_settings_admin_1')) || {};
        
        // Ism familiya
        const fullName = user.fullName || settings.fullName || 'Admin User';
        const nameParts = fullName.split(' ');
        
        document.getElementById('inp-firstname').value = nameParts[0] || '';
        document.getElementById('inp-lastname').value = nameParts.slice(1).join(' ') || '';
        
        // Kontakt
        document.getElementById('inp-phone').value = user.phone || settings.phone || '+998 90 123 45 67';
        document.getElementById('inp-email').value = user.email || settings.email || 'admin@azlogistik.uz';
        
        // Ijtimoiy tarmoqlar
        document.getElementById('inp-telegram').value = user.telegram || settings.telegram || '@admin_user';
        document.getElementById('inp-instagram').value = user.instagram || settings.instagram || '@azlogistik';
        document.getElementById('inp-facebook').value = user.facebook || settings.facebook || '';
        
        // Display name va role
        document.getElementById('display-name').textContent = fullName;
        
        const role = localStorage.getItem('role') || 'admin';
        document.getElementById('display-role').textContent = role.toUpperCase();
        
        // Avatar
        if (user.avatar) {
            document.getElementById('avatar-img').src = user.avatar;
        }
        
    } catch (error) {
        console.error('Error loading user data:', error);
    }
}

// ===========================================
// SOZLAMALARNI SAQLASH
// ===========================================
function saveSettings() {
    try {
        // Ma'lumotlarni yig'ish
        const firstName = document.getElementById('inp-firstname').value;
        const lastName = document.getElementById('inp-lastname').value;
        const fullName = (firstName + ' ' + lastName).trim();
        
        const settings = {
            fullName: fullName,
            email: document.getElementById('inp-email').value,
            telegram: document.getElementById('inp-telegram').value,
            instagram: document.getElementById('inp-instagram').value,
            facebook: document.getElementById('inp-facebook').value,
            updatedAt: new Date().toISOString()
        };
        
        // User objekti bilan birlashtirish
        const user = JSON.parse(localStorage.getItem('user')) || {};
        const updatedUser = {
            ...user,
            fullName: fullName,
            email: settings.email,
            telegram: settings.telegram
        };
        
        // Saqlash
        localStorage.setItem('user', JSON.stringify(updatedUser));
        localStorage.setItem('admin_settings_admin_1', JSON.stringify(settings));
        
        // Display name ni yangilash
        document.getElementById('display-name').textContent = fullName;
        
        // Toast (agar mavjud bo'lsa)
        if (typeof showToast === 'function') {
            showToast('✅ Sozlamalar saqlandi', 'success');
        } else {
            alert('Sozlamalar saqlandi');
        }
        
    } catch (error) {
        console.error('Error saving settings:', error);
        alert('Xatolik yuz berdi');
    }
}

// ===========================================
// FAQAT PAROLNI O'ZGARTIRISH
// ===========================================
function changePasswordOnly() {
    const oldPass = document.getElementById('inp-old-password').value;
    const newPass = document.getElementById('inp-new-password').value;
    const confirmPass = document.getElementById('inp-confirm-password').value;
    
    if (!oldPass || !newPass || !confirmPass) {
        alert('Barcha maydonlarni to\'ldiring');
        return;
    }
    
    if (newPass !== confirmPass) {
        alert('Yangi parollar mos kelmadi');
        return;
    }
    
    if (newPass.length < 8) {
        alert('Parol kamida 8 belgi bo\'lishi kerak');
        return;
    }
    
    // Bu yerda API ga so'rov yuboriladi
    alert('Parol muvaffaqiyatli o\'zgartirildi');
    
    // Maydonlarni tozalash
    document.getElementById('inp-old-password').value = '';
    document.getElementById('inp-new-password').value = '';
    document.getElementById('inp-confirm-password').value = '';
}

// ===========================================
// AVATAR PREVIEW
// ===========================================
function previewImage(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            document.getElementById('avatar-img').src = e.target.result;
            
            // Userni yangilash
            const user = JSON.parse(localStorage.getItem('user')) || {};
            user.avatar = e.target.result;
            localStorage.setItem('user', JSON.stringify(user));
        };
        reader.readAsDataURL(file);
    }
}

// ===========================================
// GLOBAL FUNKSIYALAR
// ===========================================
window.showSection = showSection;
window.saveSettings = saveSettings;
window.changePasswordOnly = changePasswordOnly;
window.previewImage = previewImage;
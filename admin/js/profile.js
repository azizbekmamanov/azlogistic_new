/**
 * AzLogistik - Admin Profile
 * admin/js/profile.js
 */

document.addEventListener('DOMContentLoaded', function() {
    // Layout yuklash
    if (typeof loadSidebar === 'function') loadSidebar('admin');
    if (typeof loadTopbar === 'function') loadTopbar();
    
    // Profil ma'lumotlarini yuklash
    loadProfileData();
});

/**
 * Profil ma'lumotlarini yuklash
 */
function loadProfileData() {
    try {
        // User ma'lumotlarini localStorage dan olish
        const user = JSON.parse(localStorage.getItem('user')) || {};
        const adminSettings = JSON.parse(localStorage.getItem('admin_settings_admin_1')) || {};
        
        // ISMNI TO'G'RI OLISH (fullName birinchi, keyin name, keyin default)
        const fullName = user.fullName || user.name || adminSettings.fullName || 'Admin User';
        
        // TELEFONNI TO'G'RI OLISH
        const phone = user.phone || adminSettings.phone || '+998 90 123 45 67';
        
        // EMAILNI TO'G'RI OLISH
        const email = user.email || adminSettings.email || 'admin@azlogistik.uz';
        
        // TELEGRAMNI TO'G'RI OLISH
        let telegram = user.telegram || adminSettings.telegram || '';
        if (telegram && !telegram.startsWith('@')) {
            telegram = '@' + telegram;
        } else if (!telegram) {
            telegram = '@username';
        }
        
        // Asosiy ma'lumotlar
        setText('view-name', fullName);
        setText('view-phone', phone);
        setText('view-email', email);
        setText('view-telegram', telegram);
        
        // Rol
        const role = localStorage.getItem('role') || 'admin';
        setText('view-role', role.toUpperCase());
        
        // Avatar
        const avatarImg = document.getElementById('view-avatar');
        if (avatarImg) {
            if (user.avatar) {
                avatarImg.src = user.avatar;
            } else {
                avatarImg.src = '../../common/assets/img/placeholders/user.png';
            }
        }

        // Statistika
        loadStatistics();
        
    } catch (error) {
        console.error('Error loading profile:', error);
    }
}

/**
 * Statistik ma'lumotlarni yuklash
 */
function loadStatistics() {
    try {
        // Pul yechish so'rovlarini olish
        const withdrawRequests = JSON.parse(localStorage.getItem('withdraw_requests')) || [];
        
        // Jami buyurtmalar (mock - keyin API dan keladi)
        const totalOrders = '1,248';
        
        // Ishlangan pul (jami tushum - yechilgan pullar)
        let totalRevenue = 45678000; // 45.678 mln so'm
        
        // Yechilgan pullarni hisoblash
        const withdrawn = withdrawRequests
            .filter(r => r.status === 'approved')
            .reduce((sum, r) => sum + r.amount, 0);
        
        const availableMoney = totalRevenue - withdrawn;
        
        // Tizimdagi vaqt
        const registeredDate = localStorage.getItem('registered_date');
        let daysInSystem = '124';
        
        if (registeredDate) {
            const days = Math.floor((new Date() - new Date(registeredDate)) / (1000 * 60 * 60 * 24));
            daysInSystem = days.toString();
        }
        
        // Statistikani chiqarish
        setText('stat-orders', totalOrders);
        setText('stat-money', formatMoney(availableMoney) + ' so\'m');
        setText('stat-days', daysInSystem + ' kun');
        
    } catch (error) {
        console.error('Error loading statistics:', error);
        // Fallback mock ma'lumotlar
        setText('stat-orders', '1,248');
        setText('stat-money', '43.9 mln so\'m');
        setText('stat-days', '124 kun');
    }
}

/**
 * Pulni formatlash
 */
function formatMoney(amount) {
    if (amount >= 1000000) {
        return (amount / 1000000).toFixed(1) + ' mln';
    } else if (amount >= 1000) {
        return (amount / 1000).toFixed(0) + ' ming';
    }
    return amount.toString();
}

/**
 * Elementga text qo'yish
 */
function setText(elementId, text) {
    const element = document.getElementById(elementId);
    if (element) {
        element.textContent = text;
    }
}

/**
 * Profilni yangilash (settings dan qaytganda)
 */
function refreshProfile() {
    loadProfileData();
}

// Global funksiyalar
window.refreshProfile = refreshProfile;
document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Elementlarni tanlab olamiz
    const cardInput = document.getElementById('card-number');
    const saveBtn = document.getElementById('save-card-btn');
    
    // Header elementlari
    const nameEl = document.getElementById('profile-name');
    const phoneEl = document.getElementById('profile-phone');
    const ageEl = document.getElementById('profile-age');
    const passportEl = document.getElementById('profile-passport');
    const avatarEl = document.getElementById('profile-avatar');

    // 2. Ro'yxatdan o'tgan kuryer ma'lumotlarini yuklash
    const registeredUser = JSON.parse(localStorage.getItem('registered_user'));

    if (registeredUser) {
        // Matnli ma'lumotlarni joylash
        if (nameEl) nameEl.textContent = registeredUser.name;
        if (phoneEl) phoneEl.textContent = registeredUser.phone;
        if (ageEl) ageEl.textContent = registeredUser.age + " yosh";
        if (passportEl) passportEl.textContent = registeredUser.passport;

        // Rasmni o'rnatish
        const savedPhoto = registeredUser.photo;
        if (savedPhoto && avatarEl) {
            avatarEl.innerHTML = ''; // "A" harfini o'chirish
            avatarEl.style.backgroundImage = `url('${savedPhoto}')`;
            avatarEl.style.backgroundSize = 'cover';
            avatarEl.style.backgroundPosition = 'center';
            avatarEl.style.border = '3px solid white'; // Chiroyli ko'rinish uchun
        }
    } else {
        // Agar kuryer topilmasa, login sahifasiga yo'naltirish mumkin
        console.warn("Kuryer ma'lumotlari topilmadi!");
    }

    // 3. Bank kartasi qismi (Siz yozgan mantiq)
    const savedCard = localStorage.getItem('courier_card');
    if (savedCard && cardInput) {
        cardInput.value = savedCard;
    }

    if (cardInput) {
        cardInput.addEventListener('input', (e) => {
            let value = e.target.value.replace(/\D/g, ''); 
            value = value.substring(0, 16);
            let formatted = value.match(/.{1,4}/g)?.join(' ') || value;
            e.target.value = formatted;
        });
    }

    // 4. Kartani saqlash funksiyasi
    window.saveCard = function() {
        if (!cardInput) return;
        const value = cardInput.value.replace(/\s/g, '');
        
        if (value.length < 16) {
            alert("Iltimos, karta raqamini to'liq kiriting (16 xona).");
            return;
        }

        localStorage.setItem('courier_card', cardInput.value);
        
        const originalText = saveBtn.innerText;
        saveBtn.innerText = "✅ Saqlandi!";
        saveBtn.style.background = "#22c55e"; 
        
        setTimeout(() => {
            saveBtn.innerText = originalText;
            saveBtn.style.background = ""; 
        }, 2000);
    };

    // 5. Chiqish funksiyasi
    window.logout = function() {
        if(confirm("Haqiqatan ham chiqmoqchimisiz?")) {
            localStorage.removeItem('token');
            localStorage.removeItem('role');
            window.location.href = '../../auth/html/login.html';
        }
    };
});